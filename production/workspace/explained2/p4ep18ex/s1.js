// s1.js: P4 EP18 Explained "Temperature: Can Your Paws Measure It?" (30 Nov 2026, script v5): THE COLD OPEN (Pip at the Help Desk by day,
// one paw in the bowl of tap water, very sure: "Twenty degrees! My paw is as good as a thermometer."; CAN YOUR PAWS MEASURE TEMPERATURE? and
// SPLOSH! from the first frame; Basil and Momo have come in (a cut: no walk poses); Momo agrees, Basil doubts; Heart arrives: the welcome +
// "Let's investigate!", TEMPERATURE pops), THE PICK (Basil, one paw in the iced bowl and one in the warm bowl (BRRR! AHHH!); then both into
// the middle bowl: 1 ONE WARM, ONE COOL, 2 BOTH THE SAME, 3 BOTH COLD), THE LOCK-IN and THE PICKS (Basil 1, Pip 2, Momo 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes. Built on P4 EP17
// Explained's s1.js; the Help Desk by day is P4 EP11's (bg vd3 + deskV3); the bowls and the thermometer are ep18art.js.
// A PAW IN THE WATER, with the painted poses only: the buddy stands behind the bowl in his plain SIT painting (the talking painting: his
// mouth moves) and the bowl is drawn in two layers round him: its back, the buddy, then the water's front and the glass, so the paw that
// is below the water's surface is seen through the water (sprPt() finds the paw on the painting; noreact keeps the sit painting).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a point of a buddy's SIT painting (sprite pixels px, py) on the screen, the buddy drawn at (x, y) height h (no flip, no look)
function sprPt(who, x, y, h, px, py, flip) { const S = SPR[`${who}_sit_closed`], s = h * (SIZE_K[who] || 1) / S.bh; return [x + (px - S.ax) * s * (flip ? -1 : 1), y + (py - S.ay) * s]; }
// the paws on the sit paintings (measured on the paintings): Pip's right paw (625, 422), left paw (505, 455); Basil's (440, 510) and (535, 495)
const PAW = { pip: { r: [625, 425], l: [505, 458] }, basil: { l: [440, 512], r: [535, 498] } };

