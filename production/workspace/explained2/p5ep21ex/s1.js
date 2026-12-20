// s1.js: P5 EP21 Explained "Systems Working Together: Heart Rate, Breathing Rate | Why Does Your Heart Race at PE?" (3 Dec 2026): THE COLD OPEN
// (the foot of a steep park hill path by day: Momo on a bench, her paws on her wrist (a red pulse ring beats there, slowly), smiling up at the
// hill: "The hill path, please! Tired legs rest, so my heart slows right down. So relaxing!"; WHY DOES YOUR HEART RACE AT PE? from the first
// frame (THUMP... THUMP...); Pip and Basil have come in (a cut: no walk poses); Pip: Momo, what are you doing?; Basil: relaxing? up THAT
// hill?; Pip: same heart, same speed, surely?; Heart arrives), THE PICK (a pupil walks on flat ground, then up a steep hill; the pupil on the
// hill and a heartbeat icon: HEART RATE?; 1 THE SAME, 2 HIGHER, 3 LOWER), THE LOCK-IN and THE PICKS (Pip 1, Momo 3, Basil 2). HEART RATE pops in
// the pick (l103 "what happens to the heart rate?").
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Momo's pulse is held only in her sitting (talking) painting (p5e21art.js heldPulse521), so she keeps it while she speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP20 Explained's s1.js (its helpers, the lock-in card and the score bar); the hill, the pupil and the charts are p5e21art.js.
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
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // v2 (as EP20): a speech bubble keeps off the picture
/* ---- v2 SOCRATIC helpers (P5 EP20 v2's): act, chipS, host, cuWith; the round pictures in the close-ups ---- */
// the poses of a buddy who speaks the lines ids in a shot: a pre pose first, the talking painting just before each line (lib.js lip-syncs
// it), a reaction pose after it (never a still pose with a moving mouth)
const act = (ids, pre = "thinking", post = "sit", mid = "thinking") => { ids = [].concat(ids); const p = [[0, pre]]; ids.forEach((id, i) => { p.push([LA(id) - .15, "sit"]); p.push([LB(id) + .12, i === ids.length - 1 ? post : mid]); }); return p; };
// a label that can never leave the frame (a 40 px margin on every side)
const chipS = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = P.ink) => { const hw = (tw(txt, size, 700) + size * 1.5) / 2 + 6; return chipA(t, t0, Math.max(40 + hw, Math.min(1880 - hw, x)), Math.max(40 + size, Math.min(1040 - size, y)), txt, size, fill, ink); };
// a host: a buddy at the side of an insert, who says the lines ids
const host = (who, x, y, h, t, ids, pre, post, o = {}) => stageCast(who, x, y, h, t, { poses: act(ids, pre, post), look: o.flip ? -3 : 3, ...o });
// a close-up of the speaker with a round picture of what they are looking at beside them. side "L": the buddy at the left, the picture at
// the right; "R": the buddy at the right, the picture at the left
function cuWith(t, who, ids, o) { const L = o.side !== "R", px = L ? 1440 : 500, py = L ? 770 : 480, r = o.r || (L ? 230 : 260);
  return softGround(o.g0, o.g1, o.seed || 7) + roundPanel(px, py, r, o.pic(t, px, py, r), o.pbg || "#FFF8EC", "cw" + (o.seed || 7))
    + (o.over ? o.over(t, px, py, r) : "")
    + stageCast(who, o.cx || (L ? 640 : 1300), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
// a round picture: a full-frame drawing fn(t) (1920 x 1080 units), centred on (cx, cy), filling the circle (z > 1 closer)
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const fullPic = (fn, cx = 960, cy = 540, z = 1) => (t, px, py, r) => { const k = z * 2.3 * r / 1080; return TF(px - cx * k, py - cy * k, k, fn(t)); };
// a drawing in its own units (centred on its origin) scaled by k * r / 260, over a plain ground
const objPic = (fn, bgc, k = 1, dy = 0) => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + dy * r / 260, k * r / 260, fn(t));
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE HILL (BG.hill521) ---------------------------------------------------------------- */
// the hill through a camera: world point c at screen sp, zoom z
const hill = (c, z, sp, o = {}) => stageBG("hill521", c, z, sp, o);
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen, through the same (clamped) camera as stageBG
const SEAT = (b) => [BENCH521[b][0], BENCH521[b][1] - 8];     // where a buddy sits on a bench (world): just on the seat
const PULSE_SLOW = heldPulse521({ bpm: 62 }), PULSE_FAST = heldPulse521({ bpm: 140 });

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the foot of the hill close: Momo big on the bench at the left, her paws on her wrist (the slow pulse ring),
// smiling up at the steep hill path at the right; THUMP... THUMP... in the air; WHY DOES YOUR HEART / RACE AT PE?
const OPC = [600, 760], OPZ = 1.5, OPS = [760, 640];
function openFirst(t) { const [x, y] = W2S(OPC, OPZ, OPS, ...SEAT("foot"));
  return hill(OPC, OPZ, OPS) + stageCast("momo", x, y + 40, 640, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: PULSE_SLOW }); }
