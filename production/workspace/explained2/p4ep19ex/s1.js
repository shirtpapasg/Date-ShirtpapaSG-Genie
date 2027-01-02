// s1.js: P4 EP19 Explained "Heat and Temperature: Which Cup Is Hotter?" (30 Nov 2026, script v6): THE COLD OPEN (Momo at the Help Desk by
// day, two cocoas just poured from the same pot by a grown-up: her pointing painting's paw on the big mug's handle, the mug just slid to
// her (SLIDE!), the small cup pushed away; WHICH CUP IS HOTTER? from the first frame; "The small cup has all the heat squeezed in. Too
// hot!"; Pip and Basil have come in (a cut: no walk poses); Basil: "Bigger is hotter."; Pip doubts; Heart arrives: the welcome + "Let's
// investigate!"), THE PICK (both drinks from the same pot a minute ago (the pour, a grown-up's hand); 1 THE BIG MUG, 2 THE SAME, 3 THE
// SMALL CUP19; TEMPERATURE pops), THE LOCK-IN and THE PICKS (Basil 1, Pip 2, Momo 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP18 Explained's s1.js; the Help Desk by day is P4 EP11's (bg vd3 + deskV3); the mug, the cup, the pot and the thermometers
// are ep19art.js (+ ep18art.js's thermometer).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a point of a buddy's painting (pose p; sprite pixels px, py) on the screen, the buddy drawn at (x, y) height h (no flip, no look)
function sprPt(who, x, y, h, px, py, pose = "sit_closed") { const S = SPR[`${who}_${pose}`], s = h * (SIZE_K[who] || 1) / S.bh; return [x + (px - S.ax) * s, y + (py - S.ay) * s]; }
// Momo's pointing paw (measured on the plain painting spr/momo_pointing.png): its tip at (519, 247)
const MOMO_PAW = [519, 247];

