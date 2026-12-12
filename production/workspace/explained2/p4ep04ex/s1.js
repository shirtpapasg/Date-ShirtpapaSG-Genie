// s1.js: P4 EP4 Explained "Why Do Plant Parts Look So Different?" (29 Nov 2026): THE HOOK (the taped-up cactus being watered, IS A
// CACTUS EVEN A PLANT?, Heart's voice in the first second), the ONE GLITCH tape gag, the welcome, THE PICK, THE LOCK-IN and THE PICKS.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare), no hats, no bike helmets. The cactus: a plain code plant (ep4art.js), no face.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const DK = { x: 980, y: 800, k: 1.13 }, CXDESK = [880, 802, .42];   // the Help Desk; the cactus on it (world, vd3): base point and scale
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the cactus on the desk (world): o.leaves (the plastic leaves while they are on), o.can (the watering can standing beside it)
const deskCactus = (t, o = {}) => TF(CXDESK[0], CXDESK[1], CXDESK[2], cactusE4(t, { leaves: o.leaves })) + (o.can ? TF(CXDESK[0] + 150, CXDESK[1], .42, canV3(t, {})) : "") + (o.drop ? TF(CXDESK[0] - 40, CXDESK[1] - 66, .32, waterDrop(1)) : "");
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// GLITCH, with a little idle life (no frozen pose): a slow hover bob and a slight sway
const glitchAt = (t, x, y, k, o = {}) => TF(x, y + 3 * k * Math.sin(t * 2.7), o.right ? k : -k, `<!--FACES:right glitch-->` + glitchTape(t, { mirror: !o.right, ...o }), .8 * Math.sin(t * 1.9), k);
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
// his screen (the readouts on the header and the BOTTOM panel row only: his eyes stay clear): PLANT CARE on top
const scrPC = () => scrBox(.06, .2) + scrTxt(.14, "PLANT CARE", .075) + scrTxt(.225, "MODE", .06);
const scrLine = (a, b, col = "#9FFFE0") => scrBox(.7, .24) + scrTxt(.79, a, .066, col) + scrTxt(.88, b, .066, col);
const scrG1 = (t) => { const w = W1("g001"); if (t >= MK("installed") - .05) return scrPC() + scrLine("LEAVES:", "INSTALLED ✓", "#B8FF9A"); if (t >= w[0].a) return scrPC() + scrLine("LEAF BLADE:", "NOT FOUND", "#FFB3A0"); return scrPC(); };
const scrG4 = (t) => t >= LA("g004") + .4 ? scrPC() + scrLine("WATERING:", "PAUSED ❚❚", "#FFE08A") : scrPC() + scrLine("LEAVES:", "INSTALLED ✓", "#B8FF9A");
// the world at the Help Desk (wide): the trio and the cactus on the desk
const worldW = (t, c, who, o = {}) => { const at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  if (who.includes("basil")) { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskCactus(t, o), c[0], c[1], c[2]);
  if (who.includes("momo")) { const [x, y] = at(MOM); s += stageCast("momo", x + (o.mdx || 0), y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 6 }); }
  if (who.includes("pip")) { const [x, y] = at(PIP); s += stageCast("pip", x + (o.pdx || 0), y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -6 }); }
  return s; };

