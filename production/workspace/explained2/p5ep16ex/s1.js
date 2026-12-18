// s1.js: P5 EP16 Explained "Respiratory System: Nose, Windpipe, Lungs, Nitrogen | What Is Most of the Air You Breathe?" (3 Dec 2026): THE
// COLD OPEN (a hilltop lookout with a picnic table: Basil screws the lid onto an empty glass jar (TWIST!): "Fresh hilltop air, in a jar. Pure
// oxygen."; OXYGEN pops; WHAT IS MOST OF THE AIR YOU BREATHE? from the first frame; Pip and Momo have come in (a cut: no walk poses); Momo:
// mostly carbon dioxide (CARBON DIOXIDE pops); Pip: just one gas?; Heart arrives), THE PICK (Basil's jar on the picnic table: A MIXTURE OF
// GASES, MOST OF IT: ?; 1 NITROGEN, 2 OXYGEN, 3 CARBON DIOXIDE (NITROGEN pops on card 1)), THE LOCK-IN and THE PICKS (Basil 2, Momo 3, Pip 1).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// PROPS: Basil's clear jar is held in the paws of his SITTING (talking) painting (lib.js o.held, p5e16art.js heldJar516), so while he holds it
// he stays in that painting (noreact: no reaction pose swaps it away) and his mouth moves on his lines; the jar is never labelled before the
// payoff, and the air in it is never drawn.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP15 Explained's s1.js (its helpers, the lock-in card and the score bar); the hilltop, the jar, the cards are p5e16art.js.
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
    + stageCast(who, L ? 640 : 1300, 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
const grassStrip = (y, c = "#6CC24A") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#4FA23A" stroke-width="8"/>` + [...Array(48)].map((_, i) => `<path d="M${i * 41 + 8} ${y + 30 + 40 * hash(i, 4)} l7 -24 l7 24" fill="#4FA23A"/>`).join("");
// Basil holding the jar (his sitting, talking painting; noreact so no reaction pose swaps it away)
const basilJar = (x, y, h, t, o = {}) => stageCast("basil", x, y, h, t, { poses: [[0, "sit"]], noreact: true, held: heldJar516({ lid: o.lid, label: o.label, unflip: !!(o.cast && o.cast.flip) }), ...(o.cast || {}) });

/* ---------------------------------------------------------------- THE HILLTOP (BG.hill516; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const GY = 905;                                             // the buddies' feet on the hilltop lawn
const hillW = () => bg("hill516");
const jarOnTable = (t, x = HILL516.tx - 170, o = {}) => TF(x, HILL516.ty - 14, 1, jar516(t, 120, o));
// the hilltop wide: Basil by the picnic table holding his jar, Pip and Momo have come in at the left
function hillWide(t, o = {}) { let s = hillW();
  if (o.pip !== 0) s += stageCast("pip", o.px || 330, GY, 330, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 640, GY, 340, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  if (o.basil !== 0) s += basilJar(o.bx || 1240, GY + 30, 400, t, { cast: { flip: true, look: -3, ...(o.bo || {}) } });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the hilltop soft behind; Basil big, the clear jar in his paws, the lid twisting down (TWIST!); WHAT IS MOST
// OF / THE AIR YOU BREATHE?
const lidTwist = (t) => .55 + .45 * clamp((t - 1.0) / 1.0);   // the lid starts just above the jar (never up over his chin) and twists down
function openFirst(t) { return stageBG("hill516", [1240, 620], 1.8, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>` + grassStrip(1000, "#6FB84E")
    + basilJar(1180, 1070, 720, t, { lid: lidTwist, cast: { flip: true, look: -2 } }); }
const hookBig = (t) => slamV2("WHAT IS MOST OF", 112, 80, "#fff", clamp((t + .25) / .3), 840) + slamV2("THE AIR YOU BREATHE?", 222, 80, P.sun, clamp((t + .15) / .3), 840);
const hookWords = () => T(960, 70, "WHAT IS MOST OF THE AIR YOU BREATHE?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil big with the clear jar, the lid twisting down (TWIST!); the big words */
  { t0: 0, kind: "INS", subj: ["basil", "jar"], scene: "hook", label: "INSERT (the first frame): the hilltop lookout; Basil big, screwing the lid onto a clear glass jar (TWIST!): Fresh hilltop air, in a jar. Pure oxygen. (OXYGEN pops); WHAT IS MOST OF THE AIR YOU BREATHE?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, 1.05, 1520, 640, "TWIST!", { size: 60, d: 1.3, rot: 8 }) + say("o001", 480, 470, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil by the picnic table with his jar */
  { t0: kwCut("o001", "o002", "kwoxy"), kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop"], scene: "hook", label: "WIDE: the hilltop lookout: Pip and Momo have come in; Basil by the picnic table, his jar in his paws; Pip: Basil, what are you doing?",
    render: (t) => hillWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 520, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (sure: mostly carbon dioxide), the far hills soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: Ooh! I thought air was mostly carbon dioxide. (CARBON DIOXIDE pops)",
    render: (t) => stageBG("hill516", [500, 560], 2.2, [960, 560], { blur: 7 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>`
      + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "cheer"]] }) + say("o003", 1180, 260, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (unsure: is air just one gas?), a plain sky behind him (another ground) */
  { t0: kwCut("o003", "o004", "kwco2"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: Um... is air really just one gas? (the open sky behind him)",
    render: (t) => `<rect width="1920" height="1080" fill="url(#e516Sky)"/>` + softGround("rgba(0,0,0,0)", "#FFFFFF", 41) + grassStrip(1020, "#7DBE5A")
      + stageCast("pip", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 700, 240, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio by the picnic table, seen from the rail (another angle); Heart arrives (Pip and Momo wave, Basil hops) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop"], scene: "welcome", label: "WIDE: Heart arrives: the trio on the hilltop by the picnic table (seen from the rail)",
    render: (t) => { const w0 = LA("h005") + .05; return stageBG("hill516", [1000, 700], 1.3, [960, 560]) + stageCast("pip", 420, 1010, 400, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 })
      + stageCast("momo", 820, 1010, 410, t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 3, jump: [[MK("hinv"), 12]] }) + basilJar(1300, 1040, 440, t, { cast: { flip: true, look: -3, jump: [[w0 + .8, 14]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["NITROGEN", ""], ["OXYGEN", ""], ["CARBON", "DIOXIDE"]];
const CARDC = ["#2F6FD6", "#0A8F6A", "#7A5FB0"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic516(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 52), "#fff") + T(0, 212, l2, fit(l2, 52), "#fff") : T(0, 190, l1, fit(l1, 72), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Which gas makes up most of the air?";
// 7 INSERT: Basil's jar big on the picnic table (a sky ground, the far hills soft): BASIL'S JAR OF AIR, WHAT IS INSIDE?, MOST OF IT: ?
// v2: nothing is drawn in the jar (air is never drawn) and Heart no longer calls it a mixture (Momo finds that out at the grid)
function shotJar(t) { const q = t >= MK("lmost") - .2;
  return stageBG("hill516", [1240, 600], 2.4, [960, 520], { blur: 8 }) + tableTop(860, "#B07A42") + TF(1200, 870, 1 + .012 * Math.sin(t * 2.2), jar516(t, 330, { q: q ? 1 : 0 }))
    + chipA(t, MK("ljar") - .1, 520, 300, "BASIL'S JAR OF AIR", 44, "#fff", "#2F5F88") + leadA(t, MK("ljar") - .1, 760, 300, 1020, 420)
    + chipA(t, MK("ljar") + .9, 520, 520, "WHAT IS INSIDE?", 46, P.sun) + leadA(t, MK("ljar") + .9, 760, 520, 1020, 600)
    + chipA(t, MK("lmost") - .1, 520, 760, "MOST OF IT: ?", 52, "#fff", "#C2410C")
    + (t >= MK("lmost") - .2 ? stageQ(t, QTXT) : ""); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: Basil's jar on the picnic table */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["jar"], scene: "pick", label: "INSERT: Basil's clear jar on the picnic table (nothing drawn inside: air is never drawn): BASIL'S JAR OF AIR, WHAT IS INSIDE?, MOST OF IT: ? (Which gas makes up most of the air?)", render: (t) => shotJar(t) + HUD(t) },
  /* 8 INSERT: the three cards, each lighting as it is read (NITROGEN pops on card 1) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 NITROGEN, 2 OXYGEN, 3 CARBON DIOXIDE), each lighting as it is read; NITROGEN pops",
    render: (t) => plainBackdrop({ c0: "#EAF4FF", c1: "#B9D4F0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25) + 9 * Math.sin(t * 2.6 + n * 1.3), .9 * (1 + .012 * Math.sin(t * 3.1 + n)), x2fixCard(t, n, { glow: Math.max(.8 * pulse(t, ti, .02, .5), t > MK("c3") + .7 ? .35 + .35 * Math.sin(t * 5 - n * 2.1) : 0) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l103", "l104", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3); Basil says his",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 1250, 560, t, { maxW: 600 }) + HUD(t) },
  /* 12 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (carbon dioxide: it's everywhere!)",
    render: (t) => softGround("#6A3A8A", "#9A6AC0", 61) + TF(1560, 660, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1180, 300, t, { maxW: 640 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure, then sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (nitrogen? oxygen is only part of it)",
    render: (t) => softGround("#1E4A8A", "#3A6AB8", 71) + TF(330, 760, .55, x2fixCard(t, 1)) + stageCast("pip", 1290, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "thinking"]] }) + say("p103", 860, 280, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Momo big at the left, bouncing on the ticks); inside the ring: the clear jar with a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic516(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 830, .72, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1722, 790, "LOCK IT IN!", 46, P.sun, { ls: 3 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("momo", 250, 1076, 420, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
