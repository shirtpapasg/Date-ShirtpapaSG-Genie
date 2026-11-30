// s1.js: P4 EP20 Explained "Heat Flow: Does Cold Flow?" (30 Nov 2026, script v6): THE COLD OPEN (Basil at the Help Desk by day, an ice
// cube held between his paws (his plain sitting painting: its two paws meet in front of his tummy; the cube is drawn in his painting's own
// pixels, lib.js buddy0 o.held), drops falling, a shiver; DOES COLD FLOW? and BRRR! from the first frame; "The cold is flowing into my
// paw. Cold flows. Obviously."; Momo and Pip have come in (a cut: no walk poses); Pip: heat coming out of the ice?; Momo: what's really
// flowing?; Heart arrives: the welcome + "Let's investigate!"), THE PICK (Basil's paw feels cold: what is really flowing? 1 COLD: ICE TO
// PAW, 2 HEAT: ICE TO PAW, 3 HEAT: PAW TO ICE), THE LOCK-IN and THE PICKS (Basil 1, Pip 2, Momo 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP19 Explained's s1.js; the Help Desk by day is P4 EP11's (bg vd3 + deskV3); the ice, the bowl, the paw and the cards are
// ep20art.js.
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
// Basil holding the ice cube: his sitting painting (the cube moves with it); o.ice the heldIce20 options. Only "sit" poses hold the cube
// (his other paintings have a paw raised or the arms crossed), so a Basil with the ice never changes pose: he hops and shivers instead.
const ICE = (o = {}) => heldIce20(o);
const basilIce = (x, y, h, t, o = {}) => stageCast("basil", x, y, h, t, { poses: [[0, "sit"]], held: ICE(o.ice || {}), keepPose: true, noreact: true, ...o });   // keepPose + noreact: no outcome or reaction pose swaps the sitting painting away (the cube would vanish); the sitting painting still lip-syncs
const icePt = (x, y, h) => sprPt("basil", x, y, h, ...ICE_AT);

