// s3.js: P4 EP11 Explained: SIDE BY SIDE (three eyes, one cylinder: ✗ from above, ✓ eye level, ✗ from below, each line of sight red-
// traced; the water level BEFORE 50 mℓ and AFTER 80 mℓ (red traces at the curved surfaces): 80 mℓ − 50 mℓ = 30 mℓ = 30 cm³; a big rock and
// a small rock lowered into two cylinders (SPLOOSH! SPLOSH!): the big one displaces more water, a bigger volume), SPOT THE MISTAKE (v2,
// 30 Nov: Momo's MY NOTES easel, one mistake: "read at the TOP of the curved surface"; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed
// ring (5 s); "top" struck through in red, "bottom" written above it in green; Momo shy through the whole fix, Pip and Basil arms crossed;
// the cream MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 3, 30 mℓ; YOU +1,
// Momo +1), THE WORDS THAT EARN MARKS (the P3 Mark Sentence cards, all read by Momo), THE CLOSE (tell someone at home, the key-word
// read-along, "Now you know!", the end-screen time). Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: three eyes at three heights beside one cylinder (the cylinder at the left, the eyes at the right looking at it)
function shotThreeEyes(t) { const X = 640, Y = 1010, K = 1.6, my = Y + K * cylY(50), e = LA("s101") + .2;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + TF(X, Y, K, cylE11(t, { v: 50, k: K }))
    + [my - 280, my, my + 280].map((y, i) => TF(1320, y, 1.3 * spring(t, e + i * .25, .4), eyeE11(t, 1, { look: -14, t0: i * 1.3 }))).join("")
    + chip(t, MK("s3eyes") - .2, 1320, 960, "three eyes, one cylinder", 46, "#fff"); }
// 33: the lines of sight, each red-traced: ✗ FROM ABOVE · ✓ EYE LEVEL · ✗ FROM BELOW (the cylinder close, its curved surface big)
function shotSight(t) { const X = 1260, K = 3.0, my = 560, Y = my - K * cylY(50), ex = 700, eys = [my - 330, my, my + 330], ks = ["sabove", "sbelow", "seye"];
  const tr = (i) => clamp((t - MK(ks[i]) + .1) / .6), lab = [["✗ FROM ABOVE", "#9E1328"], ["✓ EYE LEVEL", "#1F8A4C"], ["✗ FROM BELOW", "#9E1328"]];
  return plainBackdrop({ c0: "#F4F0FF", c1: "#CFC4F0" }) + TF(X, Y, K, cylE11(t, { v: 50, k: K }))
    + [0, 2, 1].map((i) => { const ti = i === 0 ? tr(0) : i === 2 ? tr(1) : tr(2); return redTrace(`M${ex + 70} ${n2(eys[i])} L${X} ${my}`, ti, 9) + TF(ex, eys[i], 1.15, eyeE11(t, 1, { t0: i * 1.1 }))
      + chip(t, MK(ks[i === 0 ? 0 : i === 2 ? 1 : 2]) + .1, 300, eys[i], lab[i][0], 46, "#fff", lab[i][1]); }).join(""); }
// 34: side by side: the water level BEFORE 50 mℓ vs AFTER 80 mℓ (the rock in; red traces along the curved surfaces)
function shotBeforeAfter(t) { const b = MK("before") - .2, a = MK("s80") - .2, K = 1.1, Y = 1000;
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + divider + TF(620, Y, K, cylE11(t, { v: 50, trace: { lvl: clamp((t - MK("s50") + .2) / .6) }, k: K })) + TF(1300, Y, K, cylE11(t, { v: 80, rock: { y: -250 }, strTop: -760, trace: { lvl: clamp((t - a) / .6) }, k: K }))
    + chip(t, b, 620, 1045, "BEFORE: 50 mℓ", 50, "#fff") + chip(t, a, 1300, 1045, "AFTER: 80 mℓ", 50, "#fff", "#C2410C"); }
// 35: 80 mℓ − 50 mℓ = 30 mℓ = 30 cm³ (the two cylinders small, the sum big)
function shotSum(t) { const s_ = LA("s104") + .15;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + TF(330, 1010, .8, cylE11(t, { v: 80, rock: { y: -250 }, strTop: -700 })) + TF(1590, 1010, .8, cylE11(t, { v: 50 }))
    + chip(t, LA("s104"), 330, 1040, "after", 44, "#fff") + chip(t, LA("s104") + .2, 1590, 1040, "before", 44, "#fff")
    + chip(t, s_, 960, 300, "80 mℓ − 50 mℓ = 30 mℓ", 76) + chip(t, MK("s30") + .1, 960, 450, "= 30 cm³", 70, "#fff", "#1D5E93") + chip(t, MK("s30") + .8, 960, 590, "the rock's volume", 52, "#fff", "#9E1328")
    + stageCast("momo", 960, 1085, 380, t, { look: 0, achieved: true, poses: [[0, "pointing"], [LB("s104") + .1, "cheer"], [LB("s104") + 1.3, "sit"]] }); }
