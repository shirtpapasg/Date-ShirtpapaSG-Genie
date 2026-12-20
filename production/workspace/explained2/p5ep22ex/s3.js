// s3.js v2 (P5 EP22 Explained v2, the Socratic rewrite, 20 Dec 2026): the side by side, the spot, the answer and SAFE HANDS shot lists
// rewritten for the v2 lines (every buddy line a close-up with a round picture or a host beside an insert); the art as v1. v1 header:
// s3.js: P5 EP22 Explained: SIDE BY SIDE (two bench circuits, the same parts: the left one closed (lit, dashes moving), the right one with a
// clip lifted (dark, no dashes), each joined by a plain line to its label; the closed circuit big, red-traced all the way round (CLOSED CIRCUIT
// pops); card 1 (Basil); the open circuit big: the clip lifts, the gap circled in red, every dash stops at once (OPEN CIRCUIT pops); the lever
// switch: open (CLICK!, dark), closed (CLICK!, lit); Momo flicks a big switch: click, on! click, off!; card 2 (Momo)), SPOT THE MISTAKE (Pip's
// MY NOTES easel, THREE statements, the mistake on LINE 1: "In an open circuit, electricity flows up to the gap and turns back."; SPOT THE
// MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "flows up to the gap and turns back." struck through in red, "In an
// open circuit, no electricity flows at all." in green under it, the turning-back arrows wiped away; Pip shy through the fix (his mouth still
// moves on his own line: no keepPose on a speaker); Momo reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's
// mistake), THE ANSWER (card 3 lights: THE ANSWER; the lamp's bulb holder close: the loose wire, the gap circled (OPEN); pushed home (CLICK!),
// the dashes run, the lamp glows (CLOSED); the score (YOU +1, Pip +1); Momo: the bulb never used it up), card 3 (Momo), SAFE HANDS (the yellow
// SAFE HANDS badge: BATTERIES ONLY with a tick, a wall socket with a cross, NEVER TOUCH; Basil, serious: a glass of water kept far from the
// bench), THE PAYOFF (back in the living room: Momo twists the loose torch cap tight (CLICK!) and it shines (GLOW!)), the MARK SENTENCE cards
// (3), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 30: two circuits side by side on a cream ground, the same parts (left lit, right with a clip lifted); o.names (s112g): CLOSED CIRCUIT and
// OPEN CIRCUIT joined to them by plain lines
const SB = [[500, 520], [1420, 520]], SBK = .66;
function shotSide(t, o = {}) { const s = plainBackdrop({ c0: "#FFF8EA", c1: "#EAD8B8" }) + TF(SB[0][0], SB[0][1], SBK, benchCircuit522(t, {})) + TF(SB[1][0], SB[1][1], SBK, benchCircuit522(t, { lift: 1 }));
  if (o.bare) return s;
  if (o.names) return s + LAB(leadA(t, SCN.side.t0, 500, 900, 500, 750)) + chipA(t, SCN.side.t0, 500, 950, "CLOSED CIRCUIT", 46, "#fff", "#1F6A36")
    + LAB(leadA(t, MK("kwoc") + 2.4, 1420, 900, 1420, 750)) + chipA(t, MK("kwoc") + 2.4, 1420, 950, "OPEN CIRCUIT", 46, "#fff", "#B5161B");
  return s + chipA(t, MK("sside") - .1, 960, 110, "SIDE BY SIDE", 46, P.sun) + chipA(t, MK("sfirst") - .1, 500, 950, "WHY IS THIS ONE LIT?", 42, "#fff", "#1F6A36"); }
