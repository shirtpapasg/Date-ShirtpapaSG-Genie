// s3.js: P5 EP19 Explained: SIDE BY SIDE (two blood vessels cut away: blood leaving the lungs | blood coming back from the body; two round
// panels: MORE OXYGEN | MORE CARBON DIOXIDE (riders, words); the two drops, both red-traced: BOTH GASES, DIFFERENT AMOUNTS, BOTH RED!;
// Basil: same blood, a different load, noted), SPOT THE MISTAKE (Pip's MY NOTES easel on the school field, THREE statements, the mistake on
// LINE 1: "The lungs pump blood around the body."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "lungs
// pump" struck through in red, "The heart pumps blood around the body." in green under it; Pip shy through the fix (his mouth still moves on
// his own line: no keepPose on a speaker); Momo reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake), THE
// ANSWER (card 1 lights: THE ANSWER; a drop delivers OXYGEN, DIGESTED FOOD and WATER to a muscle and takes CARBON DIOXIDE away; AIR is a
// mix of gases: only OXYGEN rides; the score (YOU +1, Pip +1); Momo: oxygen, not air), THE PAYOFF (the field: Basil drinks his water and
// eats his sandwich; "So THAT's how! ..."), the MARK SENTENCE cards (4), THE CLOSE, the KEY-WORD SHELF and the shot list.
const COL2 = [440, 1080];   /* both columns left of the key-word shelf (top right) */
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// v2 SOCRATIC: Basil guesses blue, Momo sees both are red (the one from the body darker); Pip guesses only oxygen, Momo counts the few
// carbon dioxide riders, Basil counts the other blood vessel, Pip says it: both carry both gases, in different amounts.
// 29: two blood vessels cut away on a cream ground: FROM THE LUNGS (bright red) | FROM THE BODY (darker red); SIDE BY SIDE. o.v 1: the
// colours ringed (BRIGHT RED, DARKER RED, BOTH RED!) with Momo the host
const lungsIcon = (k = 1) => `<g transform="scale(${k})"><path d="M-14 -60 V-20 M14 -60 V-20" stroke="#B5455F" stroke-width="10"/><path d="M-14 -20 C-60 -40 -80 20 -70 50 C-60 70 -20 66 -14 40Z M14 -20 C60 -40 80 20 70 50 C60 70 20 66 14 40Z" fill="#F7A1B5" stroke="#B5455F" stroke-width="6"/></g>`;
function shotTwoVessels(t, o = {}) { const v = o.v || 0;
  const s = softGround("#FFF6E4", "#FFFFFF", v ? 293 : 291) + `<path d="M760 200 V960" stroke="#E2CFA8" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>`
    + TF(COL2[0], 560, 1, vesselCut519(t, 560, 220, {})) + TF(COL2[1], 560, 1, vesselCut519(t, 560, 220, { dark: 1 }))
    + TF(COL2[0] - 200, 340, 1.2, lungsIcon(1)) + TF(COL2[1] - 200, 420, .16, body519(t, {}));
  if (!v) return s + chipA(t, MK("sside") - .1, 760, 110, "SIDE BY SIDE", 46, P.sun)
    + chipA(t, MK("slungs") - .1, COL2[0], 850, "FROM THE LUNGS", 44, "#fff", RED519) + chipA(t, MK("sbody") - .1, COL2[1], 850, "FROM THE BODY", 44, "#fff", DRED519)
    + chipA(t, MK("scolour") - .1, 760, 990, "WHAT COLOUR?", 44, "#fff", "#2F5F88");
  return s + LAB(redTrace(`M${COL2[0] - 330} 560 a330 170 0 1 0 660 0 a330 170 0 1 0 -660 0`, clamp((t - MK("sred") + .1) / .6), 8) + redTrace(`M${COL2[1] - 330} 560 a330 170 0 1 0 660 0 a330 170 0 1 0 -660 0`, clamp((t - MK("sred") - .2) / .6), 8))
    + chipA(t, MK("sred") - .1, COL2[0], 850, "BRIGHT RED", 44, "#fff", RED519) + chipA(t, MK("sdarker") - .1, COL2[1], 850, "DARKER RED", 44, "#fff", DRED519)
    + chipA(t, MK("sred") + .2, 760, 110, "BOTH RED!", 52, P.sun) + host("momo", 1720, 1075, 380, t, "s102c", "surprised", "cheer", { flip: true }); }
