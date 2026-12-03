// s1.js: P4 EP8 Explained "What Is Matter? Is Air Matter?" (29 Nov 2026): THE HOOK (a clear tank of water, a glass cup held upside down
// and pushed right under, a dry tissue stuck in its top, the water stopping just inside the rim, IS THIS CUP EMPTY?, Heart's voice at
// 0.3 s), the ONE GLITCH scan gag ("Cup: empty. Contents: nothing."; he never returns), the welcome, THE PICK, THE LOCK-IN and THE PICKS.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP7 Explained's s1.js; GLITCH's roll-in and roll-off from P4 EP4's.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 }, TANKD = [890, 800, .3], CUPD = [1200, 800, .42];   // the Help Desk; the tank and the dry cup on it (world, vd3)
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the tank of water (with the cup held under when o.under) and the dry, empty cup standing on the desk (world)
const deskTank = (t, o = {}) => TF(TANKD[0], TANKD[1], TANKD[2], tankE8(t, { cup: !!o.under, hand: false, ...(o.tk || {}) })) + (o.nocup || o.under ? "" : TF(CUPD[0], CUPD[1], CUPD[2], cupE8(t, { glow: o.glow || 0 })));
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
// GLITCH, with a little idle life (no frozen pose): a slow hover bob and a slight sway (P4 EP4)
const glitchAt = (t, x, y, k, o = {}) => TF(x, y + 3 * k * Math.sin(t * 2.7), o.right ? k : -k, `<!--FACES:right glitch-->` + glitchV3(t, { pose: "base", mirror: !o.right, ...o }), .8 * Math.sin(t * 1.9), k);
// his screen (the readouts on the header and the BOTTOM panel row only: his eyes stay clear)
const scrHead = (a, b) => scrBox(.06, .2) + scrTxt(.14, a, .075) + scrTxt(.225, b, .06);
const scrLine = (a, b, col = "#9FFFE0") => scrBox(.7, .24) + scrTxt(.79, a, .066, col) + scrTxt(.88, b, .066, col);
const scrG1 = (t) => { const w = W1("g001"); if (t >= MK("nothing") - .1) return scrHead("SCAN", "COMPLETE ✓") + scrLine("CONTENTS:", "NOTHING", "#FFE08A"); if (t >= w[2].a - .1) return scrHead("SCAN", "COMPLETE ✓") + scrLine("CUP:", "EMPTY", "#B8FF9A"); return scrHead("SCAN", "MODE") + scrLine("SCANNING", "CUP...", "#9FFFE0"); };
const scrG3 = (t) => t >= MK("rescan") - .1 ? scrHead("RESCANNING", "...") + scrLine("AIR:", "NOT DETECTED", "#FFB3A0") : t >= LA("g003") ? scrHead("SCAN", "MODE") + scrLine("AIR:", "NOT DETECTED", "#FFB3A0") : scrHead("SCAN", "COMPLETE ✓") + scrLine("CONTENTS:", "NOTHING", "#FFE08A");
// his scan beam: a soft green fan from the edge of his screen to the cup, a bright line sweeping up and down it (drawn UNDER him)
const scanBeam = (t, x0, y0, x1, y1, h1, on) => { if (on <= 0) return ""; const v = .5 + .5 * Math.sin(t * 5), ys = lerp(y1 - h1, y1, v);
  return OP(on, `<path d="M${n2(x0)} ${n2(y0 - 20)} L${n2(x1)} ${n2(y1 - h1)} L${n2(x1)} ${n2(y1)} L${n2(x0)} ${n2(y0 + 20)}Z" fill="#7CFFC4" opacity=".22"/><path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(ys)}" stroke="#3FE0B0" stroke-width="6" opacity=".8" stroke-linecap="round"/>`); };