const hookBig = (t) => slamV2("WHY DOES YOUR HEART", 112, 74, "#fff", clamp((t + .25) / .3), 1210) + slamV2("RACE AT PE?", 216, 84, P.sun, clamp((t + .15) / .3), 1210);
const hookWords = () => T(960, 70, "WHY DOES YOUR HEART RACE AT PE?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the foot of the hill wide: Momo on the bench (her pulse), Pip and Basil standing on the grass in front of the slope
const WIDEC = [960, 600], WIDEZ = 1, WIDES = [960, 600];
function hillWide(t, o = {}) { const [mx, my] = W2S(WIDEC, WIDEZ, WIDES, ...SEAT("foot"));
  let s = hill(WIDEC, WIDEZ, WIDES);
  s += stageCast("momo", mx, my + 24, 330, t, { poses: o.mp || [[0, "sit"]], look: 3, noreact: true, held: PULSE_SLOW, ...(o.mo || {}) });
  s += stageCast("pip", o.px || 820, 1060, 360, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  s += stageCast("basil", o.bx || 1120, 1066, 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo big on the bench at the foot of the hill, her pulse beating slowly; the big words */
  { t0: 0, kind: "INS", subj: ["momo", "hill"], scene: "hook", label: "INSERT (the first frame): the foot of a steep park hill path by day: Momo on a bench, her paws on her wrist (a slow red pulse), smiling up at the hill: The hill path, please! Tired legs rest, so my heart slows right down. So relaxing!; WHY DOES YOUR HEART RACE AT PE?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .2, 1500, 400, "THUMP...", { size: 50, d: 1.3, rot: -8 }) + sfxWord(t, 2.6, 1420, 640, "THUMP...", { size: 42, d: 1.3, rot: 6 }) + say("o001", 1250, 470, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in (a cut: no walk or run poses); Momo still on the bench, her pulse */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "hill"], scene: "hook", label: "WIDE: the foot of the hill path: Pip and Basil have come in; Momo on the bench, paws on her wrist; Pip: Momo, what are you doing?",
    render: (t) => hillWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 900, 560, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (dry: up THAT hill?), the hill soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: Relaxing? Up THAT hill? (arms crossed before and after; the steep path soft behind)",
    render: (t) => hill([1100, 640], 1.8, [900, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>`
      + stageCast("basil", 645, 1430, 1170, t, { look: 2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 1260, 300, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (puzzled: same heart, same speed?), a heartbeat icon in a round panel beside him (a teal ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "heartbeat"], scene: "hook", label: "CLOSE-UP: Pip: Um... same heart, same speed, surely? (thinking; a heartbeat icon in a round panel; a teal ground)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 41) + roundPanel(1380, 640, 290, `<rect x="1090" y="350" width="580" height="580" fill="#FFF0F3"/>` + TF(1400, 660, .82, hbIcon521(t, { bpm: 75, w: 360 })), "#FFF0F3", "sp521")
      + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1080, 160, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the foot of the hill path (another angle: lower, the slope bigger); Heart arrives (Pip and Basil wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "hill"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the foot of the steep hill path (Pip and Basil wave; Momo on the bench)",
    render: (t) => { const w0 = LA("h005") + .05, c = [700, 800], z = 1.2, sp = [700, 780], [mx, my] = W2S(c, z, sp, ...SEAT("foot"));
      return hill(c, z, sp) + stageCast("momo", mx, my + 28, 390, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: PULSE_SLOW, jump: [[MK("hinv"), 10]] })
        + stageCast("pip", 980, 1070, 400, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: -3 })
        + stageCast("basil", 1330, 1075, 420, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["THE SAME"], ["HIGHER"], ["LOWER"]];
const CARDC = ["#5A5470", "#C2183A", "#2F6FD6"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic521(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k * (o.kf ? o.kf(n) : 1), x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "On the hill, what happens to the heart rate?";
// 7 INSERT: a pupil in PE attire walks along a flat path, then up a steep hill path (side on): FLAT GROUND, STEEP HILL
let SH_WALK = 0;
function shotWalk(t) { const u = clamp((t - SH_WALK - .2) / 5.4), [x, y] = walkAt521(u), climb = x > 760;
  return slope521(t, { sky: "#D6EEFF" }) + TF(x, y + 2, 1.35, pupil521(t, climb ? "climb" : "walk", { k: 1, speed: climb ? 5 : 6.5 }))
    + chipA(t, MK("lflat") - .1, 380, 980, "FLAT GROUND", 48, "#fff", "#2E7A28") + chipA(t, MK("lsteep") - .1, 1250, 330, "STEEP HILL", 52, P.sun); }
// 8 INSERT: the pupil climbing the hill (close, side on) and a heartbeat icon: HEART RATE? (the question on screen)
function shotHillQ(t) { const x = 1120, y = slopeY521(x), d = 46 * Math.max(0, t - gapCut("l102", "l103")), up = slopeY521(x) - slopeY521(x + d);   /* fix 12 Dec (audit): the hill scrolls past him as he climbs (no walking on the spot) */
  return `<rect width="1920" height="1080" fill="#EFE8FA"/><g transform="translate(${n2(-d)} ${n2(up)})">${slope521(t, { sky: "#EFE8FA" })}</g>` + TF(x, y + 2, 1.9, pupil521(t, "climb", { speed: 4 }))
    + TF(560, 420, 1, hbIcon521(t, { bpm: 90, w: 400 })) + chipA(t, LA("l103") + .3, 560, 580, "HEART RATE?", 56, P.sun); }
const SH_PICK = () => { SH_WALK = gapCut("l101", "l102"); return [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the pupil walks the flat path, then up the steep hill */
  { t0: SH_WALK, kind: "INS", subj: ["pupil-walk"], scene: "pick", label: "INSERT: a pupil in PE attire walks along a flat path, then up a steep hill path: FLAT GROUND, STEEP HILL", render: (t) => shotWalk(t) + HUD(t) },
  /* 8 INSERT: the pupil on the hill and a heartbeat icon: HEART RATE? (HEART RATE pops) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["hill-heart-q"], scene: "pick", label: "INSERT: the pupil climbing the hill, a heartbeat icon: HEART RATE? (HEART RATE pops)", render: (t) => shotHillQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: kwCut("l103", "l104", "kwhr"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE SAME, 2 HIGHER, 3 LOWER: a heart with an = sign, an up arrow, a down arrow), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3); Pip says his (the same)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "cheer"]], look: -3 }) + say("p101", 760, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (lower: the legs get tired and rest!)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 61) + TF(1560, 700, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (higher: uphill is harder work. Obviously.)",
    render: (t) => softGround("#8A1E36", "#B0404E", 71) + TF(360, 720, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
]; };
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a heart and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic521(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
