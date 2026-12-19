// s1.js: P5 EP13 Explained "Water for Life: Conserve Water, Water Pollution | Does a Running Tap Really Matter?" (3 Dec 2026): THE COLD OPEN
// (the school washroom: Basil on the counter at the middle basin brushing his teeth, the tap running full (GUSH!), foam on the brush: "Tap
// stays on! Turning it on and off wastes more water. Obviously."; DOES A RUNNING TAP REALLY MATTER? from the first frame; Pip and Momo have
// come in (a cut: no walk poses); Momo: only two minutes, a tiny bit more; Pip: it's all going down the drain (the plughole swirling); Heart
// arrives), THE PICK (two minutes of brushing: BASIL: TAP RUNNING | PIP: TAP OFF BETWEEN RINSES; the meter spinning, a jug with a "?": how much
// more water? 1 ABOUT FOUR TIMES AS MUCH, 2 ABOUT THE SAME, 3 JUST A TINY BIT MORE), THE LOCK-IN and THE PICKS (Momo 3, Basil 2, Pip 1).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// PROPS: Basil's toothbrush is drawn INTO his painting (p5e13art.js heldBrush513 through lib.js o.held), so his mouth still moves.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP12 Explained's s1.js; the washroom is BG.wash513 (live), the sinks, the jugs, the meter, the cards are p5e13art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
// a cut after a line with a key-word pop: late enough for the pop to hold 2.0 s and land on the shelf first, still before the next line
const kwCut = (a, b, mk) => Math.min(LA(b) - .04, Math.max(gapCut(a, b), MK(mk) - .05 + KWHOLD + .5 + .1));
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
// a full-width washroom counter (screen units): its stone top at y (k thick), the cupboard front under it
const counterFG = (y, k = 1) => `<rect x="-20" y="${n2(y - 20 * k)}" width="1960" height="${n2(60 * k)}" fill="#E9EEF2" stroke="#9AAAB8" stroke-width="6"/><rect x="-20" y="${n2(y + 40 * k)}" width="1960" height="${n2(Math.max(0, 1100 - y - 40 * k))}" fill="#CCD6E0" stroke="#9AAAB8" stroke-width="6"/>`
  + [...Array(9)].map((_, i) => `<rect x="${-80 + i * 260}" y="${n2(y + 64 * k)}" width="236" height="${n2(Math.max(0, 1060 - y - 64 * k))}" rx="10" fill="#D9E2EA" stroke="#A8B6C4" stroke-width="4"/>`).join("");

