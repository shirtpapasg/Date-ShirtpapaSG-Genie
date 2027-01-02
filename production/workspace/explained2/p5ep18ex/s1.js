// s1.js: P5 EP18 Explained "Plants, Fish and Humans: Tiny Openings, Gills, Lungs | How Does a Fish Breathe Underwater?" (3 Dec 2026): THE COLD
// OPEN (a kitchen at home: Momo tips another small bag of goldfish into her crowded goldfish bowl, no bubbler (SPLOOSH!): "More friends for
// Goldie! Water is water, so there's plenty for everyone."; HOW DOES A FISH BREATHE UNDERWATER? from the first frame; Basil and Pip have come
// in (a cut: no walk poses); Basil: what are you doing?; Pip: more fish, more bubbles?; Basil: that bowl is getting crowded; Heart arrives),
// THE PICK (one tank: 2, then 4, then 8 goldfish, NO BUBBLER; OXYGEN IN THE WATER?; 1 INCREASES, 2 STAYS THE SAME, 3 DECREASES), THE LOCK-IN
// and THE PICKS (Pip 1, Momo 2, Basil 3). No key word in the cold open or the pick.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// PROPS: Momo's bag of goldfish is held on the crossed paws of her SITTING (talking) painting (lib.js o.held, p5e18art.js heldBag518), so while
// she holds it she stays in that painting (noreact) and her mouth moves on her line. In the first frame the bag tips over the bowl, a goldfish
// drops in (SPLOOSH!), then she speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP17 Explained's s1.js (its helpers, the lock-in card and the score bar); the kitchen, the bowl, the tank, the cards are p5e18art.js.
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
    + stageCast(who, L ? 640 : 1300, 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
const grassStrip = (y, c = "#6CC24A") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#4FA23A" stroke-width="8"/>` + [...Array(48)].map((_, i) => `<path d="M${i * 41 + 8} ${y + 30 + 40 * hash(i, 4)} l7 -24 l7 24" fill="#4FA23A"/>`).join("");


/* ---------------------------------------------------------------- THE KITCHEN (BG.kitchen518: P4 EP21's kitchen, the counter top kept clear) ---------------------------------------------------------------- */
const GY = 1000;                                            // the buddies' feet on the counter top
// Momo with her bag of goldfish (her sitting, talking painting; noreact so no reaction pose swaps it away)
const momoBag = (x, y, h, t, o = {}) => stageCast("momo", x, y, h, t, { poses: [[0, "sit"]], noreact: true, held: heldBag518({ tip: o.tip, fish: o.fish }), ...(o.cast || {}) });
// a goldfish dropping from the bag's neck into the bowl (from (x0, y0) to (x1, y1) over d s from t0)
const dropFish = (t, t0, x0, y0, x1, y1, k, d = .55) => { const u = clamp((t - t0) / d); if (t < t0 || u >= 1) return ""; return TF(lerp(x0, x1, u), lerp(y0, y1, u) - 60 * Math.sin(Math.PI * u), k, `<g transform="rotate(${n2(40 + 70 * u)})">${goldfish518(t, {})}</g>`); };
// the kitchen wide: Momo at the left with her bag over the crowded bowl; Basil and Pip have come in at the right
function kitchenWide(t, o = {}) { let s = bg("kitchen518") + TF(o.bowlX || 760, GY + 10, o.bowlK || 1, bowl518(t, 100, { n: o.n === undefined ? 9 : o.n }));
  if (o.momo !== 0) s += momoBag(o.mx || 520, GY + 10, o.mh || 400, t, { tip: o.tip === undefined ? 1 : o.tip, cast: { look: 3, ...(o.mo || {}) } });
  if (o.pip !== 0) s += stageCast("pip", o.px || 1300, GY, 330, t, { poses: o.pp || [[0, "sit"]], flip: true, look: -3, ...(o.po || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1620, GY + 10, 380, t, { poses: o.bp || [[0, "sit"]], flip: true, look: -3, ...(o.bo || {}) });
  return s; }
const roundPanel18 = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the kitchen; Momo big, the bag of goldfish on her paws tipping over the crowded bowl (a goldfish drops in:
// SPLOOSH!); HOW DOES A FISH / BREATHE UNDERWATER?
const tip0 = (t) => .45 + .55 * eo(clamp((t - .02) / .6));   // half tipped at frame 0, then it pours before she speaks
function openFirst(t) { return stageBG("kitchen518", [760, 700], 1.25, [960, 560]) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".08"/>`
    + TF(1068, 1080, 1, bowl518(t, 190, { n: 9 })) + momoBag(600, 1080, 780, t, { tip: tip0, cast: { look: 2 } }) + dropFish(t, .35, 1010, 640, 1080, 900, .2); }
const hookBig = (t) => slamV2("HOW DOES A FISH", 112, 76, "#fff", clamp((t + .25) / .3), 1220) + slamV2("BREATHE UNDERWATER?", 216, 76, P.sun, clamp((t + .15) / .3), 1220);
const hookWords = () => T(960, 70, "HOW DOES A FISH BREATHE UNDERWATER?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo big, the bag of goldfish tipping over the crowded bowl (SPLOOSH!); the big words */
  { t0: 0, kind: "INS", subj: ["momo", "bowl"], scene: "hook", label: "INSERT (the first frame): a kitchen at home; Momo big, a small bag of goldfish tipping over her crowded goldfish bowl (no bubbler), a goldfish dropping in (SPLOOSH!): More friends for Goldie! Water is water, so there's plenty for everyone.; HOW DOES A FISH BREATHE UNDERWATER?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .75, 1500, 560, "SPLOOSH!", { size: 66, d: 1.2, rot: 8 }) + say("o001", 1420, 380, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Basil and Pip have come in (a cut: no walk or run poses); Momo with her bag by the crowded bowl */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "kitchen"], scene: "hook", label: "WIDE: the kitchen: Basil and Pip have come in; Momo with her bag of goldfish by the crowded bowl; Basil: Momo, what are you doing?",
    render: (t) => kitchenWide(t, { pp: [[0, "surprised"]], bp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]] }) + hookWords() + say("o002", 1200, 420, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (thinking: more fish, more bubbles?), the kitchen soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: Um... more fish, more bubbles. That helps, right? (thinking)",
    render: (t) => stageBG("kitchen518", [1400, 600], 2.2, [960, 560], { blur: 7 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".12"/>`
      + stageCast("pip", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 700, 260, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil (one eyebrow up: that bowl is getting crowded), the crowded bowl in a round panel beside him (a teal ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil", "bowl"], scene: "hook", label: "CLOSE-UP: Basil: Hmm. That bowl is getting crowded. (the crowded bowl in a round panel; a teal ground)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 41) + roundPanel18(1420, 600, 300, `<rect x="1120" y="300" width="600" height="600" fill="#E6F4FB"/>` + TF(1420, 860, 1.15, bowl518(t, 200, { n: 9 })), "#E6F4FB", "bp518")
      + stageCast("basil", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1080, 150, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the kitchen counter by the goldfish bowl (another angle); Heart arrives (Pip and Basil wave, Momo hops) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "kitchen"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the kitchen counter by the goldfish bowl",
    render: (t) => { const w0 = LA("h005") + .05; return stageBG("kitchen518", [1000, 760], 1.3, [960, 600]) + TF(960, 1040, 1, bowl518(t, 150, { n: 9 }))
      + stageCast("momo", 560, 1030, 410, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3, jump: [[MK("hinv"), 12]] })
      + stageCast("pip", 1340, 1020, 390, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0)], look: -3 }) + stageCast("basil", 1660, 1030, 420, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(w0 + .8)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["INCREASES"], ["STAYS THE", "SAME"], ["DECREASES"]];
const CARDC = ["#2F6FD6", "#0A8F6A", "#7A5FB0"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic518(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 56), "#fff") + T(0, 212, l2, fit(l2, 56), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "What happens to the oxygen in the water?";
// 7 INSERT: one tank on a pale ground: 2 goldfish, then 4 (on "more"), then 8 (on "same"); NO BUBBLER
function shotTankN(t) { const n = t < MK("lmore") - .1 ? 2 : t < MK("lsame") - .1 ? 4 : 8, pop = Math.max(pulse(t, MK("lmore") - .1, .02, .3), pulse(t, MK("lsame") - .1, .02, .3));
  return plainBackdrop({ c0: "#F4FAFF", c1: "#CFE3F4" }) + TF(820, 960 + 6 * pop, 1, tank518(t, 1000, 600, { n, fk: .3 })) + chipA(t, SCN.pick.t0 + .3, 820, 250, n + " GOLDFISH", 52, "#fff", "#E8650F")
    + chipA(t, MK("lnobub") - .1, 1560, 820, "NO BUBBLER", 46, "#fff", "#B5162E"); }
// 8 INSERT: the tank of 8 goldfish close (a deep navy ground): OXYGEN IN THE WATER?
function shotTankQ(t) { return softGround("#1E2A5A", "#2E3E7E", 81) + TF(760, 1000, 1.2, tank518(t, 1000, 600, { n: 8, fk: .32 }))
    + chipA(t, MK("loxy") - .1, 1560, 520, "OXYGEN IN", 54, P.sun) + chipA(t, MK("loxy") + .05, 1560, 640, "THE WATER?", 54, P.sun) + chipA(t, 0, 1560, 860, "NO BUBBLER", 40, "#fff", "#B5162E"); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: one tank: 2 goldfish, then 4, then 8; NO BUBBLER */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["tank-2-4-8"], scene: "pick", label: "INSERT: one tank of water: 2 goldfish, then 4, then 8 (more and more fish in the same water); a plain chip NO BUBBLER", render: (t) => shotTankN(t) + HUD(t) },
  /* 8 INSERT: the tank of 8 close: OXYGEN IN THE WATER? */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["tank-q"], scene: "pick", label: "INSERT: the tank of 8 goldfish close (a navy ground): OXYGEN IN THE WATER? (the question on screen)", render: (t) => shotTankQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 INCREASES, 2 STAYS THE SAME, 3 DECREASES: a tank of goldfish and an arrow for the oxygen), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3); Pip says his",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 820, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (stays the same: water is water, the fish just swim in it!)",
    render: (t) => softGround("#0A6A4E", "#1E8A6A", 71) + TF(1560, 700, .55, x2fixCard(t, 2)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (decreases: every fish takes some. Obviously.)",
    render: (t) => softGround("#6A3A8A", "#9A6AC0", 61) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the crowded bowl with a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic518(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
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
