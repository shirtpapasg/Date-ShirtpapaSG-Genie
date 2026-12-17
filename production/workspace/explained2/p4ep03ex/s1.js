// s1.js: P4 EP3 "Parts of a Leaf" (the first new-style TheOneApp, Explained episode), THE HOOK TEST CLIP (0:00-0:23.5): the 5-s hook (the
// backlit leaf, WHOSE LEAF?, Heart's question in the first second), the one GLITCH tape gag, Heart's welcome. STAGED SHOTS (../kit/stage.js):
// every shot composed for itself; cuts only in the gaps between lines; no camera move in this clip (the episode's two: ZOOM IN! and the
// shrink into the drop, both in THE LAB part).
P.lim = "#6FB3DE"; BNAME.lim = "Uncle Lim";
window.PIP_HELMET = false; window.BASIL_HELMET = false;   /* no bike helmets (SERIES_FORMAT 6z): Pip goggles only, Basil his deerstalker (EP3's look) */
const slamV2 = (txt, y, size, col, k) => k <= 0 ? "" : TF(960, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const DK = { x: 980, y: 800, k: 1.13 }, LEAFDESK = [905, 790];
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
const deskLeaf = (k = .44) => TF(LEAFDESK[0], LEAFDESK[1], k, `<g transform="rotate(-6) scale(1 .42) translate(-120 0)">${hibLeaf({ id: "dl" })}</g>`);
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
const TRUNK = [118, 390];                                    // the mango tree's trunk in the void deck's open side (world, vd3)
window.CAP = () => null;                                    // (29 Nov, the teacher: the painted deerstalker only; basil_det.js)                                     // Basil's deerstalker, worn from the first frame (tipped back)
// GLITCH, with a little idle life (the teacher, 29 Nov: no character holds a frozen pose): a slow hover bob and a slight sway
const glitchAt = (t, x, y, k, o = {}) => TF(x, y + 3 * k * Math.sin(t * 2.7), o.right ? k : -k, `<!--FACES:right glitch-->` + glitchTape(t, { mirror: !o.right, ...o }), .8 * Math.sin(t * 1.9), k);
// A WAVE THAT MOVES (the teacher, 29 Nov: "the pet buddies are raising their hands for so long without moving"): the paw goes up, the body
// rocks side to side 2-3 times (about 0.45 s a swing; lib.js buddy0's waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
// Basil's painted deerstalker poses (the teacher, 29 Nov 2026: basil_det_*): a wave or a cheer ALTERNATES with his happy pose, 2-3 swings of
// about 0.4 s, then the arm comes down (no raised paw is ever held still)
const detSwing = (t0, up = "det_wave", n = 3, step = .42, end = "sit") => { const P = []; for (let i = 0; i < n; i++) P.push([t0 + 2 * i * step, up], [t0 + (2 * i + 1) * step, "det_happy"]); P.push([t0 + 2 * n * step, end]); return P; };
const LOGO = (t) => logo(t);
// his screen fills in as he reads: GREEN · BIG · MANGO TREE (each as he says it)
// his screen while he reads (teacher, 29 Nov: "fix the eyes": the readout never covers his eyes): the header LEAF RETURN SERVICE on top, his
// eyes free in the middle, the readout on the BOTTOM panel row only: "COLOUR: GREEN" -> "GREEN · BIG" -> "OWNER: MANGO TREE"
const scrRead1 = (t) => { const w = W1("g001"); let s = scrLRS();
  if (t >= w[2].a) return s + scrOwner("MANGO TREE");
  if (t >= w[0].a) s += scrBox(.72, .2) + `<rect x=".14" y=".775" width=".09" height=".09" rx=".015" fill="#4FA23A" stroke="#9FFFE0" stroke-width=".008"/>` + scrTxt(.845, t >= w[1].a ? "GREEN · BIG" : "COLOUR: GREEN", .068)
    + (t >= w[1].a ? `<rect x=".78" y=".8" width=".1" height=".04" rx=".01" fill="#F2C94C"/>` : "");
  return s; };
// the mystery leaf taped onto the mango trunk (world coordinates; on = 0..1 the slap; off = 0..1 the peel)
const tapedOn = (t, on, off) => { if (on <= 0 || off >= 1) return ""; const k = lerp(1.25, 1, eo(on)), dy = 60 * eo(off);
  return OP(1 - off, TF(TRUNK[0] + 10, TRUNK[1] + dy, .62 * k, `<g transform="rotate(-62) translate(-40 0)">${hibLeaf({ id: "tk" })}</g>` + (off < .3 ? tapeX(-4, -20, 1.3, 20) + tapeX(70, -120, 1.1, -14) : ""))); };
const worldW = (t, c, who) => { const at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  if (who.includes("basil")) { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"], [WA2("h002") + .2, "det_think"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(), c[0], c[1], c[2]);
  if (who.includes("momo")) { const [x, y] = at(MOM); s += stageCast("momo", x, y, MOM[2] * c[0], t, { poses: [[0, "sit"]], look: 6 }); }
  if (who.includes("pip")) { const [x, y] = at(PIP); s += stageCast("pip", x, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"]], look: -6 }); }
  return s; };
// the hook's labels on the three plants, popping as Heart asks "Which plant"
const plantTag = (t, t0, x, y, txt) => `<g data-lab="1">${TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, 40, "#fff", P.ink, { w: 700 }))}</g>`;

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the mystery leaf huge and lit from behind, every vein glowing, on a deep teal field; WHOSE LEAF? slams in.
     Heart's question starts in the first second */
  { t0: 0, kind: "INS", subj: ["hook-leaf"], scene: "hook", label: "INSERT: the hook: the backlit leaf, WHOSE LEAF?",
    render: (t) => `<defs><radialGradient id="hkG" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#2E8A7A"/><stop offset=".55" stop-color="#16413F"/><stop offset="1" stop-color="#0B1E22"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#hkG)"/>`
      + `<ellipse cx="960" cy="640" rx="${n2(640 + 30 * Math.sin(t * 2))}" ry="330" fill="#FFF6B0" opacity=".16" filter="url(#b60)"/>`
      + TF(960, 660, 3.1 * (1 + .012 * t), `<g transform="rotate(-18) translate(-140 0)">${hibLeaf({ id: "hk", glow: 1 })}</g>`)
      + slamV2("WHOSE LEAF?", 170, 140, P.sun, clamp((t - .05) / .2)) + say("h001", 1500, 900, t) + LOGO(t) },
  /* 2 WIDE: the void deck: the leaf on the Help Desk, the trio, and the three plants it might have come from (labels pop on "Which plant") */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck, the leaf on the desk, three plants",
    render: (t) => { const a = WA2("h002"); return worldW(t, [1, 960, 540], ["basil", "momo", "pip"]) + plantTag(t, a + .1, 250, 640, "pandan") + plantTag(t, a + .35, 330, 300, "mango tree") + plantTag(t, a + .6, 1700, 560, "hibiscus")
      + say("h002", 960, 300, t) + LOGO(t); } },
  /* 3 TWO-SHOT, cut on the action: GLITCH rolls in from the left with his tape roll (SKRRRITCH!); Momo turns (60+ px apart) */
  { t0: MK("skr") - .05, kind: "TWO", subj: ["glitch", "momo"], scene: "hook", label: "TWO-SHOT: GLITCH rolls in (SKRRRITCH!), Momo turns",
    render: (t) => { const u = clamp((t - MK("skr")) / .95), gx = lerp(-420, 560, eo(u));
      return stageBG("vd3", [420, 760], 1.7, [960, 540], { blur: 2 }) + stageCast("momo", 1430, 1240, 720, t, { flip: true, poses: [[0, "surprised"]], look: -4 })
        + glitchAt(t, gx, 1200, .74, { right: true, face: "smug", roll: (gx + 420) / .74, scr: scrLRS() }) + sfxWord(t, MK("skr") + .05, 760, 330, "SKRRRITCH!", { size: 76, d: .95, rot: -6 }) + LOGO(t); } },
  /* 4 CLOSE-UP: GLITCH reads the leaf by colour and size only; his screen fills in as he speaks */
  { t0: LA("g001") - .2, kind: "CU", subj: ["glitch"], scene: "hook", label: "CLOSE-UP: GLITCH: Green. Big. Mango tree.",
    render: (t) => stageBG("vd3", [300, 680], 2.2, [960, 540], { blur: 4 }) + glitchAt(t, 620, 1250, 1.3, { right: true, face: "smug", scr: scrRead1(t) }) + say("g001", 1400, 330, t) + LOGO(t) },
  /* 5 INSERT: the leaf slapped onto the mango tree's trunk with sticky tape: SKRITCH! */
  { t0: gapCut("g001", "g002", .15), kind: "INS", subj: ["trunk"], scene: "hook", label: "INSERT: the leaf taped onto the mango tree (SKRITCH!)",
    render: (t) => stageBG("vd3", [150, 330], 2.4, [900, 600], { world: () => tapedOn(t, clamp((t - MK("tape") - .15) / .18), 0) })
      + sfxWord(t, MK("tape") + .3, 1290, 330, "SKRITCH!", { size: 92, d: .85, rot: 7 }) + LOGO(t) },
  /* 5b REACTION (silent, a quick cut on the SKRITCH!): Basil, shocked (the teacher's painted pose) */
  { t0: MK("tape") + .72, kind: "REACT", subj: ["basil"], scene: "hook", label: "REACTION: Basil, shocked (the tape)",
    render: (t) => stageBG("vd3", [1170, 720], 2.0, [960, 540], { blur: 4 }) + stageCast("basil", 1000, 1426, 1300, t, { flip: true, nofx: true, poses: [[0, "det_shocked"]], look: -2 }) + LOGO(t) },
  /* 6 CLOSE-UP: Pip, careful and polite */
  { t0: gapCut("g001", "g002", .9), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: you can't just tape it on!",
    render: (t) => stageBG("vd3", [1500, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("pip", 900, 1340, 1220, t, { flip: true, poses: [[0, "sit"]], look: -2 }) + say("g002", 1450, 300, t) + LOGO(t) },
  /* 7 CLOSE-UP: Basil, deadpan, in his deerstalker (the hat wholly in the frame) */
  { t0: gapCut("g002", "g003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: not even a mango leaf (deadpan)",
    render: (t) => stageBG("vd3", [1170, 720], 2.0, [960, 540], { blur: 4 }) + stageCast("basil", 1000, 1739, 1552, t, { flip: true, poses: [[0, "sit"]], look: -2 })   /* (29 Nov) restaged for the painted idle pose: hat top ~10 % */ + say("g003", 520, 300, t) + LOGO(t) },
  /* 8 MEDIUM: GLITCH at the trunk: "...Removing tape." He peels the leaf off (SKRITCH!) and rolls away, facing the way he goes */
  { t0: gapCut("g003", "g004"), kind: "MED", subj: ["glitch"], scene: "hook", label: "MEDIUM: GLITCH peels the tape off and rolls away",
    render: (t) => { const pe = clamp((t - MK("peel") - .1) / .45), go = clamp((t - MK("peel") - .55) / .7), gx = lerp(820, 1500, ei(go));
      return stageBG("vd3", [200, 520], 1.6, [760, 560], { world: () => tapedOn(t, 1, pe) }) + glitchAt(t, gx, 1230, .82, { right: true, face: t < LB("g004") + .1 ? "grumpy" : "plain", roll: (gx - 820) / .82, scr: scrLRS() })
        + sfxWord(t, MK("peel") + .1, 520, 250, "SKRITCH!", { size: 84, d: .8, rot: -6 }) + say("g004", 1300, 300, t) + LOGO(t); } },
  /* 9 WIDE (the welcome opens on its wide): the trio at the Help Desk, the leaf back on the desk */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + welcomeCast(t) + LOGO(t) },
];
const WA2 = (id) => W1(id)[0].a;
function welcomeCast(t) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = "";
  const w0 = LA("h003") + .05; { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, nofx: true, poses: [[0, "sit"], ...detSwing(w0 + .5, "det_wave", 3, .42, "det_smile")], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(.5), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + 1.0)], look: -4 }); }
  return s; }
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable fix-card design, re-labelled for the question "What can tell two leaves apart?")
const FIXLAB3 = [["THEIR", "COLOUR"], ["THEIR", "SIZE"], ["THEIR", "PARTS"]];
function x3fixPic(t, n) {
  if (n === 1) return TF(-60, 40, 1.1, swatchFan(1.1)) + TF(80, 20, .34, `<g transform="rotate(-60)">${hibLeaf({ id: "fc1", noMark: true })}</g>`);
  if (n === 2) return TF(0, 70, 1.1, rulerV3(300)) + TF(-110, -10, .36, hibLeaf({ id: "fc2", noMark: true }));
  return TF(-120, 30, .55, hibLeaf({ id: "fc3", noMark: true, hi: { edge: 1, small: .6 } })) + `<g transform="translate(40 -10)"><circle r="78" fill="#E8F6FF" opacity=".45" stroke="${P.ink}" stroke-width="12"/><path d="M55 55 L120 120" stroke="${P.ink}" stroke-width="22" stroke-linecap="round"/></g>`; }