/* ---------------------------------------------------------------- THE HELP DESK BY DAY (world vd3, P4 EP11's desk) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the three bowls on the desk (world): ICED · TAP WATER (the middle bowl) · WARM, scale BKS
const BKS = .4, BOWLX = { iced: 790, tap: 960, warm: 1130 }, TAGS = { iced: "ICED", tap: "TAP WATER", warm: "WARM" };
// the Help Desk wide. o.pipPaw: Pip stands behind the desk with his right paw in the tap water (the cold open); o.th: the thermometer on its
// stand in the tap water (the ZOOM IN! wide, the ride wide); o.bp / o.mp / o.pp the poses; o.behind: who stands behind the desk
const WCAM = [[960, 700], 1.3, [960, 600]];
function deskWide(t, o = {}) { const c = stageCam(...WCAM), at = (p) => camPt(c, p); let s = stageBG("vd3", ...WCAM);
  // behind the desk: Pip (his right paw in the tap water) or nobody
  let behind = "";
  const PIPW = { x: 860, y: 906, h: 380 };
  if (o.pipPaw) { const [x, y] = at([PIPW.x, PIPW.y]); behind = stageCast("pip", x, y, PIPW.h * c[0], t, { poses: [[0, "sit"]], noreact: true, shadow: false }); }
  else if (o.pipBehind) { const [x, y] = at([o.pbx || 960, 930]); behind = stageCast("pip", x, y, 360 * c[0], t, { poses: o.pp || [[0, "sit"]], shadow: false }); }
  let backs = "", front = "";
  for (const kind of ["iced", "tap", "warm"]) { const b = bowlE18(t, { kind, tag: o.tags === false || (o.pipPaw && kind === "tap") ? null : TAGS[kind], ph: kind.length }), x = BOWLX[kind];
    backs += TF(x, DK.y, BKS, b.back); front += TF(x, DK.y, BKS, b.front); }
  let th = "";
  if (o.th) { const r = thermoInBowl(t, BOWLX.tap, DK.y, BKS, { th: { T: o.thT === undefined ? 30 : o.thT, lit: o.thLit }, left: true, tk: .7 }); th = { mid: r.th, stand: r.stand }; }
  // the order: the bowls' backs, whoever stands behind the desk (a paw reaches over the back rim into the water), the desk (it hides the
  // lower body), then the thermometer and the bowls' fronts (the water's front over the paw)
  s += CAM(backs, c[0], c[1], c[2]) + behind + CAM(deskW(t), c[0], c[1], c[2]);
  s += CAM((th ? th.mid : "") + front + (th ? th.stand : ""), c[0], c[1], c[2]);
  // in front of the desk: Basil at the left, Momo at the right
  { const [x, y] = at([o.bx || 560, 1010]); s += stageCast("basil", x, y, 390 * c[0], t, { poses: o.bp || [[0, "sit"]], look: 3, jump: o.bj || [], ...(o.bo || {}) }); }
  { const [x, y] = at([o.mx || 1400, 1012]); s += stageCast("momo", x, y, 380 * c[0], t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3 }); }
  if (o.pipFront) { const [x, y] = at([o.px || 1180, 1030]); s += stageCast("pip", x, y, 360 * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3 }); }
  return s; }
// the point the ZOOM IN! dives to (the thermometer in the tap water, just above the water)
const zoomPt = () => { const c = stageCam(...WCAM); return camPt(c, [BOWLX.tap, DK.y - 150 * BKS - 40]); };

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the Help Desk by day close, the tap-water bowl big on the desk, Pip behind it in his sit painting with his
// right paw in the water; the iced and warm bowls behind (smaller, softer); CAN YOUR PAWS / MEASURE TEMPERATURE? and SPLOSH! from frame 0
const OPEN1 = { pip: { x: 700, y: 1255, h: 880 }, bowl: { k: 1.0 } };
function openPic(t) { const P1 = OPEN1.pip, paw = sprPt("pip", P1.x, P1.y, P1.h, ...PAW.pip.r), bx = paw[0] + 95, by = paw[1] + 108, tableY = by;
  let s = stageBG("vd3", [960, 640], 2.2, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".35"/>`;
  // the two other bowls further back on the desk (softer)
  s += `<g filter="url(#stB2)">${bowlAt(t, 1470, tableY - 40, .62, { kind: "warm", tag: "WARM", ph: 2 })}${bowlAt(t, 1780, tableY - 40, .62, { kind: "iced", tag: "ICED", ph: 4 })}</g>`;
  s += stageCast("pip", P1.x, P1.y, P1.h, t, { poses: [[0, "sit"]], noreact: true, shadow: false, jump: [[MK("otwenty") - .05, 12]] });
  // the desk top in front of Pip (the teal Help Desk), then the tap-water bowl with his paw in it
  s += `<rect x="-20" y="${n2(tableY - 6)}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${n2(tableY + 32)}" width="1960" height="${n2(1100 - tableY)}" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/><path d="M-20 ${n2(tableY + 70)} H1940" stroke="#5CC2B8" stroke-width="8"/>`;
  const b = bowlE18(t, { kind: "tap", tag: "TAP WATER", tagY: -60, tagX: 0, ph: 1 });
  s = s.replace("<!--PIPBACK-->", "");
  return { s, bx, by, b }; }
function openFirst(t) { const o = openPic(t), P1 = OPEN1.pip;
  // the bowl's back goes BEHIND Pip: redraw in order (bowl back, Pip, desk, bowl front): the desk top sits in front of Pip's lower body
  let s = stageBG("vd3", [960, 640], 2.2, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".35"/>`;
  const tableY = o.by;
  s += `<g filter="url(#stB2)">${bowlAt(t, 1480, tableY - 30, .6, { kind: "warm", tag: "WARM", ph: 2 })}${bowlAt(t, 1790, tableY - 30, .6, { kind: "iced", tag: "ICED", ph: 4 })}</g>`;
  s += `<rect x="-20" y="${n2(tableY - 6)}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/>`;
  s += TF(o.bx, o.by, OPEN1.bowl.k, o.b.back);
  s += stageCast("pip", P1.x, P1.y, P1.h, t, { poses: [[0, "sit"]], noreact: true, shadow: false });
  s += `<rect x="-20" y="${n2(tableY + 30)}" width="1960" height="${n2(1100 - tableY)}" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/><path d="M-20 ${n2(tableY + 70)} H1940" stroke="#5CC2B8" stroke-width="8"/>`;
  s += TF(o.bx, o.by, OPEN1.bowl.k, o.b.front);
  return s; }
const hookBig = (t) => slamV2("CAN YOUR PAWS", 92, 84, "#fff", clamp((t + .25) / .3)) + slamV2("MEASURE TEMPERATURE?", 196, 92, P.sun, clamp((t + .15) / .3));
const hookWords = () => T(1010, 80, "CAN YOUR PAWS MEASURE TEMPERATURE?", 48, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// ripples round Pip's paw in the water (it went in with a SPLOSH)
const ripples = (t, x, y, k, t0) => [0, 1, 2].map((i) => { const u = ((t - t0 + i * .7) % 2.1) / 2.1; return t < t0 - 1 ? "" : `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(k * (20 + 120 * u))}" ry="${n2(k * (5 + 18 * u))}" fill="none" stroke="#fff" stroke-width="${n2(4 * k + 1)}" opacity="${n2(.8 * (1 - u))}"/>`; }).join("");

// the close-ups' background: the Help Desk, blurred (depth of field)
const deskCU = (wx, z = 2.0, blur = 4) => stageBG("vd3", [wx, 700], z, [960, 560], { blur });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip behind the tap-water bowl, his paw in the water, very sure; CAN YOUR PAWS MEASURE
     TEMPERATURE? and SPLOSH! from frame 0 */
  { t0: 0, kind: "INS", subj: ["bowl", "pip"], scene: "hook", label: "INSERT (the first frame): Pip at the Help Desk, one paw in the bowl of tap water, very sure; CAN YOUR PAWS MEASURE TEMPERATURE?, SPLOSH!",
    render: (t) => { const o = openPic(t), w = bowlPt(o.bx, o.by, 1, 0, BWL.wy);
      return openFirst(t) + ripples(t, w[0] - 70, w[1], 1, -.2) + hookBig(t)
        + sfxWord(t, -.12, 1430, 470, "SPLOSH!", { size: 86, d: 2.2, rot: 7, col: "#BFF3FF" }) + sfxWord(t, MK("osplosh") + .1, 1430, 470, "SPLOSH!", { size: 86, d: 1.0, rot: 7, col: "#BFF3FF" })
        + say("o001", 1480, 720, t, { maxW: 560 }) + LOGO(t); } },
  /* 2 WIDE: Basil and Momo have come in, in front of the desk (a cut: no walk or run poses); Pip behind it, his paw still in the tap water */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "hook", label: "WIDE: Basil and Momo have come in; Pip behind the Help Desk, his paw in the tap water",
    render: (t) => deskWide(t, { pipPaw: 1, bp: [[0, "sit"], [LB("o002") + .1, "pointing"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 470, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo, delighted, paws up: "Ooh! Can my paws be thermometers too?" */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo, delighted (paws up): can my paws be thermometers too?",
    render: (t) => deskCU(760) + stageCast("momo", 1300, 1400, 1150, t, { flip: true, look: -2, achieved: true, poses: [[0, "sit"], [LB("o003") + .05, "cheer"], [LB("o003") + 1.2, "sit"]], jump: [[MK("ooh") + .05, 12]] }) + say("o003", 620, 380, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil, unsure (painted think pose): "Hmm. Paws as thermometers?" */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil, one eyebrow up (think pose): paws as thermometers?",
    render: (t) => deskCU(1200) + stageCast("basil", 640, 1380, 1120, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1300, 380, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the Help Desk, the three bowls; Heart arrives: TEMPERATURE pops */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the Help Desk, the three bowls (TEMPERATURE pops)",
    render: (t) => { const w0 = LA("h004") + .05; return deskWide(t, { pipBehind: 1, bj: [[MK("hinv"), 12]], bp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + .8)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 ONE WARM, ONE COOL, 2 BOTH THE SAME, 3 BOTH COLD (ep18art.js cardPic18)
const FIXLAB3 = [["ONE WARM,", "ONE COOL"], ["BOTH THE", "SAME"], ["BOTH COLD", ""]];
function x3fixPic(t, n) { return cardPic18(t, n); }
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
const QTXT = "Both paws in the middle bowl: what do they feel?";
// 7 MED: Basil behind two bowls on the desk, his left paw in the ICED bowl and his right paw in the WARM bowl (BRRR! AHHH!)
const BAS2 = { x: 960, y: 1130, h: 820 };
function shotTwoBowls(t) { const B = BAS2, pl = sprPt("basil", B.x, B.y, B.h, ...PAW.basil.l), pr = sprPt("basil", B.x, B.y, B.h, ...PAW.basil.r), k = .86, mid = (pl[0] + pr[0]) / 2, d = 172 * k + 4, wyTop = Math.min(pl[1], pr[1]) - 46, by = wyTop + 150 * k;
  const bi = bowlE18(t, { kind: "iced", tag: "ICED", tagY: -58 }), bw = bowlE18(t, { kind: "warm", tag: "WARM", tagY: -58, ph: 2 });
  return deskCU(960, 2.0, 4) + `<rect x="-20" y="${n2(by - 6)}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/>`
    + TF(mid - d, by, k, bi.back) + TF(mid + d, by, k, bw.back)
    + stageCast("basil", B.x, B.y, B.h, t, { poses: [[0, "sit"]], noreact: true, shadow: false })
    + `<rect x="-20" y="${n2(by + 30)}" width="1960" height="${n2(1100 - by)}" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(mid - d, by, k, bi.front) + TF(mid + d, by, k, bw.front)
    + sfxWord(t, MK("piced") + .1, 330, 520, "BRRR!", { size: 92, d: 1.6, rot: -8, col: "#BFE6FF" }) + sfxWord(t, MK("pwarm") + .1, 1600, 520, "AHHH!", { size: 92, d: 1.6, rot: 8, col: "#FFD9A0" }); }
// 8 INS: the middle bowl (tap water): Basil behind it, both paws in it now (his sit painting, as shot 7, smaller, on a plain backdrop), a
// big "?" over it: what will they feel?; the iced and warm bowls small at the sides (where each paw came from)
const BAS8 = { x: 960, y: 1040, h: 640 };
function shotMiddle(t) { const B = BAS8, pl = sprPt("basil", B.x, B.y, B.h, ...PAW.basil.l), pr = sprPt("basil", B.x, B.y, B.h, ...PAW.basil.r), k = 1.05, bx = (pl[0] + pr[0]) / 2, by = Math.min(pl[1], pr[1]) - 40 + 150 * k;
  const b = bowlE18(t, { kind: "tap", tag: "TAP WATER", tagY: -54, ph: 3 });
  return plainBackdrop({ c0: "#E8F6FF", c1: "#9FC8E8" }) + `<rect x="0" y="${n2(by - 4)}" width="1920" height="${n2(1084 - by)}" fill="#C9DDEB"/><path d="M0 ${n2(by - 4)} H1920" stroke="#8FB0C8" stroke-width="6"/>`
    + bowlAt(t, 330, by, .7, { kind: "iced", tag: "ICED", ph: 1 }) + bowlAt(t, 1590, by, .7, { kind: "warm", tag: "WARM", ph: 2 })
    + TF(bx, by, k, b.back) + stageCast("basil", B.x, B.y, B.h, t, { poses: [[0, "sit"]], noreact: true, shadow: false }) + `<rect x="0" y="${n2(by + 26)}" width="1920" height="${n2(1060 - by)}" fill="#C9DDEB"/>` + TF(bx, by, k, b.front)
    + ripplesB(t, bx, by - 150 * k, k)
    + (t > MK("pfeel") - .3 ? TF(1300, 300, spring(t, MK("pfeel") - .3, .45), T(0, 80, "?", 220, P.sun, { x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "")
    + sfxWord(t, MK("pmid") + .1, 560, 330, "SPLOSH!", { size: 80, d: 1.0, rot: -6, col: "#BFF3FF" }); }
const ripplesB = (t, x, y, k) => [0, 1, 2].map((i) => { const u = ((t + i * .7) % 2.1) / 2.1; return `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(k * (30 + 130 * u))}" ry="${n2(k * (6 + 18 * u))}" fill="none" stroke="#fff" stroke-width="4" opacity="${n2(.7 * (1 - u))}"/>`; }).join("");
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: Basil, one paw in the iced bowl (BRRR!), one in the warm bowl (AHHH!) */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["basil", "bowls"], scene: "pick", label: "MEDIUM: Basil, one paw in the iced bowl (BRRR!), one in the warm bowl (AHHH!)", render: (t) => shotTwoBowls(t) + HUD(t) },
  /* 8 INSERT: the middle bowl, a ? over it, both paws dipping in */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["middle-bowl", "basil"], scene: "pick", label: "INSERT: the middle bowl (tap water): Basil, both paws in it now; a ? over it", render: (t) => shotMiddle(t) + HUD(t) },
  /* 9 INSERT: the three cards in a row; each lights up as Heart names it */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 ONE WARM, ONE COOL, 2 BOTH THE SAME, 3 BOTH COLD), each lit as named",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + stageQ(t, QTXT) + [1, 2, 3].map((n) => { const ti = MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 620, .92, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 620 - 18 * pulse(t, ti, .02, .25), .92, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s): the ring (the middle bowl and a ? glowing), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (sure) with card 2: "Two. Same water, same feeling. Logical." */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (both the same)",
    render: (t) => bg("stage") + TF(1610, 760, .7, x2fixCard(t, 2)) + stageCast("pip", 700, 1400, 1180, t, { look: 2, poses: [[0, "thinking"], [LB("p102") + .2, "arms_crossed"], [LB("p102") + 1.2, "sit"]] }) + say("p102", 1300, 740, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 3: "Three! The iced paw makes everything feel cold!" */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (both cold)",
    render: (t) => bg("stage") + TF(320, 760, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { flip: true, achieved: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .1, "cheer"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 620, 740, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the middle bowl and a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${bowlAt(t, RC[0], RC[1] + 150, .78, { kind: "tap" })}${T(RC[0], RC[1] - 30, "?", 150, P.sun, { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 1)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
