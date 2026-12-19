// s1.js: P5 EP12 Explained "The Water Cycle: Evaporation, Condensation, Clouds, Rain | Where Was This Raindrop Before?" (3 Dec 2026): THE COLD
// OPEN (the school courtyard in the sun: the science-fair clean-water catcher on a table (a big glass bowl of muddy water, a small cup in the
// middle, cling wrap on top, a pebble on the dip, droplets under the wrap, one circled); Pip flicks Basil's ice cubes off the wrap into a tub
// (FLICK!): "Ice off! Ice makes everything colder, so less water evaporates. Less for us!"; WHERE WAS THIS RAINDROP BEFORE? from the first frame;
// Momo and Basil have come in (a cut: no walk poses); Basil: those were my ice cubes; Momo: the ice doesn't even touch the muddy water; Heart
// arrives), THE PICK (the catcher on a table: the bowl, the cup, the wrap; in the sun, drips into the cup; ice cubes on top: what happens to the
// water collected? 1 LESS, 2 MORE, 3 THE SAME), THE LOCK-IN and THE PICKS (Pip 1, Momo 3, Basil 2).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP11 Explained's s1.js; the courtyard is BG.gardenv2 (baked), the catcher, the tub, the cards are p5e12art.js.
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
const qBadge = (t, x, y, k = 1) => TF(x, y, k, `<g transform="rotate(${n2(4 * Math.sin(t * 1.7))})"><g filter="url(#dropS)"><circle r="56" fill="#FFD34D" stroke="${INK512}" stroke-width="7"/></g>` + T(0, 30, "?", 86, INK512) + `</g>`);
// the catcher's screen point of a catcher-unit point (catcher drawn at (cx, cy) scale k)
const cPt12 = (cx, cy, k, x, y) => [cx + x * k, cy + y * k];
// a science-fair table (screen units): its top at y, from x0 to x1, legs down to the paving
const table12 = (x0, x1, y, legs = 200) => `<ellipse cx="${n2((x0 + x1) / 2)}" cy="${y + legs + 6}" rx="${n2((x1 - x0) / 2 + 20)}" ry="18" fill="${INK512}" opacity=".16"/>`
  + `<path d="M${x0 + 40} ${y} V${y + legs} M${x1 - 40} ${y} V${y + legs}" stroke="#7E4F27" stroke-width="22" stroke-linecap="round"/>`
  + `<rect x="${x0}" y="${y - 8}" width="${x1 - x0}" height="34" rx="10" fill="#C8955E" stroke="#7E4F27" stroke-width="6"/><path d="M${x0 + 16} ${y + 2} H${x1 - 16}" stroke="#E2B784" stroke-width="5" stroke-linecap="round"/>`;