/* ---------------------------------------------------------------- THE HELP DESK BY DAY (world vd3, P4 EP11's desk) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
const BOWLX = 850, BOWLK = .62;
// the Help Desk wide: the bowl of ice cubes on the desk; Basil in front of the desk at the left holding an ice cube (o.noIce: none);
// Pip at the right; Momo in front (o.momoFront) between them
const WCAM = [[960, 700], 1.3, [960, 600]];
function deskWide(t, o = {}) { const c = stageCam(...WCAM), at = (p) => camPt(c, p); let s = stageBG("vd3", ...WCAM);
  s += CAM(deskW(t) + (o.noBowl ? "" : TF(BOWLX, DK.y, BOWLK, iceBowl20(t))), c[0], c[1], c[2]);
  { const [x, y] = at([o.bx || 560, 1010]), h = 390 * c[0]; s += o.noIce ? stageCast("basil", x, y, h, t, { poses: o.bp || [[0, "sit"]], look: 3, jump: o.bj || [], ...(o.bo || {}) })
      : basilIce(x, y, h, t, { look: 3, jump: o.bj || [], ice: o.ice || {}, ...(o.bo || {}) }); }
  { const [x, y] = at([o.px || 1400, 1012]); s += stageCast("pip", x, y, 370 * c[0], t, { flip: true, poses: o.pp2 || [[0, "sit"]], look: -3 }); }
  if (o.momoFront) { const [x, y] = at([o.mx || 1180, 1030]); s += stageCast("momo", x, y, 360 * c[0], t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) }); }
  return s; }
// the point the ZOOM IN! dives to (the ice cube between Basil's paws in the zoom wide)
const zoomPt = () => { const c = stageCam(...WCAM), [x, y] = camPt(c, [560, 1010]); return icePt(x, y, 390 * c[0]); };

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the Help Desk close (blurred), Basil big holding the ice cube between his paws, drops falling, a shiver
// (a fast small rock); the bowl of ice cubes on the desk at the right; DOES COLD FLOW? slammed in by frame 0, BRRR! in the air from frame 0
const OPEN1 = { x: 640, y: 1300, h: 1000 };
const shiver = (t, a = 1) => 2.2 * a * Math.sin(t * 47) + 1.2 * a * Math.sin(t * 71);
function openFirst(t) { const ty = 1010;
  let s = stageBG("vd3", [960, 640], 2.2, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#EAF6FF" opacity=".3"/>`;
  s += `<rect x="-20" y="${ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${ty + 30}" width="1960" height="120" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`;
  s += TF(1560, ty + 4, 1.15, iceBowl20(t));
  s += `<g transform="translate(${n2(shiver(t, t < 2.2 || (t > MK("obrr") - .1 && t < MK("obrr") + 1.2) ? 1 : .35))} 0)">${basilIce(OPEN1.x, OPEN1.y, OPEN1.h, t, { look: 2, jump: [[MK("oobv") + .05, 12]] })}</g>`;
  return s; }
const hookBig = (t) => slamV2("DOES COLD", 104, 92, "#fff", clamp((t + .25) / .3), 1420) + slamV2("FLOW?", 226, 120, "#9FDBFF", clamp((t + .15) / .3), 1420);
const hookWords = () => T(960, 80, "DOES COLD FLOW?", 52, "#9FDBFF", { ls: 3, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });

// the close-ups' background: the Help Desk, blurred (depth of field)
const deskCU = (wx, z = 2.0, blur = 4) => stageBG("vd3", [wx, 700], z, [960, 560], { blur });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil holding an ice cube, a drop falling, shivering; DOES COLD FLOW? and BRRR! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "ice"], scene: "hook", label: "INSERT (the first frame): Basil holds an ice cube between his paws, drops falling, shivering; DOES COLD FLOW?, BRRR!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1500, 560, "BRRR!", { size: 96, d: 1.9, rot: -7, col: "#CFEFFF" }) + sfxWord(t, MK("obrr") + .5, 1500, 560, "BRRR!", { size: 88, d: 1.0, rot: 6, col: "#CFEFFF" })
      + say("o001", 1330, 760, t, { maxW: 620 }) + LOGO(t) },
  /* 2 WIDE: Momo and Pip have come in, in front of the desk (a cut: no walk or run poses); Basil with the ice cube */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "desk"], scene: "hook", label: "WIDE: Momo and Pip have come in; Basil at the Help Desk with the ice cube, the bowl of ice on the desk",
    render: (t) => deskWide(t, { momoFront: 1, mx: 1130, mp: [[0, "sit"], [LB("o002") + .1, "pointing"]], pp2: [[0, "surprised"]], bj: [[LA("o002") + .2, 10]] }) + hookWords() + say("o002", 1250, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip, thinking: "Um... maybe it's heat, coming out of the ice?" */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip, thinking: maybe it's heat, coming out of the ice?",
    render: (t) => deskCU(760) + stageCast("pip", 1300, 1400, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o003", 620, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo, curious (her thinking painting): "Hmm. What's really flowing?" */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo, curious: what's really flowing?",
    render: (t) => deskCU(1200) + stageCast("momo", 620, 1420, 1180, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1300, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the Help Desk, Basil still holding the ice; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the Help Desk, Basil still holding the ice",
    render: (t) => { const w0 = LA("h004") + .05; return deskWide(t, { momoFront: 1, mx: 1130, bj: [[w0 + .4, 12], [MK("hinv"), 12]], mp: [[0, "sit"], ...waveOnce(w0)], pp2: [[0, "sit"], ...waveOnce(w0 + .8)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 COLD: ICE TO PAW, 2 HEAT: ICE TO PAW, 3 HEAT: PAW TO ICE (ep20art.js cardPic20)
const FIXLAB3 = [["COLD:", "ICE TO PAW"], ["HEAT:", "ICE TO PAW"], ["HEAT:", "PAW TO ICE"]];
function x3fixPic(t, n) { return cardPic20(t, n); }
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
const QTXT = "What is really flowing?";
// 7 MEDIUM: Basil's paw and the ice cube big (Basil from the knees up, holding it), a "?" between his paw and the ice; PAW FEELS COLD
function shotPawQ(t) { const B0 = { x: 700, y: 1290, h: 1150 }, [ix, iy] = icePt(B0.x, B0.y, B0.h);
  return deskCU(900, 2.2, 6) + `<rect width="1920" height="1080" fill="#DFF3FF" opacity=".25"/>` + basilIce(B0.x, B0.y, B0.h, t, { look: 2 })
    + (t > MK("pflow") - .2 ? TF(ix + 280, iy - 250, spring(t, MK("pflow") - .2, .45) * (1 + .05 * Math.sin(t * 5)), T(0, 60, "?", 200, P.sun, { x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "")
    + chipA(t, MK("pfeel") - .15, 1480, 900, "paw feels COLD", 56, "#fff", COLDC); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: Basil's paw and the ice cube big, a ? */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["basil", "ice"], scene: "pick", label: "MEDIUM: Basil's paw and the ice cube big, a ? beside them (his paw feels cold: what is really flowing?)", render: (t) => shotPawQ(t) + HUD(t) },
  /* 8 INSERT: the three cards in a row; 1 and 2 light up as Heart names them */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 COLD: ICE TO PAW, 2 HEAT: ICE TO PAW, 3 HEAT: PAW TO ICE), 1 and 2 lit as named",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = n < 3 ? MK("c" + n) - .1 : 1e9, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 680, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 680 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 9 INSERT: card 3 big, lit, the other two small at the left */
  { t0: gapCut("l103", "l103b"), kind: "INS", subj: ["card3"], scene: "pick", label: "INSERT: card 3 (HEAT: PAW TO ICE) lights up big beside the other two",
    render: (t) => `<rect width="1920" height="1080" fill="#3B2C7A"/>` + `<g opacity=".25" transform="translate(1240 560) rotate(${n2(t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + OP(.75, TF(330, 330, .5, x2fixCard(t, 1)) + TF(330, 780, .5, x2fixCard(t, 2))) + TF(1240, 580 - 18 * pulse(t, MK("c3") - .1, .02, .25), 1.15 * spring(t, MK("c3") - .15, .4) + .001, x2fixCard(t, 3, { glow: t > MK("c3") - .1 ? .9 : 0 })) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l103b", "l104", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (heat, ice to paw), unsure",
    render: (t) => bg("stage") + TF(1610, 760, .7, x2fixCard(t, 2)) + stageCast("pip", 700, 1400, 1180, t, { look: 2, poses: [[0, "thinking"]] }) + say("p102", 1300, 740, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (heat, paw to ice)",
    render: (t) => bg("stage") + TF(320, 760, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { flip: true, achieved: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .1, "cheer"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 620, 740, t, { maxW: 820 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the ice cube, the paw and a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0] - 70, RC[1] + 40, .75, iceCube20(t, 120))}${TF(RC[0] + 170, RC[1] + 110, .38, `<g transform="scale(-1 1)">${pawUp20()}</g>`)}${T(RC[0] + 30, RC[1] - 50, "?", 130, P.sun, { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 3)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