/* ---------------------------------------------------------------- THE HELP DESK BY DAY (world vd3, P4 EP11's desk) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the two cocoas on the desk (world): the big mug at the left, the small cup at the right, scale CKS
const CKS = .42, CUPX = { mug: 880, cup: 1080 };
// the Help Desk wide. o.momoBehind: Momo behind the desk, the big mug in front of her (the cold open); o.th: a thermometer in each drink
// (the ZOOM IN! wide, the payoff); o.bp / o.mp / o.pp the poses
const WCAM = [[960, 700], 1.3, [960, 600]];
function deskWide(t, o = {}) { const c = stageCam(...WCAM), at = (p) => camPt(c, p); let s = stageBG("vd3", ...WCAM);
  let behind = "";
  if (o.momoBehind) { const [x, y] = at([o.mbx || 760, 930]); behind = stageCast("momo", x, y, 360 * c[0], t, { poses: o.mp || [[0, "sit"]], shadow: false, look: 2 }); }
  else if (o.pipBehind) { const [x, y] = at([o.pbx || 980, 930]); behind = stageCast("pip", x, y, 360 * c[0], t, { poses: o.pp || [[0, "sit"]], shadow: false }); }
  const m = mugE19(t), cu = cupE19(t, { hs: -1 }), mx = o.mugX || CUPX.mug, cx = o.cupX || CUPX.cup;
  let mid = { mug: "", cup: "" }, fr = "";
  if (o.th) { const rm = thermoIn19(t, mx, DK.y, CKS, { T: o.thT === undefined ? 60 : o.thT, dir: -1, foot: 200, bulbY: -80, tk: .5 }), rc = thermoIn19(t, cx, DK.y, CKS, { T: o.thT === undefined ? 60 : o.thT, dir: 1, foot: 170, bulbY: -50, tk: .5 });
    mid = { mug: rm.th, cup: rc.th }; fr = rm.stand + rc.stand; }
  s += CAM(TF(mx, DK.y, CKS, m.back) + TF(cx, DK.y, CKS, cu.back), c[0], c[1], c[2]) + behind + CAM(deskW(t), c[0], c[1], c[2]);
  s += CAM(mid.mug + TF(mx, DK.y, CKS, m.front) + mid.cup + TF(cx, DK.y, CKS, cu.front) + fr, c[0], c[1], c[2]);
  // in front of the desk: Basil at the left, Pip at the right (and Momo when she is not behind it)
  { const [x, y] = at([o.bx || 560, 1010]); s += stageCast("basil", x, y, 390 * c[0], t, { poses: o.bp || [[0, "sit"]], look: 3, jump: o.bj || [], ...(o.bo || {}) }); }
  { const [x, y] = at([o.px || 1400, 1012]); s += stageCast("pip", x, y, 370 * c[0], t, { flip: true, poses: o.pp2 || [[0, "sit"]], look: -3 }); }
  if (o.momoFront) { const [x, y] = at([o.mx || 1180, 1030]); s += stageCast("momo", x, y, 360 * c[0], t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) }); }
  return s; }
// the point the ZOOM IN! dives to (the big mug's thermometer, just above the cocoa)
const zoomPt = () => { const c = stageCam(...WCAM); return camPt(c, [CUPX.mug, DK.y - 300 * CKS]); };

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the Help Desk by day close (blurred); Momo behind the desk in her pointing painting, her paw tip on the big
// mug's handle: she has just slid it to herself (speed lines, SLIDE! from frame 0); the small cup pushed away to the right (its own little
// slide lines); WHICH CUP IS / HOTTER? slammed in by frame 0. When she speaks the talking painting takes over (her mouth moves).
const OPEN1 = { momo: { x: 560, y: 1205, h: 760 }, mug: { k: 1.6 }, cup: { x: 1640, k: 1.6 } };
function openFirst(t) { const M1 = OPEN1.momo, paw = sprPt("momo", M1.x, M1.y, M1.h, ...MOMO_PAW, "pointing"), k = OPEN1.mug.k;
  // the handle (hs -1: on the mug's left) gripped at the paw: the handle's outer curve is about (rx + 0.38 w) left of the mug's middle
  const mx = paw[0] + (MUG19.w / 2 + MUG19.w * .3) * k, ty = paw[1] + MUG19.h * .5 * k, sl = eo(clamp((t + .35) / .7)), dx = 70 * (1 - sl);
  const m = mugE19(t, { hs: -1 }), c = cupE19(t, { hs: -1 }), cx = OPEN1.cup.x + 40 * (1 - eo(clamp((t + .3) / .6)));
  let s = stageBG("vd3", [960, 640], 2.2, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".35"/>`;
  s += `<rect x="-20" y="${n2(ty - 6)}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/>`;
  s += stageCast("momo", M1.x + dx * .25, M1.y, M1.h, t, { poses: [[0, "pointing"]], shadow: false, look: 3 });
  s += `<rect x="-20" y="${n2(ty + 30)}" width="1960" height="${n2(1100 - ty)}" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/><path d="M-20 ${n2(ty + 70)} H1940" stroke="#5CC2B8" stroke-width="8"/>`;
  // speed lines behind the mug (it came from the right) and behind the cup (pushed away to the right)
  const spd = (x, y, n, L, a) => OP(a, [...Array(n)].map((_, i) => `<path d="M${n2(x)} ${n2(y - 60 - i * 46)} h${n2(L - i * 30)}" stroke="#fff" stroke-width="12" stroke-linecap="round" opacity=".85"/><path d="M${n2(x)} ${n2(y - 60 - i * 46)} h${n2(L - i * 30)}" stroke="${P.ink}" stroke-width="3" stroke-linecap="round" fill="none" opacity=".5"/>`).join(""));
  s += spd(mx + dx + MUG19.w / 2 * k + 30, ty, 4, 190, 1 - clamp((t - 1.4) / .5)) + spd(cx - CUP19.w / 2 * k - 200, ty, 3, 120, 1 - clamp((t - 1.4) / .5));
  s += vesAt(m, mx + dx, ty, k) + vesAt(c, cx, ty, k);
  return s; }
const hookBig = (t) => slamV2("WHICH CUP IS", 92, 84, "#fff", clamp((t + .25) / .3)) + slamV2("HOTTER?", 206, 112, P.sun, clamp((t + .15) / .3));
const hookWords = () => T(960, 80, "WHICH CUP IS HOTTER?", 52, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });

// the close-ups' background: the Help Desk, blurred (depth of field)
const deskCU = (wx, z = 2.0, blur = 4) => stageBG("vd3", [wx, 700], z, [960, 560], { blur });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo's paw on the big mug's handle, the mug just slid to her; WHICH CUP IS HOTTER? and
     SLIDE! from frame 0 */
  { t0: 0, kind: "INS", subj: ["mug", "cup", "momo"], scene: "hook", label: "INSERT (the first frame): Momo has slid the big mug to herself, the small cup pushed away; WHICH CUP IS HOTTER?, SLIDE!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1240, 430, "SLIDE!", { size: 90, d: 1.9, rot: -7, col: "#FFE27A" })
      + say("o001", 1360, 620, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in, in front of the desk (a cut: no walk or run poses); Momo behind it with the big mug */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "desk"], scene: "hook", label: "WIDE: Pip and Basil have come in; Momo behind the Help Desk with the big mug, the small cup pushed aside",
    render: (t) => deskWide(t, { momoBehind: 1, mbx: 860, mugX: 900, cupX: 1150, mp: [[0, "sit"]], bp: [[0, "surprised"]], pp2: [[0, "sit"], [LB("o002") + .1, "pointing"]] }) + hookWords() + say("o002", 1350, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil, arms crossed, very sure: "Wrong way round. Bigger is hotter. Obviously." */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil, arms crossed, very sure: bigger is hotter",
    render: (t) => deskCU(1200) + stageCast("basil", 640, 1380, 1120, t, { look: 2, poses: [[0, "arms_crossed"]], jump: [[MK("obig") + .05, 10]] }) + say("o003", 1300, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip, thinking: "Um... are you two sure?" */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip, thinking: are you two sure?",
    render: (t) => deskCU(760) + stageCast("pip", 1300, 1400, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o004", 620, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the Help Desk, the two cocoas; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the Help Desk, the big mug and the small cup",
    render: (t) => { const w0 = LA("h004") + .05; return deskWide(t, { momoBehind: 1, mbx: 860, mugX: 900, cupX: 1150, bj: [[MK("hinv"), 12]], bp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], pp2: [[0, "sit"], ...waveOnce(w0 + .8)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 THE BIG MUG, 2 THE SAME, 3 THE SMALL CUP (ep19art.js cardPic19)
const FIXLAB3 = [["THE BIG", "MUG"], ["THE SAME", ""], ["THE SMALL", "CUP"]];
function x3fixPic(t, n) { return cardPic19(t, n); }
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
const QTXT = "Which has the higher temperature?";
// 7 MED: the pour (a minute ago): a grown-up's hand tips the cocoa pot into the big mug, then moves on and pours into the small cup
function shotPour(t) { const a = LA("l102") - .1, b = MK("ppot") + .5, e = LB("l102") + .2, k = 1.25, ty = 940, MX = 620, CX = 1240, toCup = eio(clamp((t - b) / .6)), tilt = -34;
  const vx = lerp(MX, CX, toCup), vTop = ty - lerp(MUG19.h, CUP19.h, toCup) * k, pk = .95, rad = tilt * Math.PI / 180;
  // the pan's lip (pan units (-176, -200)) right above the drink's middle, 150 px above its rim
  const lipL = [-176 * pk, -200 * pk], lipR = [lipL[0] * Math.cos(rad) - lipL[1] * Math.sin(rad), lipL[0] * Math.sin(rad) + lipL[1] * Math.cos(rad)], px = vx + 10 - lipR[0], py = vTop - 150 - lipR[1];
  const pouring = (t > a + .2 && t < b) || (t > b + .7 && t < e), m = mugE19(t), c = cupE19(t, { hs: -1 });
  return deskCU(960, 2.0, 5) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".2"/>` + `<rect x="-20" y="${ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${ty + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + vesAt(m, MX, ty, k) + vesAt(c, CX, ty, k)
    + (pouring ? stream19(t, vx + 10, vTop - 150, vx, vTop + 30, 1) : "")
    + TF(px, py, pk, `<g transform="rotate(${tilt})">${potE19()}<g transform="translate(372 -172)">${adultHand19(-25)}</g></g>`)
    + chipA(t, MK("pmin") - .2, 1480, 640, "a minute ago", 50, "#fff", "#1F5FD0") + chipA(t, a + .3, 470, 330, "the SAME pot", 52, P.sun); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: the pour: the cocoa pot into the big mug, then the small cup (a grown-up's hand) */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["pot", "mug", "cup"], scene: "pick", label: "MEDIUM: a grown-up pours the cocoa pot into the big mug, then the small cup (the same pot, a minute ago)", render: (t) => shotPour(t) + HUD(t) },
  /* 8 INSERT: the three cards in a row; each lights up as Heart names it; TEMPERATURE pops above them */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE BIG MUG, 2 THE SAME, 3 THE SMALL CUP), each lit as named (TEMPERATURE pops)",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 680, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 680 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l103", "l104", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s): the ring (the mug and the cup and a ? glowing), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 12 CLOSE-UP: Pip (sure) with card 2: "Two. The same. They came from the same pot." */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (the same)",
    render: (t) => bg("stage") + TF(1610, 760, .7, x2fixCard(t, 2)) + stageCast("pip", 700, 1400, 1180, t, { look: 2, poses: [[0, "thinking"], [LB("p102") + .2, "arms_crossed"], [LB("p102") + 1.2, "sit"]] }) + say("p102", 1300, 740, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 3: "Three! The small cup! All the heat is squeezed in!" */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (the small cup)",
    render: (t) => bg("stage") + TF(320, 760, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { flip: true, achieved: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .1, "cheer"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 620, 740, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the mug, the cup and a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const m = mugE19(t), c = cupE19(t, { hs: -1 });
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${vesAt(m, RC[0] - 70, RC[1] + 150, .7)}${vesAt(c, RC[0] + 95, RC[1] + 150, .7)}${T(RC[0] + 10, RC[1] - 40, "?", 140, P.sun, { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 2)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