function x2fixCard(t, n, o = {}) { const col = ["#FF6A3D", "#3AA6E8", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(72, 72 * 420 / tw(s, 72, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -88) scale(.82)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + T(0, 156, l1, fit(l1), "#fff") + T(0, 226, l2, fit(l2), "#fff")
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(960, 70, txt, 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const SH_PICK = () => [
  /* P1 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "det_think"]], look: -3 }) + HUD(t) },
  /* P2 INSERT: the three cards pop as Heart names them */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (colour, size, parts)",
    render: (t) => bg("daystage") + stageQ(t, "What can tell two leaves apart?") + cards3(t, [480, 960, 1440], 600, .95, { tin: [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1] }) + HUD(t) },
  /* P3 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* L1 CARD: THE LOCK-IN (6.5 s): the ring with the mystery leaf, the clue words on the ring, the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* K1 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Pip 2, Basil 3 */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "picks", label: "WIDE: the picks (Momo 1, Pip 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 700, 560, t) + HUD(t) },
  /* K2 CLOSE-UP: Pip (careful) */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (size)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("pip", 760, 1340, 1220, t, { poses: [[0, "sit"]] }) + say("p102", 1300, 700, t) + HUD(t) },
  /* K3 CLOSE-UP: Basil (smug: "Obviously.") */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (parts)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("basil", 1100, 1739, 1552, t, { flip: true, poses: [[0, "sit"]], look: -2 }) + say("p103", 640, 720, t) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, peeking over his clipboard held BELOW his eyes)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0] - 20, RC[1] + 20, .62, `<g transform="rotate(-30) translate(-130 0)">${hibLeaf({ id: "lk" })}</g>`)}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, "What can tell two leaves apart?", 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }) + TF(250, 1076 - 440 * .22, .7, clipPip()); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer)
SCORE4.push([MK("coin") - .05, 1, 0, 0, 1]);