/* ---------------------------------------------------------------- THE SCHOOL WASHROOM (BG.wash513, live; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const washW = () => stageBG("wash513", [960, 540], 1, [960, 540]);
const washCU = (wx, wy = 420, z = 1.6, blur = 6) => stageBG("wash513", [wx, wy], z, [960, 540], { blur });
const CFEET = 606;   // the counter's stone top (the buddies stand on it)
// the middle basin's tap running (drawn over the set: the lever up, the stream into the basin, the swirl)
function midRun(t, run = 1) { if (run <= .02) return ""; const x = SINK513[1], [mx, my] = TAPMOUTH513(x, CTOP513 - 22, 1);
  return tapBody513(x, CTOP513 - 22, 1, 1) + tapRun513(t, mx, my + 4, CTOP513 - 6, 22, run) + `<g opacity="${n2(.8 * run)}">` + [0, 1].map((i) => `<ellipse cx="${x}" cy="${CTOP513 - 4}" rx="${n2(50 + i * 40 + 5 * Math.sin(t * 6 + i))}" ry="${9 + i * 4}" fill="none" stroke="#8FCBEE" stroke-width="4" stroke-dasharray="16 12" stroke-dashoffset="${n2(-t * 110 * (i + 1))}"/>`).join("") + `</g>`; }
// the washroom wide: Basil on the counter right of the middle basin (brushing while he sits: the brush is in his painting), Pip on the counter
// left of it, Momo on the floor at the right
function washWide(t, o = {}) { let s = washW() + midRun(t, o.run === undefined ? 1 : o.run);
  if (o.pip !== 0) s += stageCast("pip", o.px || 660, CFEET, 290, t, { poses: o.pp || [[0, "surprised"]], look: 3, ...(o.po || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1260, CFEET, 320, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, held: o.brush === false ? null : heldBrush513({ scrub: o.scrub, foam: o.foam }), ...(o.bo || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1700, 1046, 360, t, { flip: true, poses: o.mp || [[0, "thinking"]], look: -3, ...(o.mo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the washroom soft behind; the middle basin big on the counter, the tap running full (GUSH!); Basil big on the
// counter at the right, brushing (foam on the brush); DOES A RUNNING TAP / REALLY MATTER?
const OS13 = [700, 850, 1.55];
function openFirst(t) { const [x, y, k] = OS13;
  return washCU(960, 360, 1.5, 5) + counterFG(y - 20 * k + 20 * k, k) + TF(x, y, k, sink513(t, { run: 1, swirl: 1, foam: .6 }))
    + stageCast("basil", 1500, y - 18 * k, 500, t, { flip: true, look: -2, poses: [[0, "sit"]], held: heldBrush513({ scrub: true }) }); }
const hookBig = (t) => slamV2("DOES A RUNNING TAP", 136, 80, "#fff", clamp((t + .25) / .3), 760) + slamV2("REALLY MATTER?", 252, 90, P.sun, clamp((t + .15) / .3), 760);   /* lowered to clear the channel badge */
const hookWords = () => T(800, 1030, "DOES A RUNNING TAP REALLY MATTER?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): the basin big, the tap running full (GUSH!); Basil brushing; the big words */
  { t0: 0, kind: "INS", subj: ["basil", "running-tap"], scene: "hook", label: "INSERT (the first frame): the school washroom; a basin big on the counter, the tap running full (GUSH!); Basil on the counter brushing his teeth (foam); DOES A RUNNING TAP REALLY MATTER?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .35, 330, 520, "GUSH!", { size: 64, d: 1.4, rot: -8 }) + say("o001", 1250, 400, t, { maxW: 620 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil brushing at the middle basin, the tap running */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "washroom"], scene: "hook", label: "WIDE: the school washroom: Pip on the counter and Momo on the floor have come in; Basil brushing at the middle basin, the tap running",
    render: (t) => washWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "surprised"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 700, 300, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (only two minutes), the running tap beside her, the meter turning */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo", "running-tap"], scene: "hook", label: "CLOSE-UP: Momo: It's only two minutes. A tiny bit more water, at most. (a running tap beside her: ONLY 2 MINUTES?)",
    render: (t) => softGround("#1E6A7A", "#3A8A98", 21) + counterFG(900, 1.1) + TF(1380, 900, 1.1, sink513(t, { run: 1 }))
      + stageCast("momo", 560, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] })
      + chipA(t, MK("omins") - .2, 1380, 560, "ONLY 2 MINUTES?", 48, "#fff", "#2F6FA8") + say("o003", 1000, 260, t, { maxW: 520 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip worried, the plughole close beside him, the water swirling away */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "plughole"], scene: "hook", label: "CLOSE-UP: Pip: Um... it's all going down the drain. (the basin close: the water swirling down the plughole: DOWN THE DRAIN)",
    render: (t) => softGround("#5A3E8A", "#7E62B0", 11) + TF(1330, 820, 2.1, `<ellipse cx="0" cy="0" rx="210" ry="96" fill="#FFFFFF" stroke="#9AAAB8" stroke-width="5"/><ellipse cx="0" cy="8" rx="180" ry="76" fill="#DCE6EE"/>`
      + [0, 1, 2].map((i) => `<ellipse cx="0" cy="10" rx="${n2(36 + i * 44 + 6 * Math.sin(t * 6 + i))}" ry="${n2(14 + i * 18)}" fill="none" stroke="#6FB6E2" stroke-width="5" stroke-dasharray="${20 + i * 8} 14" stroke-dashoffset="${n2(-t * 140 * (i + 1))}"/>`).join("") + `<ellipse cx="0" cy="10" rx="22" ry="10" fill="#5E6A78"/>`)
      + tapRun513(t, 1330, -20, 830, 70, 1)
      + stageCast("pip", 520, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "oops"]] })
      + chipA(t, MK("odrain") - .1, 1330, 1010, "DOWN THE DRAIN", 46, "#fff", "#5A3E8A") + say("o004", 1000, 300, t, { maxW: 520 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio in the washroom; Heart arrives (they wave: no brush while Basil waves) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "washroom"], scene: "welcome", label: "WIDE: Heart arrives: the trio in the school washroom, the tap still running",
    render: (t) => { const w0 = LA("h005") + .05; return washWide(t, { pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], mo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["ABOUT FOUR", "TIMES AS MUCH"], ["ABOUT", "THE SAME"], ["JUST A TINY", "BIT MORE"]];
function x2fixCard(t, n, o = {}) { const col = ["#C2410C", "#1F7A3A", "#2F6FA8"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic513(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 52), "#fff") + T(0, 212, l2, fit(l2, 52), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "The running tap: how much more water?";
// 7 INSERT: two basins (a pale sky ground): BASIL: TAP RUNNING (the stream, his toothbrush by it) | PIP: TAP OFF BETWEEN RINSES (a cup by it)
function shotTwoSinks(t) { const r = MK("lrun") - .2, f = MK("loff") - .2;
  return softGround("#DCEEFB", "#FFFFFF", 31) + counterFG(860, 1.2) + TF(500, 860, 1.2, sink513(t, { run: t > r ? 1 : 0, brush: 1 })) + TF(1420, 860, 1.2, sink513(t, { run: 0, cup: 1, brush: 1 }))
    + `<path d="M960 220 V1080" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 16" opacity=".8"/>`
    + chipA(t, MK("lmins") - .2, 960, 160, "2 MINUTES OF BRUSHING", 48, P.sun)
    + chipA(t, r, 500, 420, "BASIL: TAP RUNNING", 44, "#fff", "#2F78B8") + chipA(t, f, 1420, 420, "PIP: TAP OFF", 44, "#fff", "#5E6A78") + chipA(t, f + .4, 1420, 510, "BETWEEN RINSES", 36, "#fff", "#5E6A78"); }
// 8 INSERT: the running tap close (a warm ground): the water meter's needle spinning, the litres rolling; a measuring jug with a "?"
function shotMeter(t) { const a = SCN.pick.t0;
  return softGround("#FFE2A8", "#FFF4D6", 41) + counterFG(900, 1.3) + TF(560, 900, 1.3, sink513(t, { run: 1, swirl: 1 }))
    + TF(1080, 560, 1, meter513(t, { r: 150, spin: 1.3, L: Math.max(0, (t - LA("l103") + .3) * .9) })) + TF(1600, 1010, .9, jug513(t, { L: 0, q: 1 }))
    + chipA(t, LA("l103") + .2, 1080, 800, "THE WATER METER", 40, "#fff", "#2F5F88") + stageQ(t, "How much more water?"); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: two minutes of brushing: BASIL: TAP RUNNING | PIP: TAP OFF BETWEEN RINSES */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["two-sinks"], scene: "pick", label: "INSERT: 2 MINUTES OF BRUSHING: two basins: BASIL: TAP RUNNING (the stream) | PIP: TAP OFF BETWEEN RINSES (a cup)", render: (t) => shotTwoSinks(t) + HUD(t) },
  /* 8 INSERT: the running tap, the water meter spinning, a jug with a "?" */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["meter"], scene: "pick", label: "INSERT: the running tap; THE WATER METER's needle spinning, the litres rolling; a measuring jug with a ?", render: (t) => shotMeter(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 ABOUT FOUR TIMES AS MUCH, 2 ABOUT THE SAME, 3 JUST A TINY BIT MORE), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep ocean-blue ground) */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#2B7FA6", c1: "#0C2F45" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3); Momo says hers",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "pointing"]], look: -3 }) + say("p101", 1160, 575, t, { maxW: 600 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (about the same: turning it on and off wastes more. Obviously.)",
    render: (t) => softGround("#5A4A9A", "#8A7AC8", 71) + TF(330, 760, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 860, 280, t, { maxW: 640 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (about four times: the water runs the whole time)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 61) + TF(1560, 660, .55, x2fixCard(t, 1)) + stageCast("pip", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "thinking"]] }) + say("p103", 1180, 300, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a running tap, a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic513(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 420, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 1). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