// 36: side by side: a BIG ROCK and a SMALL ROCK lowered into two cylinders of 50 mℓ (SPLOOSH! SPLOSH!): 50 to 80, 50 to 60
const BS = { big: [560, 1.0, 30], small: [1360, .62, 10] };
const bsRy = (t, t0) => lerp(-700, -250, eio(clamp((t - t0) / 1.4)));
const bsEntry = (t0, k) => { for (let u = 0; u < 2; u += .02) if (bsRy(t0 + u, t0) + RK.ry * k >= cylY(50)) return t0 + u; return t0 + .8; };
function bsCyl(t, which, t0, K, o = {}) { const [X, k, add] = BS[which], ry = o.done ? -250 : bsRy(t, t0), v = cylLevel(50, add, ry, k);
  return TF(X, 1010, K, cylE11(t, { v, rock: { y: ry, k, seed: which === "big" ? 3 : 8 }, strTop: -880, trace: o.trace, k: K })); }
function shotBigSmall(t) { const gb = MK("big") - .1, gs = MK("small") - .1, K = 1.12;
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + divider + bsCyl(t, "big", gb, K) + bsCyl(t, "small", gs, K)
    + sfxWord(t, bsEntry(gb, 1), 400, 330, "SPLOOSH!", { size: 56, d: 1.0, rot: -8, col: "#BFF3FF" }) + sfxWord(t, bsEntry(gs, .62), 1590, 680, "SPLOSH!", { size: 54, d: 1.0, rot: 8, col: "#BFF3FF" })
    + chip(t, gb, 560, 1045, "BIG ROCK", 48, "#fff") + chip(t, gs, 1360, 1045, "SMALL ROCK", 48, "#fff"); }