// 30: two round panels on a deep navy ground: each drop with its riders (words, never dots). o.v: 0 count them (the lungs' riders);
// 1 Momo (host): a few carbon dioxide riders too (the one ringed)
const PY2 = 580, PR2 = 300;
const LOADO = ["OXYGEN", "OXYGEN", "OXYGEN", "CARBON DIOXIDE"], LOADC = ["OXYGEN", "CARBON DIOXIDE", "CARBON DIOXIDE", "CARBON DIOXIDE"];
const loadInner = (t, x, y, dark, list, k, z = 34) => `<rect x="${x - PR2}" y="${y - PR2}" width="${2 * PR2}" height="${2 * PR2}" fill="${dark ? "#F3E4EA" : "#FFF0F3"}"/>` + TF(x + 40, y + 110, 1, drop519(t, 150, { dark })) + list.map((w, i) => OP(k(i), TF(x, y - 210 + i * 66, 1, tag519(w, z)))).join("");
function shotLoads(t, o = {}) { const v = o.v || 0, a = (i) => clamp((t - LA("s103") - .3 - i * .35) / .4), b = (i) => clamp((t - LA("s103") - 1.5 - i * .35) / .4);
  return softGround("#1E2A5A", "#2E3E7E", v ? 303 : 301)
    + roundPanel(COL2[0], PY2, PR2, loadInner(t, COL2[0], PY2, 0, LOADO, v ? () => 1 : a), "#FFF0F3", "ld519a")
    + roundPanel(COL2[1], PY2, PR2, loadInner(t, COL2[1], PY2, 1, LOADC, v ? () => 1 : b), "#F3E4EA", "ld519b")
    + chipA(t, -1, COL2[0], 200, "FROM THE LUNGS", 40, P.sun) + chipA(t, -1, COL2[1], 200, "FROM THE BODY", 40, P.sun)
    + (v ? LAB(redTrace(`M${COL2[0] - 190} ${PY2 - 12} a190 44 0 1 0 380 0 a190 44 0 1 0 -380 0`, clamp((t - MK("sfew") + .2) / .5), 7)) + chipA(t, MK("sfew") - .1, COL2[0], 950, "A FEW CARBON DIOXIDE TOO", 36, "#fff", COC519)
      + host("momo", 1720, 1075, 380, t, "s103c", "thinking", "cheer", { flip: true }) : chipA(t, MK("scount") - .1, 760, 950, "COUNT THE RIDERS", 46, "#fff", "#2F5F88")); }
// a drop with its riders for a close-up's round panel
const loadPic = (dark, list) => (t, px, py, r) => { const k = r / PR2; return TF(px, py, k, `<g transform="translate(${-px} ${-py})">${loadInner(t, px, py, dark, list, () => 1)}</g>`); };
// 31: the two drops big on a mint ground, each with both gases riding: BOTH GASES, DIFFERENT AMOUNTS (Pip the host)
function shotBothRed(t) { const bob = (k) => 12 * Math.sin(t * 2.2 + k), pz = (k) => 1 + .05 * Math.max(0, Math.sin(t * 3 + k));
  return softGround("#DFF5EA", "#FFFFFF", 311) + TF(COL2[0] + 60, 600 + bob(0), 1, drop519(t, 190, {})) + TF(COL2[1] + 60, 600 + bob(2), 1, drop519(t, 190, { dark: 1 }))
    + TF(COL2[0], 790 + bob(.6), pz(0), riders519([["OXYGEN", 1], ["CARBON DIOXIDE", 1]], 0, 0, 30, 10)) + TF(COL2[1], 790 + bob(2.6), pz(1.5), riders519([["OXYGEN", 1], ["CARBON DIOXIDE", 1]], 0, 0, 30, 10))
    + chipA(t, MK("sboth") - .1, 760, 120, "BOTH GASES", 48, P.sun) + chipA(t, MK("samounts") - .1, 760, 220, "DIFFERENT AMOUNTS", 42, "#fff", "#2F5F88")
    + chipA(t, -1, COL2[0], 330, "MORE OXYGEN", 36, "#fff", OXC519) + chipA(t, -1, COL2[1], 330, "MORE CARBON DIOXIDE", 34, "#fff", COC519)
    + host("pip", 1730, 1075, 370, t, "s103f", "thinking", "cheer", { flip: true }); }