// 31: the closed circuit big on a deep green ground, red-traced all the way round as Momo follows it, dashes moving, the bulb lit: NO GAPS,
// CURRENT FLOWS, BULB LIGHTS UP; o.big (s111f): framed closer, no labels (CLOSED CIRCUIT pops)
const CBX522 = { x: 900, y: 540, k: 1.0 };   /* clear of the key-word shelf (six pills by now) and of Basil at the left */
function shotClosed(t, o = {}) { const r = clamp((t - LA("s111d") + .2) / 1.4), C = o.big ? { x: 860, y: 520, k: 1.12 } : CBX522;
  const s = softGround(o.big ? "#164A30" : "#1E5A3A", o.big ? "#22603E" : "#2E7A52", o.big ? 313 : 311) + TF(C.x, C.y, C.k, benchCircuit522(t, {})) + LAB(TF(C.x, C.y, C.k, redTrace(pl522(circPath522({}).loop), o.big ? 1 : r, 8))) + TF(C.x, C.y, C.k, dashes522(t, circPath522({}).loop, { a: 1, v: 150 }));   /* fix 12 Dec: the flow dashes stay on top of the red trace */
  if (o.big || o.bare) return s;
  return s + chipA(t, MK("sgaps") - .1, 1680, 600, "NO GAPS", 50, P.sun) + chipA(t, MK("sflows") - .1, 1680, 730, "CURRENT FLOWS", 40, "#fff", "#1F6A36") + chipA(t, MK("slit") - .1, 1680, 860, "BULB LIGHTS UP", 40, "#fff", "#8A5A1E"); }
// 34: the open circuit big on a deep red ground: the clip lifts as Heart says "lift" (every dash stops at once, the bulb dark); (s112f) the
// gap circled in red: A GAP, BULB STAYS DARK
const OB = { x: 860, y: 560, k: 1.0 };   /* clear of the key-word shelf */
function shotOpen(t, o = {}) { const lift = clamp((t - MK("slift") + .1) / .4), g = [OB.x + (CIRC522.bulb[0] + 60 + 20) * OB.k, OB.y + (CIRC522.bulb[1] - 30) * OB.k], r = clamp((t - MK("sgap") + .1) / .6);
  const s = softGround("#5A1E24", "#7A2E36", 341) + TF(OB.x, OB.y, OB.k, benchCircuit522(t, { lift }));
  if (o.bare) return s;
  return s + LAB(redTrace(ringTrace(g[0], g[1], 90), r, 9)) + chipA(t, MK("sgap") - .1, 300, 160, "A GAP", 54, P.sun) + chipA(t, MK("sdark") - .1, 330, 960, "BULB STAYS DARK", 42, "#fff", "#2E2E36"); }
// 35: the lever switch close on a warm gold ground, in a small circuit with a bulb: SWITCH (s113); (s113f, Basil the host) open on "opens"
// (CLICK!, dark), closed on "closes" (CLICK!, lit): OPENS AND CLOSES THE GAP
const SWC = { x: 1010, y: 600, k: 1.1 };
function shotSwitch(t) { const op = t < MK("swopen") - .1 ? 0 : t < MK("swclose") - .1 ? clamp((t - MK("swopen") + .1) / .2) : 1 - clamp((t - MK("swclose") + .1) / .2);
  return softGround("#FFE9B0", "#FFF6DA", 351) + TF(SWC.x, SWC.y, SWC.k, benchCircuit522(t, { sw: op, lt: { switch: .6 } }))
    + (t >= MK("swopen") - .1 ? sfxWord(t, MK("swopen") - .1, 1250, 200, "CLICK!", { size: 60, d: .9, rot: -6 }) : "") + (t >= MK("swclose") - .1 ? sfxWord(t, MK("swclose") - .1, 1250, 200, "CLICK!", { size: 60, d: .9, rot: 6 }) : "")
    + chipA(t, MK("sswitch") - .1, 420, 165, "SWITCH", 54, P.sun) + chipA(t, MK("spurp") - .1, 1010, 1010, "OPENS AND CLOSES THE GAP", 42, "#fff", "#7E5230"); }
// 36 CU: Momo (On! ... Off! ...), a big switch and a bulb in a round panel beside her (a deep teal ground); the switch closes on "On!", opens on
// "Off!"; Momo in her talking painting while she speaks
function shotMomoSwitch(t) { const on = t >= MK("click1") - .05 && t < MK("click2") - .05, op = on ? 0 : 1;
  return softGround("#0F4A5A", "#1E6A7A", 361) + roundPanel(1300, 640, 280, `<rect x="1020" y="360" width="560" height="560" fill="#FFF6E4"/>` + TF(1300, 650, .44, benchCircuit522(t, { board: false, sw: op })), "#FFF6E4", "ms522")   /* fix 12 Dec: the switch and the bulb in one loop with a battery (it was a switch and a bulb with no battery or wires) */
    + (t >= MK("click1") - .05 && t < MK("click1") + .9 ? sfxWord(t, MK("click1") - .05, 1660, 300, "CLICK!", { size: 54, d: .9, rot: -6 }) : "") + (t >= MK("click2") - .05 ? sfxWord(t, MK("click2") - .05, 1660, 300, "CLICK!", { size: 54, d: .9, rot: 6 }) : "")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: act(["s113d", "s113e"], "surprised", "cheer", "cheer") }) + say("s113d", 1000, 180, t, { maxW: 560 }) + say("s113e", 1000, 180, t, { maxW: 560 }); }