// 38: BIGGER VOLUME, MORE WATER DISPLACED: both at their new levels (80 and 60), red traces along both curved surfaces
function shotBigger(t) { const m = MK("more") - .2, bg_ = MK("bigger") - .2, K = 1.0;
  return plainBackdrop({ c0: "#2F6474", c1: "#123844" }) + bsCyl(t, "big", 0, K, { done: 1, trace: { lvl: clamp((t - m) / .6) } }) + bsCyl(t, "small", 0, K, { done: 1, trace: { lvl: clamp((t - m - .3) / .6) } })
    + chip(t, m, 560, 1040, "80 mℓ: 30 mℓ displaced", 44, "#fff", "#9E1328") + chip(t, m + .3, 1360, 1040, "60 mℓ: 10 mℓ displaced", 44, "#fff")
    + chip(t, bg_, 960, 200, "MORE WATER DISPLACED", 56) + chip(t, bg_ + .5, 960, 330, "BIGGER VOLUME", 60, "#fff", "#9E1328"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["three-eyes"], scene: "side", label: "INSERT: three eyes at three heights beside one cylinder", render: (t) => shotThreeEyes(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["sight-lines"], scene: "side", label: "INSERT: ✗ FROM ABOVE · ✓ EYE LEVEL · ✗ FROM BELOW (red traces along each line of sight)", render: (t) => shotSight(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["before-after"], scene: "side", label: "INSERT: side by side: BEFORE 50 mℓ vs AFTER 80 mℓ (red traces at the curved surfaces)", render: (t) => shotBeforeAfter(t) + HUD(t) },
  { t0: gapCut("s103", "s104", .9), kind: "INS", subj: ["sum"], scene: "side", label: "INSERT: 80 mℓ − 50 mℓ = 30 mℓ = 30 cm³ (chips)", render: (t) => shotSum(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["big-small"], scene: "side", label: "INSERT: side by side: BIG ROCK vs SMALL ROCK, both lowered in (SPLOOSH! SPLOSH!)", render: (t) => shotBigSmall(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: the big one made it go higher! (pointing)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#BFE6A8" opacity=".25"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "surprised"], [W1("s106")[1].a - .1, "pointing"]] }) + say("s106", 620, 260, t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["bigger"], scene: "side", label: "INSERT: BIGGER VOLUME, MORE WATER DISPLACED (labels; red traces at both levels)", render: (t) => shotBigger(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
// the line Pip reads glows: line 1 through n101, line 2 through n102; both soft through the countdown
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 41: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1150, .9, easelE11(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 42: the arms-crossed ring, big (half the frame), the two lines of the notes big beside it through the whole countdown; Pip small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="70" y="250" width="960" height="460" rx="28" fill="#FFFDF6"/></g>` + T(110, 320, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "Volume is measured in", "millilitres."], ["2", "Read at eye level, at the top", "of the curved surface."]].map(([n, a, b], i) => { const y = 410 + i * 160;
      return `<circle cx="140" cy="${y - 2}" r="30" fill="${P.momo}"/>` + T(140, y + 13, n, 40, "#fff") + `<text x="200" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(a)}</text><text x="200" y="${y + 76}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 300, 1080, 330, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 760], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".2"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Momo reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 50, keys, x }) + OP(a, TF(x - tw(L.text, 50, 700, "Atkinson Hyperlegible") / 2 + 60, y - 62, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
const SH_SPOT = () => [
  /* 39 INSERT (the beat opens on Momo with her easel): MY NOTES; line 1 lights as she reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1270, 1150, .88, easelE11(t, { lit: noteLit(t) })) + stageCast("momo", 370, 1360, 1000, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 700, 200, t, { maxW: 680 }) + HUD(t) },
  /* 40 INSERT: the easel close: line 2 lit (the top of the curved surface); Momo small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (at the top of the curved surface); Momo small at the side",
    render: (t) => spotBG(t, 1200) + TF(1110, 1290, 1.1, easelE11(t, { lit: noteLit(t) })) + stageCast("momo", 125, 1092, 370, t, { look: 3, poses: [[0, "thinking"]] }) + say("n102", 700, 205, t, { maxW: 1000, size: 40 }) + HUD(t) },
  /* 41 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 42 CARD: the arms-crossed ring (5 s), the two lines big beside it, Momo small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 43 INSERT: the strike and the rewrite: "top" struck through in red, "bottom" above it in green; beside it the cylinder, a red trace along the bottom of the curve; Pip says why */
  { t0: MK("bells") + 1.0, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: top struck through in red; bottom written above it in green; the cylinder's curve traced (Pip says why)",
    render: (t) => spotBG(t, 1200) + TF(1200, 1250, 1.0, easelE11(t, { lit: [0, 0], ...fixState(t) })) + TF(150, 1040, .95, cylE11(t, { v: 50, trace: { men: clamp((t - MK("fixw") + .1) / .6) }, k: .95 }))
      + stageCast("pip", 360, 1090, 360, t, { look: 2, poses: [[0, "thinking"], [MK("fixw") - .1, "pointing"]] }) + say("n104", 640, 270, t, { maxW: 760 }) + HUD(t) },
  /* 44 CLOSE-UP: Momo shy (oops), the green rewrite beside her */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops), the green line beside her",
    render: (t) => spotBG(t, 1300) + LAB(TF(460, 680, 1, `<g filter="url(#drop)"><rect x="-330" y="-130" width="660" height="240" rx="24" fill="#FFFDF6"/></g><text x="-250" y="-34" font-family="Atkinson Hyperlegible" font-weight="700" font-size="64" fill="#1F8A4C">bottom</text><path d="M-254 -18 q110 10 220 0" stroke="#1F8A4C" stroke-width="5" fill="none"/><text x="-250" y="70" font-family="Atkinson Hyperlegible" font-weight="700" font-size="58" fill="#8E86A8">top</text><path d="M-258 50 H-140" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + T(170, -34, "✔", 70, "#1F8A4C")))
      + stageCast("momo", 1200, 1430, 1250, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 300, t, { maxW: 480 }) + HUD(t) },
  /* 45 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Basil reads it (confident), Pip arms crossed, Momo still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .56, easelE11(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["eye", "level", "bottom", "curved", "surface"], 960)
      + stageCast("basil", 250, 900, 410, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1560, 900, 390, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("pip", 1780, 900, 380, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 520, 300, t, { maxW: 560 }) + HUD(t) },
  /* 46 WIDE: the score: YOU +1 (an arms-crossed coin); Momo still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy",
    render: (t) => bg("stage") + TF(330, 1000, .4, easelE11(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (30 mℓ) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("thirty")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["cards-1-2"], scene: "answer", label: "INSERT: cards 1 and 2, each labelled with what it measures",
    render: (t) => plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + TF(560, 540, .85, x2fixCard(t, 1, { note: ["the water AND the rock", MK("a80") - .2, "#fff", "#C2410C"] })) + TF(1300, 540, .85, x2fixCard(t, 2, { note: ["the water alone", MK("a50") - .2, "#fff", "#1D5E93"] })) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("basil", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: so eighty was the water AND the rock (oops)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("a104", 620, 260, t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: after, take away before!",
    render: (t) => sunburst(t) + stageCast("pip", 700, 1400, 1180, t, { look: 2, achieved: true, poses: [[0, "pointing"], [LB("a105") + .1, "cheer"], [LB("a105") + 1.3, "sit"]] }) + say("a105", 1220, 440, t, { maxW: 600 }) + chip(t, LA("a105") + .3, 1400, 760, "after − before", 56) + HUD(t) },
];
/* ---------------------------------------------------------------- the words that earn marks: the P3 MARK SENTENCE cards ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it; Momo big in her coral disc at the left says "Say it
   with me!" (a bubble) once, then reads all four (lib.js markCard: the words light up as he says them). Card 1 first flies in over the set
   (not yet lit) with Heart's line and his "Say it with me!"; each card is its own CARD shot with its own background colour. */
const MSC = [
  { id: "m103", keys: ["volume", "space"], bgc: "#2A2266", size: 70 },
  { id: "m104", keys: ["millilitres", "cubic", "centimetres"], bgc: "#2F86A8", size: 66, others: 1 },
  { id: "m105", keyAt: [5, 6, 9, 10, 11, 12, 13], bgc: "#4A1F4F", size: 62 },
  { id: "m106", keyAt: [11], bgc: "#3C9A5F", size: 64, others: 1 }];
const DISC = "#FF8A73", MSFOOT = "Primary 4 Science · Cycles · Matter: measuring volume";
const msT0 = (i) => i === 0 ? gapCut("m102m", "m103", .5) : gapCut(MSC[i - 1].id, MSC[i].id, .5);
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${DISC}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast("momo", 300, 930, 470, t, { poses, jump });
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = msT0(i);
  return msDeco(i, m.bgc) + msBuddy(t, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast("pip", 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast("basil", 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// 52: the card flies in over the set (1 of 4, not yet lit); Momo pops big into her coral disc at the left: "Say it with me!"
function msIntro(t) { const S = TL.lines.m102m, t0 = SCN.words.t0, R = TL.lines.m103;
  return stageBG("vd3", [960, 700], 1.3, [960, 600], { blur: 6 }) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: "m103", text: R.text, keys: MSC[0].keys, n: `1 of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: MSC[0].size, footer: MSFOOT })) + say("m102m", 330, 330, t, { size: 44 }) + HUD(t); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 52 CARD: card 1 flies in over the set; Momo: "Say it with me!" */
  { t0: SCN.words.t0, kind: "CARD", subj: ["mark-intro", "momo"], scene: "words", label: "CARD: the Mark Sentence card flies in over the set (1 of 4, not yet lit); Momo in her disc: Say it with me!", render: (t) => msIntro(t) },
  /* 53-56 CARD: the four MARK SENTENCE cards, one a shot, all read by Momo */
  ...MSC.map((m, i) => ({ t0: msT0(i), kind: "CARD", subj: ["mark-" + (i + 1), "momo"], scene: "words", label: `CARD: MARK SENTENCE ${i + 1} of 4, read by Momo`, render: (t) => msShot(t, i) })),
  /* 57 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5-6 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_measuring_cylinder", "hk_millilitre"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_cubic_centimetre", "hk_eye_level"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#B8430F"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1170, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1430, 1070, 345, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1690, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 860, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
];
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ---------------------------------------------------------------- */
// lib.js shelf(): top right, under the score pill; sun-yellow pills stacking downwards. Each key word pops LARGE where it is said (o.at: the
// spot the shot keeps free for it, no dimming), with the "term" chime (sound_cues.js), holds KWHOLD = 2.0 s, then flies to the shelf. The
// shelf slides aside in the cold open, the lock-in, the picks, the ride and the words cards (SHELF_HIDE), and in every MOVE and full-frame
// CARD shot and the away shots (the spot-the-mistake prompt, the answer cards) (SHELF_AWAY below); in the read-along (scene kwrecap) the
// shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 11B spelling list (TheOneApp spell-words.js 11B: volume, measuring cylinder, millilitre, cubic centimetre, eye
// level, displaces), spelt the same; = script.py KEYWORDS (the read-along). "millilitres" is shown as MILLILITRE, the list's word (as
// EP10's GRAM). The ride slides the shelf aside shot by shot (away) instead of hiding the whole scene, so DISPLACES can pop in the ride's
// last shot (back outside, the rock in the cylinder), where it is first said.
[["VOLUME", "kwvol", { at: [520, 480], size: 110 }], ["MEASURING CYLINDER", "kwmc", { at: [560, 330], size: 70 }], ["MILLILITRE", "kwml", { at: [560, 500], size: 80 }], ["CUBIC CENTIMETRE", "kwcc", { at: [960, 400], size: 72 }], ["EYE LEVEL", "eye", { at: [640, 820], size: 90 }], ["DISPLACES", "displaces", { at: [520, 560], size: 96 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_volume", "hk_measuring_cylinder", "hk_millilitre", "hk_cubic_centimetre", "hk_eye_level", "hk_displaces");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 88, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
