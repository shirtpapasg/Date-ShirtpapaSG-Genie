// s1.js: P5 EP19 Explained "The Circulatory System: Heart, Blood Vessels, Blood | What Is Your Heart Pumping?" (3 Dec 2026): THE COLD OPEN
// (the school field before PE: Basil on the bench takes huge deep breaths (HUFF!), his water bottle and sandwich pushed away along the bench:
// "Deep breaths only. Blood carries only oxygen, so no water needed. Obviously."; WHAT IS YOUR HEART PUMPING? from the first frame; Pip and
// Momo have come in (a cut: no walk poses); Pip: what are you doing?; Momo: my blood carries air!; Pip: what about your lunch?; Heart arrives),
// THE PICK (a body outline, a drop of blood by the hand: CARRIES WHAT?; 1 OXYGEN, DIGESTED FOOD AND WATER, 2 AIR, 3 ONLY OXYGEN), THE LOCK-IN
// and THE PICKS (Momo 2, Basil 3, Pip 1). BLOOD pops in the cold open (Basil's "Blood"), HEART at "your heart" in Heart's question, DIGESTED
// FOOD in the pick.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP18 Explained's s1.js (its helpers, the lock-in card and the score bar); the field, the bench, the body and the drop are p5e19art.js.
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
/* ---- v2 SOCRATIC helpers ---- */
// the poses of a buddy who speaks the lines ids in a shot: a thinking / pointing pose first, the talking painting just before each line
// (lib.js lip-syncs it), a reaction pose after it: so every speaker stretches, leans and changes pose (never a still pose with a moving mouth)
const act = (ids, pre = "thinking", post = "sit", mid = "thinking") => { ids = [].concat(ids); const p = [[0, pre]]; ids.forEach((id, i) => { p.push([LA(id) - .15, "sit"]); p.push([LB(id) + .12, i === ids.length - 1 ? post : mid]); }); return p; };
// a label that can never leave the frame (a 40 px margin on every side)
const chipS = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = P.ink) => { const hw = (tw(txt, size, 700) + size * 1.5) / 2 + 6; return chipA(t, t0, Math.max(40 + hw, Math.min(1880 - hw, x)), Math.max(40 + size, Math.min(1040 - size, y)), txt, size, fill, ink); };
// a host: a small buddy at the side of an insert, who says the lines ids (Dr Binocs style)
const host = (who, x, y, h, t, ids, pre, post, o = {}) => stageCast(who, x, y, h, t, { poses: act(ids, pre, post), look: o.flip ? -3 : 3, ...o });
// a close-up of the speaker with a round picture of what they are looking at beside them. side "L": the buddy at the left, the picture at
// the right (under the shelf); "R": the buddy at the right, the picture at the left
function cuWith(t, who, ids, o) { const L = o.side !== "R", px = L ? 1440 : 500, py = L ? 770 : 480, r = o.r || (L ? 230 : 260);
  return softGround(o.g0, o.g1, o.seed || 7) + roundPanel(px, py, r, o.pic(t, px, py, r), o.pbg || "#FFF8EC", "cw" + (o.seed || 7))
    + (o.over ? o.over(t, px, py, r) : "")
    + stageCast(who, o.cx || (L ? 640 : 1300), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
const grassStrip = (y, c = "#6CC24A") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#4FA23A" stroke-width="8"/>` + [...Array(48)].map((_, i) => `<path d="M${i * 41 + 8} ${y + 30 + 40 * hash(i, 4)} l7 -24 l7 24" fill="#4FA23A"/>`).join("");



/* ---------------------------------------------------------------- THE SCHOOL FIELD (BG.field519) ---------------------------------------------------------------- */
const SY19 = FIELD519.sy + 12;                                // the buddies sit ON the bench seat
// the bench props: Basil's water bottle and sandwich pushed away along the bench (world x), or beside him (the payoff)
const benchProps = (t, bx, sx, k = 1, o = {}) => TF(bx, FIELD519.sy + 4, k, bottle519(t, 200, { level: o.level === undefined ? .85 : o.level })) + TF(sx, FIELD519.sy + 4, k * .8, sandwich519(t, 1, { bite: o.bite || 0 }));
const breathLines = (t, x, y, k = 1, a = 1) => { let s = ""; for (let i = 0; i < 4; i++) { const u = ((t * .9 + i / 4) % 1); s += `<path d="M${n2(x + (260 - 220 * u) * k)} ${n2(y + (i - 1.5) * 36 * k)} q${n2(-40 * k)} ${n2(-22 * k)} ${n2(-80 * k)} 0 t${n2(-80 * k)} 0" stroke="#fff" stroke-width="${n2(9 * k)}" fill="none" stroke-linecap="round" opacity="${n2(a * .85 * Math.sin(u * Math.PI))}"/>`; } return s; };
// the field wide: Basil on the bench (left), his bottle and sandwich far along it; Pip and Momo standing on the grass at the right
function fieldWide(t, o = {}) { let s = bg("field519") + benchProps(t, o.bx || 1180, o.sx || 1380);
  s += stageCast("basil", o.bax || 560, SY19, o.bah || 380, t, { poses: o.bp || [[0, "sit"]], look: 3, ...(o.bo || {}) });
  if (o.pip !== 0) s += stageCast("pip", o.px || 1480, 1040, 330, t, { poses: o.pp || [[0, "sit"]], flip: true, look: -3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1760, 1050, 350, t, { poses: o.mp || [[0, "sit"]], flip: true, look: -3, ...(o.mo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the field close: Basil big on the bench taking a huge deep breath (white breath lines rush in; HUFF!), his
// bottle and sandwich pushed far along the bench; WHAT IS YOUR / HEART PUMPING?
function openFirst(t) { const c = [800, 820], z = 1.5, sp = [820, 960], W = (x) => sp[0] + (x - c[0]) * z;
  return stageBG("field519", c, z, sp) + TF(W(1290), 960 + 6, z, bottle519(t, 200, { level: .85 })) + TF(W(1430), 960 + 6, z * .8, sandwich519(t, 1))
    + stageCast("basil", 560, 975, 640, t, { poses: [[0, "sit"]], look: 2, noreact: true }) + breathLines(t, 640, 430, 1.2, 1 - clamp((t - 2.6) / .5)); }
const hookBig = (t) => slamV2("WHAT IS YOUR", 112, 76, "#fff", clamp((t + .25) / .3), 1300) + slamV2("HEART PUMPING?", 216, 76, P.sun, clamp((t + .15) / .3), 1300);
const hookWords = () => T(900, 70, "WHAT IS YOUR HEART PUMPING?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil big on the bench, a huge deep breath (HUFF!), his bottle and sandwich pushed away; the big words */
  { t0: 0, kind: "INS", subj: ["basil", "bench"], scene: "hook", label: "INSERT (the first frame): the school field before PE; Basil big on the bench taking a huge deep breath (HUFF!), his water bottle and sandwich pushed away along the bench: Deep breaths only. Blood carries only oxygen, so no water needed. Obviously.; WHAT IS YOUR HEART PUMPING?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .3, 1080, 470, "HUFF!", { size: 70, d: 1.3, rot: 8 }) + say("o001", 1300, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil on the bench, still breathing deep */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "field"], scene: "hook", label: "WIDE: the field: Pip and Momo have come in; Basil on the bench, his bottle and sandwich pushed away; Pip: Basil, what are you doing?",
    render: (t) => fieldWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], mp: [[0, "surprised"]] }) + breathLines(t, 630, 560, .55, .8) + hookWords() + say("o002", 1300, 480, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (hopeful: my blood carries air!), the field soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: Ooh! I breathe in air, so my blood carries air! (hopeful)",
    render: (t) => stageBG("field519", [1600, 560], 2.2, [960, 560], { blur: 7 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>`
      + stageCast("momo", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "cheer"]] }) + say("o003", 700, 260, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (worried: your lunch?), the bottle and the sandwich in a round panel beside him (a teal ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "lunch"], scene: "hook", label: "CLOSE-UP: Pip: Um... what about your lunch? (worried; the water bottle and the sandwich in a round panel; a teal ground)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 41) + roundPanel(1420, 600, 290, `<rect x="1120" y="300" width="600" height="600" fill="#FFF4DC"/><rect x="1120" y="700" width="600" height="200" fill="#B9773E"/>` + TF(1330, 712, 1.3, bottle519(t, 200, {})) + TF(1530, 712, 1.1, sandwich519(t, 1)), "#FFF4DC", "bp519")
      + stageCast("pip", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1080, 150, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the bench by the field (another angle: lower, closer); Heart arrives (they wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "field"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the bench by the school field",
    render: (t) => { const w0 = LA("h005") + .05, c = [960, 820], z = 1.25, sp = [960, 930]; return stageBG("field519", c, z, sp) + TF(960 + (1500 - 960) * z, 930 + 6, z, bottle519(t, 200, {})) + TF(960 + (1640 - 960) * z, 930 + 6, z * .8, sandwich519(t, 1))
      + stageCast("momo", 380, 1060, 400, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3, jump: [[MK("hinv"), 12]] })
      + stageCast("basil", 860, 945, 430, t, { poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: 2 }) + stageCast("pip", 1330, 1060, 390, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0)], look: -3 }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["OXYGEN, DIGESTED", "FOOD AND WATER"], ["AIR"], ["ONLY OXYGEN"]];
const CARDC = ["#C2410C", "#2F6FD6", "#0A8F6A"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic519(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 900 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 1000 ? 905 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "What does blood carry to every part of your body?";
// 7 INSERT: the body outline on a pale rose ground, a drop of blood in a blood vessel by the hand (it glides along); CARRIES WHAT?
const BODYP = { x: 760, y: 1010, k: .9 };
function shotBodyQ(t) { const u = (t * .25) % 1, [dx, dy] = along515(VLOOP519.armR.out, .55 + .4 * u);
  return plainBackdrop({ c0: "#FFF4F4", c1: "#F6D6DA" }) + TF(BODYP.x, BODYP.y, BODYP.k, body519(t, { dim: .25, lit: { vessels: 1 }, flow: .8, drop: [dx, dy - 4], dropK: .26 }))
    + LAB(redTrace(`M${n2(BODYP.x + 226 * BODYP.k - 70)} ${n2(BODYP.y - 470 * BODYP.k)} m-50 0 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0`, clamp((t - MK("lpart") + .2) / .6), 8))
    + chipA(t, MK("lcarry") - .1, 1480, 520, "A DROP OF BLOOD", 46, "#fff", "#B5162E") + chipA(t, MK("lcarry") + .1, 1480, 650, "CARRIES WHAT?", 56, P.sun)
    + leadA(t, MK("lcarry") - .1, 1300, 540, BODYP.x + 226 * BODYP.k + 10, BODYP.y - 450 * BODYP.k); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the body outline, a drop of blood by the hand: CARRIES WHAT? (the question on screen) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["body-drop"], scene: "pick", label: "INSERT: a body outline, a red drop of blood in a blood vessel by the hand; A DROP OF BLOOD, CARRIES WHAT? (the question on screen)", render: (t) => shotBodyQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 8 INSERT: the three cards, each lighting as it is read (DIGESTED FOOD pops under them) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 OXYGEN, DIGESTED FOOD AND WATER, 2 AIR, 3 ONLY OXYGEN: a drop of blood and its riders), each lighting as it is read (DIGESTED FOOD pops)",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 520, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 520 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: kwCut("l103", "l105", "kwdf"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3); Momo says hers (air)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "cheer"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 1250, 560, t, { maxW: 560 }) + HUD(t) },
  /* 12 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (only oxygen: blood is for breathing. Obviously.)",
    render: (t) => softGround("#6A3A8A", "#9A6AC0", 61) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 780, 300, t, { maxW: 600 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure, then hopeful) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (oxygen, digested food and water: food too? Our toes need to eat.)",
    render: (t) => softGround("#0A6A4E", "#1E8A6A", 71) + TF(1560, 700, .55, x2fixCard(t, 1)) + stageCast("pip", 640, 1400, 1180, t, { look: 2, poses: [[0, "thinking"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "thinking"]] }) + say("p103", 1140, 300, t, { maxW: 620 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a drop of blood with a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic519(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