// 32 CU: Basil (dry; his talking painting on his line), the two drops small in a cream panel beside him (a deep plum ground): SAME BLOOD
function shotBasilLoad(t) { return softGround("#5A2A4A", "#7A4A6A", 321) + `<g filter="url(#drop)"><rect x="1060" y="520" width="760" height="380" rx="30" fill="#FFF8EA"/></g>`
    + TF(1270, 700, 1, drop519(t, 95, {})) + TF(1620, 700, 1, drop519(t, 95, { dark: 1 })) + T(1250, 860, "FROM THE LUNGS", 28, INK519) + T(1600, 860, "FROM THE BODY", 28, INK519)
    + stageCast("basil", 660, 1430, 1170, t, { look: 2, poses: act("s104", "thinking", "arms_crossed") }) + say("s104", 1440, 260, t, { maxW: 560 })
    + chipA(t, MK("sload") - .1, 1440, 980, "SAME BLOOD, A DIFFERENT LOAD", 40, P.sun); }
const SS = (t0, kind, subj, label, render) => ({ t0, kind, subj, scene: "side", label, render: (t) => render(t) + HUD(t) });
const SH_SIDE = () => [
  SS(SCN.side.t0, "INS", ["two-vessels"], "INSERT: side by side: two blood vessels cut away: FROM THE LUNGS | FROM THE BODY; Heart: Look at the colours. What do you see?", (t) => shotTwoVessels(t)),
  SS(gapCut("s102", "s102b"), "CU", ["basil", "two-vessels-pic"], "CLOSE-UP: Basil (the blood vessel from the body in a round panel): Blood from the body is blue. Everyone knows that. Obviously.",
    (t) => cuWith(t, "basil", "s102b", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 331, pic: (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + TF(px, py, .7, vesselCut519(t, 560, 220, { dark: 1 })) + T(px, py - 150, "FROM THE BODY", 30, INK519), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("sblue") - .1, px, py + r + 50, "BLUE?", 50, "#fff", "#3A6FD8") })),
  SS(gapCut("s102b", "s102c"), "INS", ["two-vessels-red", "momo"], "INSERT: the two blood vessels, both ringed: BRIGHT RED | DARKER RED, BOTH RED!; Momo (host): Look again! Both are red. The one from the body is a darker red.", (t) => shotTwoVessels(t, { v: 1 })),
  SS(gapCut("s102c", "s102d"), "CU", ["basil", "dark-red"], "CLOSE-UP: Basil (the darker red blood vessel in a round panel): Hmm. Not blue at all. Darker red.",
    (t) => cuWith(t, "basil", "s102d", { side: "R", cx: 1260, g0: "#5A1E2A", g1: "#7A2E3E", seed: 335, pic: (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + TF(px, py, .75, vesselCut519(t, 560, 220, { dark: 1 })), pbg: "#FFF6E4", pre: "surprised", post: "thinking",
      over: (t, px, py, r) => chipS(t, LA("s102d") + .8, px, py + r + 50, "DARKER RED", 46, "#fff", DRED519) })),
  SS(gapCut("s102d", "s103"), "INS", ["two-loads"], "INSERT: two round panels: a drop from the lungs | a drop from the body, the riders appear one by one: COUNT THE RIDERS", (t) => shotLoads(t)),
  SS(gapCut("s103", "s103b"), "CU", ["pip", "load-lungs"], "CLOSE-UP: Pip (the drop from the lungs and its riders in a round panel): Blood from the lungs has lots of oxygen riders. So only oxygen?",
    (t) => cuWith(t, "pip", "s103b", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 337, pic: loadPic(0, LOADO), pbg: "#FFF0F3", pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("smoreo") - .1, px, py - r - 50, "LOTS OF OXYGEN", 42, "#fff", OXC519) + chipS(t, MK("smoreo") + 1.0, px, py + r + 50, "ONLY OXYGEN?", 42, "#fff", "#8E86A8") })),
  SS(gapCut("s103b", "s103c"), "INS", ["two-loads-few", "momo"], "INSERT: the two panels: the carbon dioxide rider in the drop from the lungs ringed: A FEW CARBON DIOXIDE TOO; Momo (host): No, there are a few carbon dioxide riders too. Just fewer!", (t) => shotLoads(t, { v: 1 })),
  SS(gapCut("s103c", "s103d"), "CU", ["basil", "load-body"], "CLOSE-UP: Basil (the drop from the body and its riders in a round panel): Heart: And the blood coming back from the body?; Basil: More carbon dioxide riders. And some oxygen riders too.",
    (t) => cuWith(t, "basil", "s103e", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 339, pic: loadPic(1, LOADC), pbg: "#F3E4EA", pre: "thinking", post: "pointing",
      over: (t, px, py, r) => chipS(t, MK("smorec") - .1, px, py - r - 50, "MORE CARBON DIOXIDE", 40, "#fff", COC519) })),
  SS(gapCut("s103e", "s103f"), "INS", ["both-gases", "pip"], "INSERT: the two drops big, both gases on each: BOTH GASES, DIFFERENT AMOUNTS; Pip (host): So both carry both gases, just in different amounts!", (t) => shotBothRed(t)),
  SS(gapCut("s103f", "s104"), "CU", ["basil", "drops"], "CLOSE-UP: Basil: Same blood. A different load. Noted. (the two drops beside him: SAME BLOOD, A DIFFERENT LOAD)", (t) => shotBasilLoad(t)),
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the school field soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("field519", [wx, 600], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP519(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM519}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "The lungs pump blood around", "the body."], ["2", "The heart, blood vessels and blood", "make up the circulatory system."], ["3", "Blood flows from the lungs to", "the heart."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 280, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM519, z = 44, row = (x, y, s, c = INK519, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "The ", w0 = "lungs pump", xa = -510 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-560" y="-250" width="1120" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-510, -140, p0) + row(xa, -140, w0, "#8E86A8") + row(xb, -140, " blood around the body.")
    + `<path d="M${n2(xa - 6)} -154 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, -10, "The heart pumps blood", "#1F8A4C", 50) + row(-510, 60, "around the body.", "#1F8A4C", 50) + T(460, 180, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES on the school field; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1270, 1220, .62, easelP519(t, { lit: noteLit(t) })) + stageCast("pip", 540, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the heart, blood vessels and blood make up the circulatory system), then line 3 lit (blood flows from the lungs to the heart); Pip small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(840, 1250, .85, easelP519(t, { lit: noteLit(t), ptr: 1 })) + stageCast("pip", 1715, 1080, 430, t, { flip: true, look: -4 - 3 * Math.sin(t * 1.4), poses: [[0, "sit"]], jump: [[LA("n102") - .12, 12], [LA("n102b") - .12, 12]] }) + say("n102", 880, 200, t, { maxW: 640, size: 40 }) + say("n102b", 880, 200, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil", "pip"], scene: "spot", label: "INSERT: 'lungs pump' struck through in red; 'The heart pumps blood around the body.' in green under it; Basil (host): Line one! We watched the heart squeeze. The heart pumps blood, not the lungs!; Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(900, 1180, .8, easelP519(t, { lit: [0, 0, 0], ...fixState(t) })) + host("basil", 230, 1075, 400, t, "n104", "thinking", "pointing") + stageCast("pip", 1740, 1080, 330, t, { flip: true, look: -3 - 2 * Math.sin(t * 1.2), poses: [[0, "oops"]], keepPose: true, jump: [[MK("strike") + .1, 10]] }) + HUD(t) },
  { t0: gapCut("n104", "n104b"), kind: "CU", subj: ["momo", "lungs-arrow"], scene: "spot", label: "CLOSE-UP: Momo (the lungs and the green OXYGEN arrow in a round panel): And at the lungs, oxygen enters the blood.",
    render: (t) => cuWith(t, "momo", "n104b", { side: "R", g0: "#5A2A4A", g1: "#7A4A6A", seed: 365, pic: lungPic({ ox: 1 }), pbg: "#F29AAE", pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("nlungs") - .1, px, py + r + 50, "OXYGEN ENTERS THE BLOOD", 38, "#fff", OXC519) }) + HUD(t) },
  { t0: gapCut("n104b", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 371) + LAB(TF(1480, 760, .66, fixedCard())) + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 200, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (sure), Basil thinking, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelP519(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["heart", "pumps", "blood", "different", "parts", "body."], 960, 6)
      + stageCast("momo", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 320, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + stageCast("pip", 1740, 902, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1010, .35, easelP519(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// fix 12 Dec: the muscle drawn in a leg (it was a plain pink bar): a leg lying across the top (hip at the left, the foot up at the right), the
// thigh and calf muscles inside it (fibres, a slow working squeeze), a blood vessel along the leg with small red drops flowing into the muscle
function legMuscle519(t) { const leg = (st, f) => `<g ${st}><path d="M170 186 Q480 150 800 214 Q850 300 800 384 Q480 424 170 404Z" ${f}/><path d="M790 222 Q1000 246 1226 266 L1240 362 Q1000 384 790 378Z" ${f}/><path d="M1212 264 Q1250 252 1268 214 Q1274 182 1296 178 Q1316 170 1326 184 Q1346 180 1350 198 Q1368 204 1362 228 L1350 300 Q1336 372 1262 374 Q1236 372 1226 362Z" ${f}/></g>`;
  let s = `<g filter="url(#drop)">` + leg("", `fill="${INK519}" stroke="${INK519}" stroke-width="16" stroke-linejoin="round"`) + `</g>` + leg("", `fill="url(#e519Skin)"`);
  s += `<path d="M1300 190 q8 12 4 26 M1326 190 q8 12 2 28 M824 256 Q850 300 824 350" stroke="${INK519}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".55"/>`;
  const sq = 1 + .04 * Math.sin(t * 2.4), mus = (cx, cy, rx, ry, k) => { const d = `M${cx - rx} ${cy} Q${cx} ${n2(cy - 2 * ry * sq)} ${cx + rx} ${cy} Q${cx} ${n2(cy + 2 * ry * sq)} ${cx - rx} ${cy}Z`, id = "lm519" + k;
    let f = ""; for (let i = -3; i <= 3; i++) f += `<path d="M${cx - rx + 20} ${cy + i * 9} Q${cx} ${n2(cy + i * 2.4 * ry * sq / 3)} ${cx + rx - 20} ${cy + i * 9}" stroke="#F3A0AC" stroke-width="4" fill="none" opacity=".75"/>`;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="url(#e519Muscle)" stroke="#7A1E30" stroke-width="7"/><g clip-path="url(#${id})">${f}</g>`; };
  s += mus(500, 290, 270, 62, "a") + mus(1010, 316, 190, 34, "b");
  // the blood vessel along the leg, small branches into the muscles; drops flow along it and into the thigh muscle
  const V = [[170, 372], [480, 382], [800, 362], [1220, 344]];
  s += `<path d="${pl519(V)}" stroke="${RED519}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + [[360, 378, 380, 334], [520, 380, 530, 340], [660, 374, 640, 336], [940, 358, 960, 334], [1080, 352, 1090, 330]].map(([a, b, c, d]) => `<path d="M${a} ${b} Q${a + 4} ${(b + d) / 2} ${c} ${d}" stroke="#C2283E" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");
  for (let i = 0; i < 5; i++) { const u = (i / 5 + t * .22) % 1, [x, y] = along515(V, u); s += OP(Math.min(1, u * 8, (1 - u) * 8), TF(x, y, 1, drop519(t, 13, {}))); }
  return s; }
// 42: a drop at a muscle (a sky-blue ground, the muscle a panel): OXYGEN, DIGESTED FOOD and WATER go in (from MK o.off), CARBON DIOXIDE is
// carried away (from MK o.away); o.host = [who, line id] at the bottom right
function shotDeliver(t, o = {}) { const t0 = o.off ? MK(o.off) - .2 : LA("a102") - .2, hop = (d) => -290 * eo(clamp((t - t0 - d) / .8)), u = o.away ? clamp((t - MK(o.away) + .2) / .8) : 0;
  return softGround("#EAF4FF", "#FFFFFF", o.off ? 423 : 421) + legMuscle519(t) + T(1030, 196, "A MUSCLE", 46, "#fff", { ls: 4, x: `stroke="#7A1E30" stroke-width="10" paint-order="stroke"` }) + `<path d="M860 206 Q760 214 700 262" stroke="#7A1E30" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + TF(780, 760, 1, drop519(t, 200, {})) + riders519([["OXYGEN", 1, hop(0)], ["DIGESTED FOOD", 1, hop(.3)], ["WATER", 1, hop(.6)]], 760, 640, 32, 14)
    + (o.away ? arrow519(1100, 700, 1360, 700, COC519, u, 30) + OP(u, TF(1240 + 80 * u, 790, 1, tag519("CARBON DIOXIDE", 32))) + chipA(t, MK(o.away) - .1, 1240, 900, "CARRIED AWAY", 40, P.sun) : "")
    + (o.off ? chipA(t, MK(o.off) - .1, 1180, 900, "HOP OFF, INTO THE MUSCLE", 38, P.sun) : "")
    + (o.host ? host(o.host[0], 1730, 1075, 370, t, o.host[1], "thinking", "cheer", { flip: true }) : ""); }
// the riders for a close-up (the drop with OXYGEN, DIGESTED FOOD and WATER; o.noAir: AIR struck through beside them)
const ridersPic = (o = {}) => (t, px, py, r) => picBg("#FFF0F3")(t, px, py, r) + TF(px + 50, py + 60, 1, drop519(t, 110, {}))
  + [["OXYGEN", 0], ["DIGESTED FOOD", 1], ["WATER", 2]].map(([w, i]) => TF(px - 10, py - 120 + i * 58, 1, tag519(w, 28))).join("")
  + (o.noAir ? OP(clamp((t - MK("anoair") + .1) / .4), TF(px, py + 170, 1, tpill(0, 0, "AIR", 28, "#fff", "#8E86A8", { w: 700 }) + `<path d="M-50 0 H50" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`)) : "");
// Pip's toes: the body outline, the blood vessel to the foot lit, a drop riding down with its riders (a pale ground)
function shotToes(t) { const [x, y] = dropOn("legL", t, .22), X = 640, Y = 1040, k = .95;
  return softGround("#FFF6E4", "#FFFFFF", 425) + TF(X, Y, k, body519(t, { dim: .5, lit: { heart: 1, vessels: 1 }, flow: 1, drop: [x, y], dropK: .35 }))
    + LAB(redTrace(ringTrace(X - 100 * k, Y - 22 * k, 70), clamp((t - MK("atoes") + .1) / .5), 8))
    + chipA(t, MK("atoes") - .1, 1180, 760, "EVEN YOUR TOES!", 46, P.sun) + TF(1180, 430, 1, riders519([["DIGESTED FOOD", 1], ["WATER", 1]], 0, 0, 34, 14))
    + host("pip", 1700, 1075, 380, t, "a101d", "thinking", "cheer", { flip: true }); }
// the answer card shot (card 1 glows as Heart names it, THE ANSWER stamp)
const answerCards = (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null });
const AS = (t0, kind, subj, label, render, away = 1) => ({ t0, kind, subj, scene: "answer", label, away, render: (t) => render(t) + HUD(t) });
const SH_ANSWER = () => [
  AS(SCN.answer.t0, "INS", ["cards-answer"], "INSERT: the three cards, the question: So, what does blood carry to every part of your body? Read the riders.", answerCards),
  AS(gapCut("a101", "a101b"), "CU", ["momo", "riders"], "CLOSE-UP: Momo (a drop and its riders in a round panel; AIR struck through): Oxygen, digested food and water! But no air rider.",
    (t) => cuWith(t, "momo", "a101b", { g0: "#2A4A7A", g1: "#3E64A0", seed: 431, pic: ridersPic({ noAir: 1 }), pbg: "#FFF0F3", pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("anoair") - .1, px, py + r + 50, "NO AIR RIDER", 44, "#fff", "#8E86A8") })),
  AS(gapCut("a101b", "a101c"), "CU", ["basil", "riders-food"], "CLOSE-UP: Basil (the riders in a round panel): Digested food and water too? Hmm. So blood is not only for breathing.",
    (t) => cuWith(t, "basil", "a101c", { side: "R", g0: "#5A3A1E", g1: "#7A5A2E", seed: 433, pic: ridersPic(), pbg: "#FFF0F3", pre: "surprised", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("anotonly") - .1, px, py + r + 50, "NOT ONLY FOR BREATHING", 40) })),
  AS(gapCut("a101c", "a101d"), "INS", ["toes", "pip"], "INSERT: the body outline, a drop riding down to the foot (the toes ringed): EVEN YOUR TOES!; Pip (host): So even my toes get digested food and water!", shotToes),
  AS(gapCut("a101d", "a101e"), "INS", ["cards-number-one"], "INSERT: the answer: card 1 (oxygen, digested food and water) lights up: THE ANSWER", answerCards),
  AS(gapCut("a101e", "a102"), "INS", ["deliver", "momo"], "INSERT: a drop at a muscle: OXYGEN, DIGESTED FOOD and WATER go in; CARBON DIOXIDE is CARRIED AWAY; Momo (host): Carbon dioxide! It rides away to the lungs.", (t) => shotDeliver(t, { away: "aco2", host: ["momo", "a102b"] })),
  AS(gapCut("a102b", "a102c"), "INS", ["bottle-lunch"], "INSERT: the school bench: Basil's water bottle and his sandwich, pushed away: Heart: Basil, what about your water bottle and your lunch?",
    (t) => stageBG("field519", [960, 760], 1.6, [960, 560], { blur: 4 }) + TF(760, 900, 1.6, bottle519(t, 220, {})) + TF(1180, 900, 2.2, sandwich519(t, 1, {})) + chipA(t, MK("abottle") - .1, 960, 220, "YOUR WATER BOTTLE AND LUNCH?", 44, P.sun)),
  AS(gapCut("a102c", "a102d"), "CU", ["basil", "bottle"], "CLOSE-UP: Basil (his water bottle and sandwich in a round panel): My blood carries water and digested food too. I need them. I was wrong.",
    (t) => cuWith(t, "basil", "a102d", { g0: "#1E4A3A", g1: "#2E6A54", seed: 437, pic: (t, px, py, r) => picBg("#EAF8EE")(t, px, py, r) + TF(px - 80, py + 130, 1, bottle519(t, 220, {})) + TF(px + 100, py + 130, 1.3, sandwich519(t, 1, {})), pbg: "#EAF8EE", pre: "thinking", post: "oops",
      over: (t, px, py, r) => chipS(t, MK("aneed") - .1, px, py + r + 50, "I NEED THEM", 46) })),
  AS(gapCut("a102d", "a103"), "WIDE", ["score", "pip"], "WIDE: the score: YOU +1, Pip +1",
    (t) => bg("stage") + stageCast("basil", 480, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400), 0),
  AS(gapCut("a103", "a104"), "CU", ["momo", "card-2"], "CLOSE-UP: Momo: Ooh. Oxygen, not air. Got it. (card 2's picture beside her)",
    (t) => softGround("#2A4A7A", "#3E64A0", 441) + TF(1450, 720, .62, x2fixCard(t, 2)) + stageCast("momo", 620, 1420, 1150, t, { look: 2, poses: act("a104", "surprised", "cheer") }) + say("a104", 1080, 170, t, { maxW: 600 }), 0),
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   A short WIDE on the field: Basil on the bench drinking from his water bottle (GLUG!), his sandwich beside him, Pip and Momo cheering;
   then the MEDIUM: Basil close with his sandwich: "So THAT's how! Oxygen, digested food and water, all carried by the blood!". The props are
   held in his talking painting (the sit paintings), so his mouth moves while he holds them. */
function shotPayWide(t) { const a = MK("yta");
  return bg("field519") + TF(820, FIELD519.sy + 4, .8, sandwich519(t, 1, { bite: .35 }))
    + stageCast("basil", 560, SY19, 380, t, { poses: [[0, "sit"]], noreact: true, held: heldBottle519({ tilt: (tt) => eo(clamp((tt - a - .1) / .45)),   /* fix 12 Dec: tilt is 0..1 (it was 0..30, which threw the bottle off the screen) */ level: (tt) => .85 - .3 * clamp((tt - a - .4) / 1.2) }), look: 3, achieved: true })
    + stageCast("pip", 1480, 1040, 330, t, { flip: true, look: -3, achieved: true, poses: [[0, "surprised"], [a + .8, "cheer"]] }) + stageCast("momo", 1760, 1050, 350, t, { flip: true, look: -3, poses: [[0, "thinking"]] })
    + sfxWord(t, a + .3, 1000, 330, "GLUG!", { size: 64, d: 1.2, rot: -6 }) + LOGO(t); }
// the MEDIUM: Basil close at the bench with his sandwich, the bottle beside him, happy
function shotPayoff(t) { const c = [700, 820], z = 1.7, sp = [700, 980], W = (x) => sp[0] + (x - c[0]) * z;
  return stageBG("field519", c, z, sp, { blur: 3 }) + TF(W(1000), 980 + 6, z, bottle519(t, 200, { level: .55 }))
    + stageCast("basil", 640, 1000, 700, t, { look: 2, achieved: true, poses: [[0, "sit"]], held: heldSandwich519({ bite: (tt) => tt > LB("y101") + .3 ? .6 : .35 }) })
    + say("y101", 1300, 230, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "bench-lunch"], scene: "payoff", label: "WIDE (the payoff): the field: Basil on the bench drinking his water (GLUG!), his half-eaten sandwich beside him; Pip and Momo cheering", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "lunch"], scene: "payoff", label: "MEDIUM (the payoff): Basil close with his sandwich, the bottle beside him: So THAT's how! Oxygen, digested food and water, all carried by the blood!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before): card 1 Pip (z104: "is it about the size of my fist?": he asked about the heart), card 2 Basil (r102: "Red walls. A red river.":
   he discovered the blood's river from the lungs), card 3 Momo (r106: "We are at a leg muscle!": she saw the blood pumped to the body), card
   4 Pip (r108: "round and round!": he got the way back). */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [2, 3, 8, 9, 10, 12], bgc: "#2A4A6A", size: 52, others: ["momo", "basil"], set: "bodycs" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [2, 3, 4, 5, 6, 7], bgc: "#6A3A7A", size: 60, others: ["pip", "momo"], set: "ridewide" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [3, 4, 5, 6, 8, 9, 10, 11, 12], bgc: "#2A5A4A", size: 50, others: ["pip", "basil"], set: "tube" },
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [7, 8, 9, 10, 11], bgc: "#7A4A1E", size: 56, others: ["momo", "basil"], set: "loop" }];
const MSFOOT = "Primary 5 Science · Systems · Respiratory and Circulatory Systems: the circulatory system";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "bodycs" ? shotBodyCS(t, { bare: 1 })
  : m.set === "ridewide" ? bg("daystage") + `<rect x="${BW19.x - 300}" y="${BW19.y - 30}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(BW19.x, BW19.y - 20, BW19.k, body519(t, { lungs: 1, lit: { heart: 1, vessels: 1 }, flow: 1 }))
  : m.set === "tube" ? rideTube519(t, { speed: 3 })
  : softGround("#FFF6E4", "#FFFFFF", 461) + TF(1100, 560, 1, loop519(t, {}));
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "ride", "ride", "ride"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_heart", "hk_digested_food"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#5A1428"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#F0607A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_circulatory_system", "hk_blood_vessels"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 230, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1480, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1730, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (TheOneApp spelling list 19: blood,
   heart, digested food, circulatory system, blood vessels, pumps), spelt the same. Each pops in the order first said: BLOOD (o001, Basil's
   cold-open line, on the first frame), HEART (h005, Heart's "what is your heart pumping?", on the welcome wide), DIGESTED FOOD (l103, on the
   three cards), CIRCULATORY SYSTEM and BLOOD VESSELS (z101f, v2) on the body outline, PUMPS (z103i, v2) on the heart close; the
   read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space
   free (o.at), never over a face, never in the shelf corner, with the chime. */
[["BLOOD", "kwblood", { at: [1150, 700], size: 110 }], ["HEART", "kwheart", { at: [1100, 280], size: 110 }], ["DIGESTED FOOD", "kwdf", { at: [960, 950], size: 80 }],
 ["CIRCULATORY SYSTEM", "kwcs", { at: [1280, 930], size: 70 }], ["BLOOD VESSELS", "kwbv", { at: [1300, 600], size: 78 }], ["PUMPS", "kwpumps", { at: [1460, 975], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_blood", "hk_heart", "hk_digested_food", "hk_circulatory_system", "hk_blood_vessels", "hk_pumps");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 210, gap: 110, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