const openPic = (lift) => objPic((t) => benchCircuit522(t, { board: false, lift }), "#3A1E24", .4);
const SH_SIDE = () => [
  /* v2 SOCRATIC: the closed circuit (Basil's newer battery, tested by following the loop: s111-s111f), the open circuit (Pip's "turns back",
     tested by the dashes: s112-s112h), the switch (Basil's "makes electricity", tested by Momo's flicks: s113-s113h) */
  { t0: SCN.side.t0, kind: "INS", subj: ["two-circuits"], scene: "side", away: 1, label: "INSERT: side by side: two bench circuits, the same parts: the left one lit, the right one with a clip lifted, dark: SIDE BY SIDE; WHY IS THIS ONE LIT?", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s111", "s111b"), kind: "CU", subj: ["basil", "lit-circuit"], scene: "side", label: "CLOSE-UP: Basil (the lit circuit in a round panel): Its battery is newer. Obviously.",
    render: (t) => cuWith(t, "basil", "s111b", { g0: "#3A2A5A", g1: "#54407A", seed: 701, pic: loopPic({}), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("snewer") - .1, px, py - r - 50, "A NEWER BATTERY?", 44, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s111c", "s111d"), kind: "CU", subj: ["momo", "lit-circuit"], scene: "side", label: "CLOSE-UP: Momo (the lit circuit in a round panel, its loop traced): Ooh! No! Every clip is on tight. Not a single gap!",
    render: (t) => cuWith(t, "momo", "s111d", { side: "R", g0: "#1E5A3A", g1: "#2E7A52", seed: 703, pic: fullPic((t) => shotClosed(t, { bare: 1 }), 900, 540, .75), pbg: "#1E5A3A", pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("sgaps") - .1, px, py + r + 50, "NOT A SINGLE GAP!", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("s111d", "s111e"), kind: "INS", subj: ["closed-circuit", "basil"], scene: "side", label: "INSERT (Basil the host): the closed circuit, red-traced all the way round, dashes moving, the bulb lit: NO GAPS, CURRENT FLOWS, BULB LIGHTS UP",
    render: (t) => withHost(t, shotClosed(t), "basil", "s111e", 170, 1075, 320, { pre: "thinking", post: "arms_crossed", bx: 900, by: 130 }) + HUD(t) },
  { t0: gapCut("s111e", "s111f"), kind: "INS", subj: ["closed-circuit-big"], scene: "side", label: "INSERT: the closed circuit closer, traced, dashes moving, the bulb lit (CLOSED CIRCUIT pops)", render: (t) => shotClosed(t, { big: 1 }) + HUD(t) },
  ...msCard(0, MK("card1") + .05),
  { t0: gapCut("m101", "s112"), kind: "INS", subj: ["open-circuit"], scene: "side", label: "INSERT: the other circuit: one clip lifts, every dash stops at once, the bulb goes dark", render: (t) => shotOpen(t) + HUD(t) },
  { t0: gapCut("s112", "s112b"), kind: "CU", subj: ["pip", "open-circuit"], scene: "side", label: "CLOSE-UP: Pip (the open circuit in a round panel): Um... the electricity flows up to the gap, then turns back?",
    render: (t) => cuWith(t, "pip", "s112b", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 705, pic: openPic(1), pbg: "#3A1E24", pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("sturn") - .1, px, py - r - 50, "TURNS BACK?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s112c", "s112d"), kind: "CU", subj: ["momo", "open-circuit"], scene: "side", label: "CLOSE-UP: Momo (the open circuit, no dashes anywhere, in a round panel): Ooh! They all stopped at once! Everywhere, not just at the gap!",
    render: (t) => cuWith(t, "momo", "s112d", { side: "R", g0: "#5A1E24", g1: "#7A2E36", seed: 707, pic: openPic(1), pbg: "#3A1E24", pre: "surprised", post: "surprised", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("sstop") - .1, px, py + r + 50, "ALL STOPPED AT ONCE!", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("s112e", "s112f"), kind: "INS", subj: ["open-gap", "pip"], scene: "side", label: "INSERT (Pip the host): the open circuit: the gap circled in red: A GAP, BULB STAYS DARK",
    render: (t) => withHost(t, shotOpen(t), "pip", "s112f", 1790, 1075, 260, { flip: true, pre: "thinking", post: "cheer", bx: 1250, by: 150 }) + HUD(t) },
  { t0: gapCut("s112f", "s112g"), kind: "INS", subj: ["two-circuits-named"], scene: "side", away: 1, label: "INSERT: the two circuits side by side again: CLOSED CIRCUIT (lit) and OPEN CIRCUIT (a clip lifted, dark), joined by plain lines to their labels (OPEN CIRCUIT pops)", render: (t) => shotSide(t, { names: 1 }) + HUD(t) },
  { t0: kwCut("s112g", "s112h", "kwoc"), kind: "CU", subj: ["basil", "two-circuits"], scene: "side", label: "CLOSE-UP: Basil (the two circuits in a round panel): Hmm. Same battery as the lit one. So it was never the battery. It's the gap.",
    render: (t) => cuWith(t, "basil", "s112h", { g0: "#1E4A3A", g1: "#2E6A54", seed: 709, pic: fullPic((t) => shotSide(t, { bare: 1 }), 960, 520, .62), pbg: "#FFF8EA", pre: "oops", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("ssame") - .1, px, py + r + 10, "SAME BATTERY. IT'S THE GAP.", 38, P.sun) }) + HUD(t) },
  { t0: gapCut("s112h", "s113"), kind: "INS", subj: ["switch"], scene: "side", label: "INSERT: the lever switch in a small circuit: SWITCH", render: (t) => shotSwitch(t) + HUD(t) },
  { t0: gapCut("s113", "s113b"), kind: "CU", subj: ["basil", "switch"], scene: "side", label: "CLOSE-UP: Basil (the switch in a round panel): It makes the electricity. Flick it, and out it comes. Obviously.",
    render: (t) => cuWith(t, "basil", "s113b", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 711, pic: objPic((t) => switch522(t, {}), "#FFF6E4", 1.3, 60), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("smakes") - .1, px, py + r + 50, "MAKES ELECTRICITY?", 42, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s113c", "s113d"), kind: "CU", subj: ["momo", "switch"], scene: "side", label: "CLOSE-UP: Momo: On! The lever closes the gap, and the bulb lights up! Off! The lever opens the gap. Dark again! (a switch and a bulb in a round panel beside her: on, off)", render: (t) => shotMomoSwitch(t) + HUD(t) },
  { t0: gapCut("s113e", "s113f"), kind: "INS", subj: ["switch-gap", "basil"], scene: "side", label: "INSERT (Basil the host): the lever switch: open (a visible gap, the bulb off: CLICK!), closed (the bulb on: CLICK!): OPENS AND CLOSES THE GAP",
    render: (t) => withHost(t, shotSwitch(t), "basil", "s113f", 170, 1075, 320, { pre: "surprised", post: "arms_crossed", bx: 1010, by: 300 }) + HUD(t) },
  { t0: gapCut("s113f", "s113g"), kind: "CU", subj: ["momo", "lit-loop"], scene: "side", label: "CLOSE-UP: Momo (the switch on, the bulb lit, dashes flowing, in a round panel): Ooh! Electric current flows round the circuit, and the bulb lights up!",
    render: (t) => cuWith(t, "momo", "s113h", { side: "R", g0: "#2A4A7A", g1: "#3E5E9A", seed: 713, pic: loopPic({}), pbg: "#FFF6E4", pre: "thinking", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("scur") - .1, px, py + r + 50, "CURRENT FLOWS, THE BULB LIGHTS", 36, P.sun) }) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the living room soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("flat522", [wx, 640], 1.4, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP522(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "In an open circuit, electricity", "flows up to the gap and turns back."], ["2", "A closed circuit has no gaps,", "so the bulb lights up."], ["3", "A switch opens and closes", "a gap in a circuit."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM522}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 290, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM522, z = 40, row = (x, y, s, c = INK522, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const w0 = "flows up to the gap and turns back.", xb = -520 + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -190, "In an open circuit, electricity") + row(-520, -136, w0, "#8E86A8")
    + `<path d="M-526 -148 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, -10, "In an open circuit, no electricity", "#1F8A4C", 46) + row(-520, 60, "flows at all.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES in the living room; line 1 lights as he reads (in an open circuit, electricity flows up to the gap and turns back)",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelP522(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1350, 800, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a closed circuit has no gaps, so the bulb lights up), then line 3 lit (a switch opens and closes a gap in a circuit); Pip small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelP522(t, { lit: noteLit(t) })) + stageCast("pip", 1760, 1092, 290, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  /* v2 SOCRATIC: the fix is Basil's (n110), from the dashes in the side by side; Pip shy in his close-up after */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT (Basil the host): 'flows up to the gap and turns back.' struck through in red; 'In an open circuit, no electricity flows at all.' in green under it; the turning-back arrows wiped away; Basil says the fix", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y + 60, EZ.k * .94, easelP522(t, { lit: [0, 0, 0], ...fixState(t) })) + host("basil", 1740, 1080, 370, t, "n110", "pointing", "arms_crossed", { flip: true }) + say("n110", 1300, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("n110", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("pip", 640, 1430, 1120, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "basil", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (confident), Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(920, 820, .38, easelP522(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["current", "flow", "not", "light"], 960, 7)
      + stageCast("momo", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 902, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelP522(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: the lamp's bulb holder close on a dusky blue ground: THE BULB HOLDER; (a110c, Pip the host) the gap circled in red: A GAP, OPEN, NO CURRENT
const LH = { x: 900, y: 520, k: 1.0 };
function shotLoose(t, o = {}) { const r = clamp((t - MK("agap") + .1) / .6), g = [LH.x + HOLDER522.gap[0] * LH.k + 30, LH.y + HOLDER522.gap[1] * LH.k];
  const s = softGround("#1E2A5A", "#2E3E7A", 481) + TF(LH.x, LH.y, LH.k, lampHolder522(t, {}));
  if (o.bare) return s;
  return s + LAB(redTrace(ringTrace(g[0], g[1], 120), r, 9)) + chipA(t, MK("aholder") - .1, 900, 60, "THE BULB HOLDER", 44, "#fff", "#2FA88C")
    + chipA(t, MK("agap") - .1, 1620, 300, "A GAP", 52, P.sun) + chipA(t, MK("aopen") - .1, 1620, 460, "OPEN", 56, "#fff", "#B5161B") + chipA(t, MK("aflows") - .1, 1620, 610, "NO CURRENT", 44, "#fff", "#2E2E36"); }
// 49: the same holder on a warm gold ground (a closer framing): the wire pushed home as the shot opens (CLICK!), the dashes run, the lamp
// glows (GLOW!): CLOSED, THE LAMP LIGHTS UP (Basil the host)
const LH2 = { x: 960, y: 470, k: 1.2 };
const pushAt = () => gapCut("a110d", "a110e") + .25;
function shotPush(t) { const p = clamp((t - pushAt()) / .45), on = clamp((t - pushAt() - .4) / .4);
  return softGround("#FFE9B0", "#FFF6DA", 491) + TF(LH2.x, LH2.y, LH2.k, lampHolder522(t, { push: p, lit: on, flow: on }))
    + sfxWord(t, pushAt() + .35, 1560, 560, "CLICK!", { size: 66, d: 1.0, rot: -6 }) + sfxWord(t, MK("alit") - .1, 1480, 760, "GLOW!", { size: 80, d: 1.3, rot: 8 })
    + chipA(t, MK("aclosed") - .1, 1620, 230, "CLOSED", 56, "#fff", "#1F6A36") + chipA(t, MK("alit") - .1, 1560, 380, "THE LAMP LIGHTS UP", 40, P.sun); }
const SH_ANSWER = () => [
  /* v2 SOCRATIC: Heart points at the holder -> Momo (the loose wire) -> Pip (a gap: open, no current) -> Heart asks (push it back in) ->
     Basil (closed, it lights) -> the answer card; YOU +1, Pip +1; Momo: the bulb never used it up */
  { t0: SCN.answer.t0, kind: "INS", subj: ["holder"], scene: "answer", away: 1, label: "INSERT: the desk lamp's bulb holder close (Heart: look at its bulb holder): THE BULB HOLDER", render: (t) => shotLoose(t) + HUD(t) },
  { t0: gapCut("a110", "a110b"), kind: "CU", subj: ["momo", "holder"], scene: "answer", label: "CLOSE-UP: Momo (the bulb holder in a round panel): Ooh! A wire has come loose! It's not touching!",
    render: (t) => cuWith(t, "momo", "a110b", { g0: "#1E2A5A", g1: "#2E3E7A", seed: 901, pic: fullPic((t) => shotLoose(t, { bare: 1 }), 1080, 420, 1.15), pbg: "#1E2A5A", pre: "surprised", post: "surprised",
      over: (t, px, py, r) => chipS(t, MK("aloose") - .1, px - 150, py - r - 50, "A LOOSE WIRE!", 46, P.sun) }) + HUD(t) },
  { t0: gapCut("a110b", "a110c"), kind: "INS", subj: ["holder-gap", "pip"], scene: "answer", away: 1, label: "INSERT (Pip the host): the bulb holder: the gap circled in red: A GAP, OPEN, NO CURRENT",
    render: (t) => withHost(t, shotLoose(t), "pip", "a110c", 170, 1075, 300, { pre: "thinking", post: "cheer", bx: 1300, by: 820 }) + HUD(t) },
  { t0: gapCut("a110d", "a110e"), kind: "INS", subj: ["holder-fixed", "basil"], scene: "answer", away: 1, label: "INSERT (Basil the host): the wire pushed home (CLICK!), the dashes run round, the lamp glows (GLOW!): CLOSED, THE LAMP LIGHTS UP",
    render: (t) => withHost(t, shotPush(t), "basil", "a110e", 170, 1075, 330, { pre: "surprised", post: "cheer", bx: 960, by: 900 }) + HUD(t) },
  { t0: gapCut("a110e", "a111"), kind: "INS", subj: ["cards-answer"], scene: "answer", away: 1, label: "INSERT: the answer: card 3 (a gap somewhere) lights up: THE ANSWER",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a111", "a104"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 400, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo", "bulb"], scene: "answer", label: "CLOSE-UP: Momo: Ooh. The bulb never used it up. Got it. (oops before her line; a lit bulb in a round panel beside her)",
    render: (t) => softGround("#6A4A1A", "#8A6A2E", 541) + roundPanel(1300, 700, 250, `<rect x="1050" y="450" width="500" height="500" fill="#2E3350"/>` + TF(1300, 715, .82, miniLoop522(t, { lit: 1, flow: 1 })), "#2E3350", "mb522")   /* fix 12 Dec: the lit bulb in a closed loop */
      + stageCast("momo", 600, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "cheer"]] }) + say("a105", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- SAFE HANDS (EP22-EP28) ----------------------------------------------------------------
   A short beat after the answer (the README): the yellow SAFE HANDS badge (a warning triangle; BATTERIES ONLY with a tick; a wall socket drawn
   plainly with a cross, NEVER TOUCH: nobody near it); v2: Heart asks, Pip says the rule (a close-up, the badge beside him); then Basil,
   serious, with a glass of water kept far from a bench circuit. */
// fix 12 Dec: the badge is already growing at the cut and its two panels fill in with it (it sat empty for about 2 s)
function shotBadge(t) { const s0 = SCN.safe.t0, a = clamp((t - s0 + .1) / .25), b = clamp((t - s0 - .1) / .25);   /* both panels in at the cut, never a blank badge */
  return softGround("#2B2147", "#3E3266", 551) + TF(960, 560, spring(t, s0 - .2, .45) * .95, safeBadge522(t, { a, b })); }
function shotWater(t) { return softGround("#1E4A6A", "#2E6A8A", 561) + TF(1150, 860, .42, benchCircuit522(t, {})) + TF(1720, 1000, 1.1, glass522(1, t))
    + `<path d="M1420 960 H1640" stroke="#fff" stroke-width="8" stroke-dasharray="20 16" stroke-linecap="round"/>` + chipA(t, MK("fwater") - .1, 1540, 560, "KEEP WATER AWAY", 44, P.sun)
    + stageCast("basil", 580, 1430, 1100, t, { look: 2, poses: [[0, "thinking"], [LA("f102") - .15, "sit"], [LB("f102") + .15, "arms_crossed"]] }) + say("f102", 900, 190, t, { maxW: 560 }); }
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-badge"], scene: "safe", away: 1, label: "INSERT: the yellow SAFE HANDS badge: a battery circuit with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER TOUCH)", render: (t) => shotBadge(t) + LOGO(t) },
  { t0: gapCut("f110", "f110b"), kind: "CU", subj: ["pip", "safe-badge"], scene: "safe", label: "CLOSE-UP: Pip (the SAFE HANDS badge in a round panel): Um... batteries only. Never the sockets at home!",
    render: (t) => cuWith(t, "pip", "f110b", { side: "R", g0: "#2B2147", g1: "#3E3266", seed: 951, pic: fullPic(shotBadge, 960, 560, .62), pbg: "#2B2147", pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("fbat") - .1, px, py + r + 50, "BATTERIES ONLY", 40, "#fff", "#1F6A36") + chipS(t, MK("fsock") - .1, px, py + r + 140, "NEVER THE SOCKETS", 40, "#fff", "#B5161B") }) + LOGO(t) },
  { t0: gapCut("f110b", "f102"), kind: "CU", subj: ["basil", "water"], scene: "safe", label: "CLOSE-UP: Basil, serious: And water and electricity do not mix. Ever. (a glass of water kept far from a bench circuit)", render: (t) => shotWater(t) + LOGO(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   A short WIDE back in the living room (a cut: no walk or run poses): Momo by the coffee table with the dark torch (its cap loose), Pip and
   Basil watching. Then the MEDIUM: Momo close: "So THAT's how! The cap was loose. Twist it tight, close the gap. Light!": on "twist" the cap
   turns tight (CLICK!), on "Light!" the torch shines (GLOW!). The torch is held in her talking painting (the sit paintings), so her mouth moves. */
const capGap = (t) => 1 - clamp((t - MK("ytwist") + .1) / .5), capTwist = (t) => clamp((t - MK("ytwist") + .1) / .6), torchOn = (t) => clamp((t - MK("ylight") + .05) / .25);
const TORCH_PAY = heldTorch522({ gap: capGap, twist: capTwist, on: torchOn });
function shotPayWide(t) { const c = [1100, 700], z = 1.1, sp = [960, 600], [mx, my] = W2S(c, z, sp, ...KIT522.momo);
  return flat(c, z, sp) + stageCast("momo", mx + 40, my, 500, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: TORCH_DARK, jump: [[SCN.payoff.t0 + .5, 10]] })
    + stageCast("pip", 1380, 1070, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1680, 1075, 420, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + LOGO(t); }
function shotPayoff(t) { const c = [700, 760], z = 1.8, sp = [800, 700], [mx, my] = W2S(c, z, sp, ...KIT522.momo);
  return flat(c, z, sp, { blur: 2 }) + `<rect width="1920" height="1080" fill="#1E1638" opacity="${n2(.25 * (1 - torchOn(t)))}"/>` + stageCast("momo", mx, my, 980, t, { look: 3, noreact: true, achieved: true, poses: [[0, "sit"]], held: TORCH_PAY })
    + sfxWord(t, MK("ytwist") + .3, 1500, 760, "CLICK!", { size: 60, d: 1.0, rot: -6 }) + sfxWord(t, MK("ylight") + .1, 1560, 420, "GLOW!", { size: 84, d: 1.4, rot: 8 })
    + chipA(t, MK("ygap") - .1, 1500, 960, "GAP CLOSED", 50, P.sun) + say("y101", 1250, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "room"], scene: "payoff", label: "WIDE (the payoff): back in the living room by the emergency kit: Momo with the dark torch, Pip and Basil watching", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "torch"], scene: "payoff", label: "MEDIUM (the payoff): Momo twists the torch cap tight (CLICK!) and it shines (GLOW!): So THAT's how! The cap was loose. Twist it tight, close the gap. Light!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in
   the beat just before; the script's draft had Basil read all three): card 1 Basil (v2: s111e "No gaps, so the current flows all the way round,
   and the bulb lights.": he guessed a newer battery); card 2 Momo (s113h: she worked the switch); card 3 Momo (a105 "The bulb never used it
   up. Got it.": her pick was wrong). */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [1, 2, 3, 4, 5, 6, 7], bgc: "#1E5A4A", size: 56, others: ["pip", "momo"], set: "room" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [0, 1, 2, 7, 8, 9, 10], bgc: "#2A4A7A", size: 52, others: ["pip", "basil"], set: "copper" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [1, 2, 4, 5], bgc: "#6A3A2A", size: 60, others: ["pip", "basil"], set: "lamp" }];
const MSFOOT = "Primary 5 Science · Systems · Electrical Systems: closed and open circuits";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "room" ? stageBG("flat522", [1100, 600], 1.2, [960, 540]) : m.set === "copper" ? rideWire522(t, {}) : softGround("#E6DCF4", "#FFFFFF", 571) + studyTable(820, 830, 1200) + TF(820, 830, 1.25, deskLamp522(t, { lit: 1 }));
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 + .3) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - .15, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] , jump: kwHops(0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] , jump: kwHops(2) }) + logo(t) },
  { t0: gapCut("uk_electric_circuit", "hk_battery"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (2, 3)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] , jump: kwHops(1) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] , jump: kwHops(2) }) + logo(t) },
  { t0: gapCut("uk_switch", "hk_filament"), kind: "MED", subj: ["kw-2b", "momo", "pip"], scene: "kwrecap", label: "MEDIUM: Momo and Pip read along (4, 5)",   /* EP22: seven words, so four read-along shots (each under 10 s) */
    render: (t) => `<rect width="1920" height="1080" fill="#7A3E9D"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(-t * 7)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#C99BEA"/>`).join("")}</g>`
      + stageCast("momo", 300, 1230, 520, t, { poses: [[0, "sit"]], look: 3 , jump: kwHops(0) }) + stageCast("pip", 1620, 1230, 500, t, { flip: true, poses: [[0, "sit"]], look: -3 , jump: kwHops(1) }) + logo(t) },
  { t0: gapCut("uk_closed_circuit", "hk_electric_current"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (6, 7, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], look: 3 , jump: kwHops(0) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 , jump: kwHops(1) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 , jump: kwHops(2) })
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
// fix 12 Dec: the read-along buddies hop on each chanted word (staggered), so nobody holds one still pose through the read-along
const kwHops = (k) => TL.order.filter((id) => /^uk_/.test(id)).map((id, i) => [TL.lines[id].t + .05 + .12 * k, 12]);
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };


/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the seven key words of the script (the P5 spelling list 22: electric
   circuit, battery, switch, filament, closed circuit, electric current, open circuit), spelt the same. Each pops in the order first SHOWN (the
   script's shelf note): BATTERY and SWITCH (l102, on the desk lamp), ELECTRIC CIRCUIT (z101, the parts), FILAMENT (z106), ELECTRIC CURRENT (r105),
   CLOSED CIRCUIT (s102), OPEN CIRCUIT (s103); the read-along (script.py KEYWORDS) reads the script's order (electric circuit first), and the
   pills line up in the order Heart reads them (lib.js). KWLINE[i] = the read line of KW[i]. Each pops where the shot keeps a space free (o.at),
   never over a face, never in the shelf corner, with the chime. */
[["BATTERY", "kwbat", { at: [1180, 160], size: 96 }], ["SWITCH", "kwsw", { at: [480, 260], size: 100 }], ["ELECTRIC CIRCUIT", "kwec", { at: [960, 600], size: 80 }],
 ["FILAMENT", "kwfil", { at: [1440, 560], size: 96 }], ["ELECTRIC CURRENT", "kwcur", { at: [960, 590], size: 80 }], ["CLOSED CIRCUIT", "kwcc", { at: [800, 950], size: 72 }], ["OPEN CIRCUIT", "kwoc", { at: [960, 140], size: 76 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_battery", "hk_switch", "hk_electric_circuit", "hk_filament", "hk_electric_current", "hk_closed_circuit", "hk_open_circuit");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 165, gap: 98, max: 1.4 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};