// the hook picture (full frame): the cactus big on the Help Desk, three shiny plastic leaves taped on, the can pouring over it (SPLOSH!),
// the wall calendar with a drop on EVERY day; IS A CACTUS EVEN A PLANT? slams in
function hookPic(t) { const pour = clamp((t - .05) / .3), sx = 1285, sy = 444, tx = 1040, ty = 482;
  let s = stageBG("vd3", [1080, 620], 2.4, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF3D9" opacity=".25"/>`;
  s += TF(330, 610, 1, calendarE4({ title: "NOVEMBER" }), -4) + LAB(TF(330, 860, 1, tpill(0, 0, "water every day!", 38, "#fff", P.ink, { w: 700 })));
  s += `<rect x="560" y="930" width="1500" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="6"/><rect x="540" y="905" width="1540" height="34" rx="8" fill="#F1EBDD" stroke="${P.ink}" stroke-width="6"/>`;
  s += TF(900, 922, 1.0, cactusE4(t, { leaves: true }));
  s += streamV3(t, sx, sy, tx, ty, pour, 20) + splashE4(t, tx, ty, 1.1);
  s += `<g transform="translate(1520 420) scale(-1.25 1.25)">${canV3(t, { tilt: 40 })}</g>`;
  s += sfxWord(t, .35, 1360, 700, "SPLOSH!", { size: 96, d: 1.2, rot: 8, col: "#7CC8F2" });
  return s + slamV2("IS A CACTUS EVEN A PLANT?", 150, 104, P.sun, clamp((t - .05) / .2)); }

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the taped-up cactus being watered; the question slams in; Heart speaks inside the first second */
  { t0: 0, kind: "INS", subj: ["hook-cactus"], scene: "hook", label: "INSERT: the hook: the cactus, plastic leaves, the can pouring (SPLOSH!), IS A CACTUS EVEN A PLANT?",
    render: (t) => hookPic(t) + say("h001", 1500, 940, t) + LOGO(t) },
  /* 2 WIDE: the void deck Help Desk, the cactus on it (the can beside it), the trio staring */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the Help Desk, the cactus on it, the trio staring",
    render: (t) => worldW(t, [1, 960, 540], ["basil", "momo", "pip"], { leaves: true, can: true, bp: [[0, "thinking"]], mp: [[0, "surprised"]], pp: [[0, "thinking"]] }) + say("h002", 960, 300, t) + LOGO(t) },
  /* 3 MEDIUM: GLITCH rolls in with his tape roll beside the cactus: "Leaf blade: not found. So I installed some." (SKRITCH! one more strip) */
  { t0: MK("gin") - .05, kind: "MED", subj: ["glitch", "cactus"], scene: "hook", label: "MEDIUM: GLITCH with his tape roll and the cactus (SKRITCH!)",
    render: (t) => { const u = clamp((t - MK("gin")) / .8), gx = lerp(-300, 560, eo(u)), c = stageCam([880, 640], 2.1, [1340, 560]), tp = clamp((t - MK("tape") - .1) / .2);
      return stageBG("vd3", [880, 640], 2.1, [1340, 560], { blur: 4 }) + stageFG(c, deskW(t) + TF(CXDESK[0], CXDESK[1], CXDESK[2], cactusE4(t, { leaves: true, tapeNew: tp })) + TF(CXDESK[0] - 160, CXDESK[1], .42, canV3(t, {})))
        + glitchAt(t, gx, 1230, .9, { right: true, face: "smug", roll: (gx + 300) / .9, scr: scrG1(t) }) + sfxWord(t, MK("tape") + .1, 1560, 260, "SKRITCH!", { size: 88, d: .85, rot: 7 }) + say("g001", 1000, 250, t) + LOGO(t); } },
  /* 4 CLOSE-UP: Pip, careful and polite */
  { t0: gapCut("g001", "g002", .85), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: you can't just tape leaves on!",
    render: (t) => stageBG("vd3", [1500, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("pip", 900, 1340, 1220, t, { flip: true, poses: [[0, "sit"]], look: -2 }) + say("g002", 1450, 300, t) + LOGO(t) },
  /* 5 CLOSE-UP: Basil, deadpan */
  { t0: gapCut("g002", "g003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: who waters a cactus every day? (deadpan)",
    render: (t) => stageBG("vd3", [1170, 720], 2.0, [960, 540], { blur: 4 }) + stageCast("basil", 1000, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [LB("g003") + .1, "arms_crossed"]], look: -2 }) + say("g003", 520, 300, t) + LOGO(t) },
  /* 6 MEDIUM: GLITCH sets the can down: "...Watering: paused." and rolls away, facing the way he goes (WHIRR!) */
  { t0: gapCut("g003", "g004"), kind: "MED", subj: ["glitch", "can"], scene: "hook", label: "MEDIUM: GLITCH sets the can down and rolls away (WHIRR!)",
    render: (t) => { const s0 = gapCut("g003", "g004"), dn = clamp((t - s0) / .35), go = clamp((t - MK("roll") - .1) / .9), gx = lerp(640, 2350, ei(go)), c = stageCam([700, 640], 1.9, [1300, 600]);
      return stageBG("vd3", [700, 640], 1.9, [1300, 600], { blur: 3 }) + stageFG(c, deskW(t) + TF(CXDESK[0], CXDESK[1], CXDESK[2], cactusE4(t, { leaves: true })) + TF(CXDESK[0] + 160, CXDESK[1] - 60 * (1 - eo(dn)), .42, canV3(t, {})))
        + glitchAt(t, gx, 1230, .82, { right: true, face: t < LB("g004") + .1 ? "grumpy" : "plain", roll: (gx - 640) / .82, scr: scrG4(t) })
        + sfxWord(t, MK("roll") + .15, 520, 300, "WHIRR!", { size: 84, d: .85, rot: -6 }) + say("g004", 1400, 300, t) + LOGO(t); } },
  /* 7 WIDE (the welcome opens on its wide): the trio at the Help Desk, the cactus between them (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk, the cactus between them",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + welcomeCast(t) + LOGO(t) },
];
function welcomeCast(t) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = "";
  const w0 = LA("h003") + .05; { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .5)], look: -4 }); }
  s += CAM(deskW(t) + deskCactus(t, { leaves: true }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + 1.0)], look: -4 }); }
  return s; }
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 SPINES, 2 GREEN STEM, 3 ROOTS
const FIXLAB3 = [["ITS", "SPINES"], ["ITS GREEN", "STEM"], ["ITS", "ROOTS"]];
function x3fixPic(t, n) {
  if (n === 1) return TF(0, 10, 1.05, spinePatch());
  if (n === 2) return TF(0, 210, .62, cactusE4(t, { stemHi: .5 }));
  return TF(0, 20, 1.05, rootsPic()); }
function x2fixCard(t, n, o = {}) { const col = ["#FF6A3D", "#3AA6E8", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(72, 72 * 420 / tw(s, 72, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#F3EBDA"/><g transform="translate(0 -88) scale(.82)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + T(0, 156, l1, fit(l1), "#fff") + T(0, 226, l2, fit(l2), "#fff")
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(960, 70, txt, 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Which part makes a cactus's food?";
const SH_PICK = () => [
  /* P1 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* P2 INSERT: the three cards pop as Heart names them */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 SPINES, 2 GREEN STEM, 3 ROOTS)",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + (t < MK("c1") - .1 ? TF(960, 600, spring(t, SCN.pick.t0 + 1.4, .45) * .55, cactusE4(t, {})) : "") + cards3(t, [480, 960, 1440], 600, .95, { tin: [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1] }) + HUD(t) },
  /* P3 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* L1 CARD: THE LOCK-IN (6.5 s): the ring with the cactus, the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* K1 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Pip 2, Basil 3 */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "picks", label: "WIDE: the picks (Momo 1, Pip 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 700, 560, t) + HUD(t) },
  /* K2 CLOSE-UP: Pip (careful) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (green stem)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("pip", 760, 1340, 1220, t, { poses: [[0, "sit"]] }) + say("p102", 1300, 700, t) + HUD(t) },
  /* K3 CLOSE-UP: Basil (smug: "Obviously.") with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (roots)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [LB("p103") + .05, "arms_crossed"]], look: -2 }) + say("p103", 640, 720, t) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, peeking over his clipboard held BELOW his eyes)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 150, .5, cactusE4(t, {}))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }) + TF(250, 1076 - 440 * .22, .7, clipPip()); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 and Pip +1 (card 2)
SCORE4.push([MK("coin") - .05, 1, 1, 0, 0]);