// the hook picture (full frame): the tank of water big, the cup held upside down and pushed right under, a dry tissue in its top, the water
// stopping just inside the rim; IS THIS CUP EMPTY? slams in
function hookPic(t) { return stageBG("vd3", [960, 640], 2.2, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#EAF6FF" opacity=".35"/>`
  + TF(1240, 1190, 2.0, tankE8(t, { cup: true, ry: -175, stand: false })) + slamV2("IS THIS", 250, 120, P.sun, clamp((t - .05) / .2), 470) + slamV2("CUP EMPTY?", 400, 120, P.sun, clamp((t - .25) / .2), 470)
  + LAB(TF(1700, 960, 1, tpill(0, 0, "a dry tissue inside", 40, "#fff", P.ink, { w: 700 }))); }

// the Help Desk wide (world vd3): the trio round the desk, the tank and the dry cup on it
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = stageBG("vd3", [960, 700], 1.3, [960, 600]);
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskTank(t, o), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the cup upside down under water, a dry tissue inside; IS THIS CUP EMPTY?; Heart inside the first second */
  { t0: 0, kind: "INS", subj: ["hook-cup"], scene: "hook", label: "INSERT: the hook: the cup upside down under water, a dry tissue inside, IS THIS CUP EMPTY?",
    render: (t) => hookPic(t) + say("h001", 470, 640, t) + LOGO(t) },
  /* 2 WIDE: the void deck Help Desk, the tank and a dry cup on it, the trio */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck Help Desk, the tank and a dry cup, the trio",
    render: (t) => deskWide(t, { mp: [[0, "thinking"]], pp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + say("h002", 960, 200, t) + LOGO(t) },
  /* 3 MEDIUM: GLITCH rolls in beside the dry cup and scans it: "Scan complete. Cup: empty. Contents: nothing." (BEEP-BOOP!) */
  { t0: MK("gin") - .05, kind: "MED", subj: ["glitch", "cup"], scene: "hook", label: "MEDIUM: GLITCH scans the dry cup (BEEP-BOOP!)",
    render: (t) => { const u = clamp((t - MK("gin")) / .8), gx = lerp(-520, 560, eo(u)), c = stageCam([1200, 640], 2.1, [1340, 560]), on = clamp((t - LA("g001") + .4) / .3), [cx, cy] = camPt(c, [CUPD[0], CUPD[1]]);
      return stageBG("vd3", [1200, 640], 2.1, [1340, 560], { blur: 4 }) + stageFG(c, deskW(t)) + scanBeam(t, gx + 170, 770, cx - 60, cy - 10, 200, on) + stageFG(c, TF(CUPD[0], CUPD[1], CUPD[2], cupE8(t, { glow: on * (.5 + .5 * Math.sin(t * 5)) })))
        + glitchAt(t, gx, 1230, .9, { right: true, face: t < MK("nothing") - .2 ? "narrow" : "smug", roll: (gx + 520) / .9, scr: scrG1(t) }) + sfxWord(t, LA("g001") - .3, 1560, 260, "BEEP-BOOP!", { size: 80, d: .9, rot: 7 }) + say("g001", 1000, 250, t) + LOGO(t); } },
  /* 4 CLOSE-UP: Pip, careful and polite: "Um... it's full of air!" (pointing at the cup) */
  { t0: gapCut("g001", "g002"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: it's full of air!",
    render: (t) => stageBG("vd3", [1500, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("pip", 900, 1380, 1180, t, { flip: true, poses: [[0, "sit"], [W1("g002")[2].a - .05, "pointing"], [LB("g002") + .5, "sit"]], look: -2 }) + say("g002", 1450, 300, t) + LOGO(t) },
  /* 5 MEDIUM: GLITCH (facing the cup): "Air: not detected. ...Rescanning." then he turns and rolls away, still scanning, facing the way he goes (WHIRR!) */
  { t0: gapCut("g002", "g003"), kind: "MED", subj: ["glitch", "cup"], scene: "hook", label: "MEDIUM: GLITCH rolls away, still scanning (WHIRR!)",
    render: (t) => { const go = clamp((t - MK("roll") - .05) / 1.0), gx = lerp(1340, 2400, ei(go)), c = stageCam([1200, 640], 1.9, [560, 600]), [cx, cy] = camPt(c, [CUPD[0], CUPD[1]]), away = t >= MK("roll") - .05;
      return stageBG("vd3", [1200, 640], 1.9, [560, 600], { blur: 3 }) + stageFG(c, deskW(t)) + scanBeam(t, gx - 170, 770, cx + 60, cy - 10, 190, away ? 0 : clamp((t - LA("g003")) / .3)) + stageFG(c, TF(CUPD[0], CUPD[1], CUPD[2], cupE8(t, {})))
        + glitchAt(t, gx, 1230, .82, { right: away, face: t < LB("g003") + .1 ? "grumpy" : "narrow", roll: (gx - 1340) / .82, scr: scrG3(t) })
        + sfxWord(t, MK("roll") + .1, 980, 300, "WHIRR!", { size: 84, d: .85, rot: -6 }) + say("g003", 1300, 260, t) + LOGO(t); } },
  /* 6 WIDE (the welcome opens on its wide): the trio at the Help Desk, the tank and the cup on it (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk",
    render: (t) => { const w0 = LA("h003") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 GETS WET, 2 FLOATS OUT, 3 STAYS DRY; the pictures: the tissue soaked, floating, dry
const FIXLAB3 = [["GETS", "WET"], ["FLOATS", "OUT"], ["STAYS", "DRY"]];
function x3fixPic(t, n) { return tissueCard8(t, n); }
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
const QTXT = "Cup pushed in: what happens to the tissue?";
// the cup pushed straight down, upside down, into the water (from t0, over d s): the rim goes in; the water stops just inside the rim
const pushCup = (t, t0, d = 1.6) => { const ry = lerp(-760, -175, eio(clamp((t - t0) / d))), under = ry + TK.S; return { cup: true, ry, lvl: under <= 0 ? ry : ry - 22 * clamp(under / 80) }; };
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the side view, then the three cards pop as Heart names them */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the cup pushed in, then the three cards (1 GETS WET, 2 FLOATS OUT, 3 STAYS DRY)",
    render: (t) => bg("daystage") + (t < MK("c1") - .1 ? TF(960, 1050, .95, tankE8(t, pushCup(t, MK("push") - .1))) : "") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { tin: [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1] }) + HUD(t) },
  /* 8 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 9 CARD: THE LOCK-IN (6.5 s): the ring with the side view, the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 10 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"], [W1("p101")[2].a - .05, "surprised"], [LB("p101") + .3, "sit"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + say("p101", 760, 560, t) + HUD(t) },
  /* 11 CLOSE-UP: Basil (bold, arms crossed) with card 2: "Two. It floats out. Obviously." */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (floats out)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("basil", 760, 1310, 1150, t, { poses: [[0, "pointing"], [W1("p102")[4].a - .1, "arms_crossed"]], look: 2 }) + say("p102", 1300, 700, t) + HUD(t) },
  /* 12 CLOSE-UP: Momo (bold: "It's large, so it does the big job!") with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (stays dry)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { poses: [[0, "pointing"], [LB("p103") + .05, "cheer"], [LB("p103") + 1.2, "sit"]], look: -2, achieved: true }) + say("p103", 620, 720, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 250, .5, tankE8(t, { cup: true }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 and Momo +1 (card 3)
SCORE4.push([MK("coin") - .05, 1, 0, 1, 0]);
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