/* ---------------------------------------------------------------- THE SCHOOL COURTYARD (BG.gardenv2; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const yardW = () => stageBG("gardenv2", [960, 540], 1, [960, 540]);
const yardCU = (wx, wy = 820, z = 2.0, blur = 6) => stageBG("gardenv2", [wx, wy], z, [960, 560], { blur });
// the courtyard set: the table with the catcher on it at the left of middle, the tub of ice beside it (o.ice: cubes on the wrap; o.tub: in the tub)
const CW12 = [700, 806, .72];   // the catcher in the wide: x, y (the bowl's foot on the table top), scale
function yardSet(t, o = {}) { return table12(260, 1160, 812) + TF(CW12[0], CW12[1], CW12[2], catcher512(t, { drops: .7, cup: .25, drip: .5, ice: o.ice || [], thick: o.thick || 0 }))
  + TF(1040, 806, .5, tub512(t, { n: o.tub === undefined ? 4 : o.tub })); }
function yardWide(t, o = {}) { let s = yardW() + yardSet(t, o);
  if (o.pip !== 0) s += stageCast("pip", o.px || 1220, 1050, 330, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1450, 1056, 340, t, { flip: true, poses: o.mp || [[0, "surprised"]], look: -3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1690, 1060, 370, t, { flip: true, poses: o.bp || [[0, "thinking"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the courtyard soft behind; the catcher big on its table, two ice cubes on the wrap; Pip big at the right flicks
// them off (FLICK!) into the tub; WHERE WAS THIS / RAINDROP BEFORE?; one droplet under the wrap circled
const OC12 = [640, 990, 1.22], TUB12 = [1170, 990, .72];
const ICE12 = [-200, 170];
function openFirst(t) { const f0 = MK("oice") + .12, [cx, cy, k] = OC12;
  let s = yardCU(800, 880, 1.6, 4) + table12(-40, 1400, 990, 160);
  const flown = ICE12.map((x, i) => clamp((t - f0 - i * .28) / .55));
  s += TF(cx, cy, k, catcher512(t, { drops: .8, cup: .25, drip: .5, circle: clamp((t - 3.2) / .4), ice: ICE12.map((x, i) => [x, 1, flown[i] > 0 ? 0 : 1]) }));
  // the flicked cubes arc from the wrap into the tub
  ICE12.forEach((x, i) => { const u = flown[i]; if (u <= 0 || u >= 1) return; const [x0, y0] = cPt12(cx, cy, k, x, WY512(x) - 32), x1 = TUB12[0] - 40 + 60 * i, y1 = TUB12[1] - 120 * TUB12[2];
    s += TF(lerp(x0, x1, u), lerp(y0, y1, u) - 260 * 4 * u * (1 - u), k, `<g transform="rotate(${n2(u * 400 + i * 40)})">${iceCube20(t, 62)}</g>`); });
  s += TF(...TUB12.slice(0, 2), TUB12[2], tub512(t, { n: 2 + flown.filter((u) => u >= 1).length }));
  return s + stageCast("pip", 1560, 1110, 640, t, { flip: true, look: -2, poses: [[0, "pointing"], [f0 + .6, "cheer"], [f0 + 1.8, "sit"]] }); }
const hookBig = (t) => slamV2("WHERE WAS THIS", 110, 80, "#fff", clamp((t + .25) / .3), 960) + slamV2("RAINDROP BEFORE?", 226, 90, P.sun, clamp((t + .15) / .3), 960);
const hookWords = () => T(960, 140, "WHERE WAS THIS RAINDROP BEFORE?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): the catcher big on its table; Pip flicks the ice cubes off into the tub (FLICK!); the big words */
  { t0: 0, kind: "INS", subj: ["pip", "catcher"], scene: "hook", label: "INSERT (the first frame): the school courtyard; the clean-water catcher on a table (muddy water, a small cup, cling wrap, one droplet circled); Pip flicks the ice cubes off the wrap into a tub (FLICK!); WHERE WAS THIS RAINDROP BEFORE?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, MK("oice") + .15, 1000, 520, "FLICK!", { size: 64, d: 1.2, rot: -8 }) + say("o001", 1250, 400, t, { maxW: 620 }) + LOGO(t) },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip by the catcher */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "catcher"], scene: "hook", label: "WIDE: Momo and Basil have come in, standing in the courtyard; Pip by the clean-water catcher on its table, the tub of ice beside it",
    render: (t) => yardWide(t, { mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "surprised"]], bp: [[0, "surprised"]], pp: [[0, "cheer"], [LA("o002") + .3, "oops"]] }) + hookWords() + say("o002", 1300, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (those were my ice cubes), the tub of ice by him */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil", "tub"], scene: "hook", label: "CLOSE-UP: Basil: Hey. Those were my ice cubes. (the tub of ice cubes beside him)",
    render: (t) => softGround("#5A3E8A", "#7E62B0", 11) + TF(560, 1010, 1.5, tub512(t, { n: 4 })) + chipA(t, MK("ocubes") - .1, 560, 600, "MY ICE CUBES", 48, "#fff", "#2F6FA8")
      + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 900, 250, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo peering at the catcher: the cling wrap on top, the muddy water at the bottom */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "catcher"], scene: "hook", label: "CLOSE-UP: Momo: Hmm. The ice doesn't even touch the muddy water. (peering at the catcher: the wrap on top, the muddy water at the bottom)",
    render: (t) => softGround("#1E6A7A", "#3A8A98", 21) + table12(900, 1980, 940, 160) + TF(1420, 930, 1.25, catcher512(t, { drops: .8, cup: .25, drip: .5 }))
      + stageCast("momo", 560, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] })
      + chipA(t, MK("otouch") - .4, 1420, 560, "THE CLING WRAP", 44, "#fff", "#2F6FA8") + chipA(t, MK("otouch") + .1, 1420, 1010, "THE MUDDY WATER", 44, "#fff", "#8A5A2A") + say("o004", 1000, 300, t, { maxW: 520 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio in the courtyard by the catcher; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "catcher"], scene: "welcome", label: "WIDE: Heart arrives: the trio in the school courtyard by the clean-water catcher",
    render: (t) => { const w0 = LA("h005") + .05; return yardWide(t, { px: 1230, mx: 1460, bx: 1690, pp: [[0, "sit"], ...waveOnce(w0)], mp: [[0, "sit"], ...waveOnce(w0 + .4)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], mo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["LESS"], ["MORE"], ["THE SAME"]];
function x2fixCard(t, n, o = {}) { const col = ["#C2410C", "#1F7A3A", "#2F6FA8"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic512(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 52), "#fff") + T(0, 212, l2, fit(l2, 52), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Ice on top: the water collected?";
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
// 7 INSERT: the catcher big on a bench (a pale sky ground): A BIG BOWL OF MUDDY WATER, A SMALL CUP, CLING WRAP (leaders to each)
const PC12 = [960, 1010, 1.45];
function shotParts(t) { const [cx, cy, k] = PC12, P_ = (x, y) => cPt12(cx, cy, k, x, y);
  return softGround("#DCEEFB", "#FFFFFF", 31) + tableTop(1000) + TF(cx, cy, k, catcher512(t, { drops: 0, cup: 0 }))
    + leadA(t, MK("lbowl") - .1, 380, 880, ...P_(-250, -60)) + chipA(t, MK("lbowl") - .1, 330, 930, "A BIG BOWL OF MUDDY WATER", 40, "#fff", "#8A5A2A")
    + leadA(t, MK("lcup") - .1, 1440, 880, ...P_(50, -90)) + chipA(t, MK("lcup") - .1, 1500, 930, "A SMALL CUP", 44, "#fff", "#2F6FA8")
    + leadA(t, MK("lwrap") - .1, 960, 420, ...P_(-120, WY512(-120) + 2)) + chipA(t, MK("lwrap") - .1, 960, 380, "CLING WRAP ON TOP", 46, P.sun); }
// 8 INSERT: in the sun (a warm yellow ground): the Sun at the left, wiggly heat lines into the bowl; droplets form under the wrap, run to the
// dip and drip into the cup; CLEAN-LOOKING WATER (the cup red-traced)
function shotSun(t) { const [cx, cy, k] = [1060, 1010, 1.4], a = LA("l103") - .2, u = clamp((t - a) / 2.6), d0 = MK("ldrips") - .3;
  return softGround("#FFE9A8", "#FFF8DA", 41) + tableTop(1000, "#B9875A") + sunDisc512(330, 260, 100)
    + [[440, 330, 760, 760], [470, 260, 900, 700], [400, 380, 640, 860]].map(([x0, y0, x1, y1], i) => heatLine19(t, x0, y0, x1, y1, { w: 12, u: clamp((t - a) / .7 - i * .15), ph: i })).join("")
    + TF(cx, cy, k, catcher512(t, { drops: .2 + .7 * u, cup: lerp(.05, .45, clamp((t - d0) / 2)), drip: t > d0 ? .7 : 0 }))
    + chipA(t, MK("lsun") - .1, 210, 470, "IN THE SUN", 46, "#fff", "#C2410C")
    + (t > d0 + .4 ? redTrace(`M${n2(cx - 80 * k)} ${n2(cy - 180 * k)} H${n2(cx + 80 * k)} V${n2(cy - 14 * k)} H${n2(cx - 80 * k)}Z`, clamp((t - d0 - .4) / .7), 8, 1) : "")
    + chipA(t, d0 + .2, 1500, 470, "CLEAN-LOOKING WATER", 42, "#fff", "#2F6FA8"); }
// 9 INSERT: ice cubes put on top of the cling wrap (a deep teal ground): they come down onto the wrap one by one (CLINK!); the question
function shotIce(t) { const [cx, cy, k] = [960, 1010, 1.45], i0 = MK("lice") - .2, xs = [-220, 0, 190];
  let s = softGround("#174A5A", "#2F6F7F", 51) + tableTop(1000, "#A9703C");
  const land = xs.map((x, i) => clamp((t - i0 - i * .3) / .4));
  s += TF(cx, cy, k, catcher512(t, { drops: .8, cup: .3, drip: .5, ice: xs.map((x, i) => [x === 0 ? 90 : x, 1, land[i] >= 1 ? 1 : 0]) }));
  xs.forEach((x0, i) => { const x = x0 === 0 ? 90 : x0, u = land[i]; if (u <= 0 || u >= 1) return; const [px, py] = cPt12(cx, cy, k, x, WY512(x) - 32); s += OP(clamp(u * 4), TF(px, lerp(py - 340, py, eo(u)), k, iceCube20(t, 62))); });
  return s + chipA(t, i0 + 1.2, 1520, 860, "ICE CUBES ON TOP", 44, "#fff", "#2F6FA8") + (t >= MK("lwhat") - .2 ? stageQ(t, "What happens to the water collected?") : ""); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the catcher's parts: the bowl of muddy water, the small cup, the cling wrap */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["catcher-parts"], scene: "pick", label: "INSERT: the clean-water catcher: A BIG BOWL OF MUDDY WATER, A SMALL CUP in the middle, CLING WRAP ON TOP", render: (t) => shotParts(t) + HUD(t) },
  /* 8 INSERT: in the sun: droplets under the wrap drip into the cup: CLEAN-LOOKING WATER */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["catcher-sun"], scene: "pick", label: "INSERT: the catcher in the sun (heat lines in); droplets under the wrap drip into the cup: CLEAN-LOOKING WATER", render: (t) => shotSun(t) + HUD(t) },
  /* 9 INSERT: ice cubes on top of the wrap; the question */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["catcher-ice"], scene: "pick", label: "INSERT: ice cubes put on top of the cling wrap (CLINK!); What happens to the water collected?", render: (t) => shotIce(t) + HUD(t) },
  /* 10 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l104", "l105", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 LESS, 2 MORE, 3 THE SAME), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 11 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep ocean-blue ground) */
  { t0: gapCut("l105", "l106", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#2B7FA6", c1: "#0C2F45" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 12 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 13 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + say("p101", 760, 575, t, { maxW: 600 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (the same: the ice doesn't touch the muddy water)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 61) + TF(1560, 660, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "sit"], [LB("p102") + .2, "pointing"]] }) + say("p102", 1180, 300, t, { maxW: 640 }) + HUD(t) },
  /* 15 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (more: a colder cover, more droplets. Obviously.)",
    render: (t) => softGround("#5A4A9A", "#8A7AC8", 71) + TF(330, 760, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 860, 280, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the catcher with ice, a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic512(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 420, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
