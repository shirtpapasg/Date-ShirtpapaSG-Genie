// s3.js: P6 EP6 Explained: SIDE BY SIDE (the packed train and the empty train side by side at the same speed: SIDE BY SIDE, SAME SPEED,
// DIFFERENT MASS; the packed train close, passengers at every window: MORE MASS; two KINETIC ENERGY bars, the packed train's taller, red-traced;
// Pip: so the empty train has less?; Momo: like a bowling ball and a football!; the bowling lane: the ball and the football roll at the same
// speed, the bowling ball knocks down every pin (CRASH!), the football two: MORE MASS, KNOCKS DOWN MORE PINS), card 4 (Pip), SPOT THE MISTAKE
// (Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "Only big things like trains have kinetic energy, not a
// little rolling marble."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "Only big things like trains" and
// "not a little rolling marble" struck through in red, "All moving objects have kinetic energy, even a marble." in green under it; Momo shy
// through the fix (her mouth still moves on her own line: no keepPose on a speaker); Basil reads the cream MARK SENTENCE strip; YOU +1, the
// buddies nothing on a buddy's mistake), THE ANSWER (card 1 lights: THE ANSWER; the trains and their bars again: SAME SPEED, MORE MASS, MORE
// KINETIC ENERGY; the packed train and the empty train braking from the same speed, the packed one's brake line longer: MORE BRAKING TO STOP;
// the trio on the platform: SPEED, MASS; the score (YOU +1, Momo +1); Basil: mass matters too), THE PAYOFF (the same void deck: Basil lifts
// the ruler, both trucks roll down at the same speed, the full one knocks its cup much further (CRASH!): "So THAT's how! Same speed, more
// mass, more kinetic energy. The full truck wins!"), the MARK SENTENCE cards (4), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* fix pass (12 Dec, teacher: "no buddy ever frozen"): a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance (the lean
   eases one way and back) and a small nod-hop every 2-3 s at a time of its own. Spread into a stageCast's options: { ...idleBud606(t, 3, -2) } */
const idleBud606 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: a pale mint ground: the two trains side by side at the same speed: SIDE BY SIDE, SAME SPEED, DIFFERENT MASS
function shotSide(t) { const u = clamp((t - SCN.side.t0) / 5);
  return softGround("#E2F6EA", "#FFFFFF", 321) + twoTrains(t, { u: .15 + .7 * u }) + chipA(t, MK("sside") - .1, 960, 160, "SIDE BY SIDE", 50, P.sun)
    + chipA(t, MK("ssame") - .1, 420, 720, "SAME SPEED", 44, "#fff", "#1F7FB0") + chipA(t, MK("smass") - .1, 1480, 720, "DIFFERENT MASS", 44, "#fff", "#D9452B"); }
// 33: a warm cream ground: the packed train close (one car, passengers at every window): MORE MASS, ALL THOSE PASSENGERS
/* fix pass 12 Dec (audit: still): the packed train rolls slowly along, riding a little on its springs */
function shotPacked(t) { const g = t - gapCut("s101", "s102"); return softGround("#FFEBD0", "#FFFFFF", 331) + `<rect x="0" y="880" width="1920" height="22" fill="#8E97A4"/><path d="M0 880 H1920" stroke="#E8EDF2" stroke-width="4"/>`
    + TF(1300 + 55 * g, 880 + 2.5 * Math.sin(t * 11), .95, train606(t, { cars: 2, pax: 1, rot: (1300 + 55 * g) * 1.6 }))
    + chipA(t, MK("smore") - .1, 960, 160, "MORE MASS", 56, "#fff", "#D9452B") + chipA(t, MK("spass") - .1, 1000, 990, "ALL THOSE PASSENGERS ON BOARD", 42, P.sun); }
// 34: a deep navy ground: two KINETIC ENERGY bars, THE PACKED TRAIN's taller (red-traced), THE EMPTY TRAIN's shorter; a small train under each
function shotBars(t, o = {}) { const g = o.all ? 1 : clamp((t - LA("s103") + .2) / 1.2), r = o.all ? 0 : clamp((t - MK("sbar") + .05) / .6), bx = [700, 1220], fill = [.88 * eo(g), .38 * eo(g)];
  let s = softGround(o.bgc || "#1A2350", o.bgc2 || "#2A3570", o.seed || 341);
  /* fix pass 12 Dec (audit, must: MORE KINETIC ENERGY sat beside the EMPTY train's bar): the chip now sits on top of the PACKED bar; the bars
     no longer go still: the packed bar glows and breathes, each little train's sleepers run under it */
  s += OP(g * (.35 + .2 * Math.sin(t * 3.2)), `<rect x="${bx[0] - 80}" y="${n2(760 - 560 * fill[0] - 40)}" width="160" height="${n2(560 * fill[0] + 60)}" rx="40" fill="${P.sun}" opacity=".5" filter="url(#b4)"/>`);
  bx.forEach((x, i) => { s += TF(x, 760, 1, keBar606(t, { v: fill[i] * (1 + (i === 0 ? .012 * Math.sin(t * 3.2) : 0)), h: 560, label: false })) + TF(x + 110, 930, .22, train606(t, { cars: 1, pax: i === 0 ? 1 : 0, rot: t * 200, lines: .8 })) + `<rect x="${x - 120}" y="930" width="240" height="8" fill="#8E97A4"/>`
    + [...Array(5)].map((_, j) => `<rect x="${n2(x - 120 + ((j * 56 - t * 160) % 280 + 280) % 280)}" y="936" width="22" height="7" fill="#8A6A48"/>`).join("")
    + T(x, 1010, i === 0 ? "PACKED" : "EMPTY", 44, o.labc || "#fff", { ls: 2 }); });
  if (r > 0) s += LAB(redTrace(`M${bx[0] - 90} 140 H${bx[0] + 90} V780 H${bx[0] - 90}Z`, r, 9));
  return s + (o.all ? "" : chipA(t, MK("ske") - .1, bx[0], 92, "MORE KINETIC ENERGY", 40, P.sun) + chipA(t, LA("s103") + .2, 300, 260, "SAME SPEED", 44, "#fff", "#1F7FB0")); }
// 35 CU: Pip (thinking: so the empty train has less?), the empty train in a round panel beside him (a deep blue ground)
const trainPanel = (t, pax, x, y, r, bgc, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="${bgc}"/><rect x="${x - r}" y="${y + 80}" width="${2 * r}" height="12" fill="#8E97A4"/>` + TF(x + 300, y + 80, .42, train606(t, { cars: 2, pax, rot: t * 200, lines: .8 })), bgc, id);
function shotPipLess(t) { return softGround("#1E4A8A", "#3A6AB0", 351) + trainPanel(t, 0, 1360, 650, 280, "#E6F2FF", "pl606")
    + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "thinking"]] }) + say("s104", 1060, 170, t, { maxW: 540 }); }
// 36 CU: Momo (bright: a bowling ball and a football!), the two balls in a round panel beside her (a deep plum ground)
function shotMomoBalls(t) { const r = 260, x = 560, y = 640;
  return softGround("#5A2A5A", "#7A3E7A", 361) + roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#FFF0D8"/><rect x="${x - r}" y="${y + 90}" width="${2 * r}" height="${r}" fill="url(#e606Lane)"/>` + TF(x - 90, y + 10, 1, bowlBall606(80, t * 120)) + TF(x + 110, y + 20, 1, football606(70, t * 140)), "#FFF0D8", "mb606")
    + stageCast("momo", 1320, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 860, 170, t, { maxW: 560 }); }
// 37: the bowling lanes (their own ground): the ball and the football roll at the same speed; the bowling ball scatters every pin (CRASH!),
// the football knocks two: MORE MASS, KNOCKS DOWN MORE PINS
const bowlU = (t) => { const a = LA("s106"), k = MK("sknock") - .2; return t < k ? .62 * clamp((t - a) / (k - a)) : .62 + .38 * clamp((t - k) / 1.2); };
function shotBowl(t) { return `<rect width="1920" height="1080" fill="#3A2E4A"/><rect y="300" width="1920" height="20" fill="#5A4A6A"/><rect y="690" width="1920" height="20" fill="#5A4A6A"/>` + bowl606(t, { u: bowlU(t) })
    + sfxWord(t, MK("sknock") - .2 + .05, 1500, 230, "CRASH!", { size: 80, d: 1.3, rot: 8 })
    + chipA(t, MK("sbmass") - .1, 420, 150, "MORE MASS", 48, "#fff", "#2A3FB8") + chipA(t, MK("sknock") - .1, 900, 278, "KNOCKS DOWN MORE PINS", 44, P.sun) /* fix pass: by the bowling-ball lane */; }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-trains-side"], scene: "side", label: "INSERT: side by side: the packed train and the empty train at the same speed: SIDE BY SIDE, SAME SPEED, DIFFERENT MASS", away: 1, render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["packed-train"], scene: "side", label: "INSERT: the packed train close, passengers at every window: MORE MASS, ALL THOSE PASSENGERS ON BOARD", away: 1, render: (t) => shotPacked(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["ke-bars"], scene: "side", label: "INSERT: two KINETIC ENERGY bars: the packed train's taller (red-traced), the empty train's shorter: SAME SPEED, MORE KINETIC ENERGY", away: 1, render: (t) => shotBars(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["pip", "empty-train"], scene: "side", label: "CLOSE-UP: Pip: Um... so the empty train has less, at the same speed? (thinking; the empty train in a round panel)", render: (t) => shotPipLess(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo", "balls"], scene: "side", label: "CLOSE-UP: Momo: Like a bowling ball and a football, rolling at the same speed! (pointing; the two balls in a round panel)", render: (t) => shotMomoBalls(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["bowling"], scene: "side", label: "INSERT: the bowling lanes: a bowling ball and a football roll at the same speed; the bowling ball knocks down every pin (CRASH!), the football two: MORE MASS, KNOCKS DOWN MORE PINS", away: 1, render: (t) => shotBowl(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .9), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the void deck soft behind the easel shots
const spotBG = (t, wx = 900) => deck([wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM606(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "A moving object has kinetic energy.", ""], ["2", "Only big things like trains have kinetic", "energy, not a little rolling marble."], ["3", "A faster train has more kinetic energy.", ""]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM606}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#E36A12", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150 + (i === 2 ? 20 : 0);
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#E36A12"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM606, z = 38, row = (x, y, s, c = INK606, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const w0 = "Only big things like trains", xb = -530 + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-530, -150, w0, "#8E86A8") + row(xb, -150, " have kinetic", INK606)
    + `<path d="M-536 -162 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-530, -20, "All moving objects have", "#1F8A4C", 48) + row(-530, 50, "kinetic energy, even a marble.", "#1F8A4C", 48) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES in the void deck; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelM606(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1350, 800, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (only big things like trains have kinetic energy, not a little rolling marble; the doodle: a marble rolling), then line 3 lit (a faster train has more kinetic energy); Momo small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelM606(t, { lit: noteLit(t) })) /* fix pass: slow push-in on the easel; Momo fully in frame, idling */ + stageCast("momo", 1735, 1058, 290, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 8, -3) }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'Only big things like trains' and 'not a little rolling marble' struck through in red; 'All moving objects have kinetic energy, even a marble.' in green under it; Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM606(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1735, 1058, 290, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 9, -3) }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#2A2A6A", "#3E3E8A", 431) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("momo", 620, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "momo", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (confident), Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelM606(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["kinetic", "energy", "speed", "mass"], 960, 7)
      + stageCast("basil", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1420, 900, 290, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 4, -3) }) + stageCast("momo", 1740, 902, 300, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 6, -3) })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelM606(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 390, t, { poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 2, 3) }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 5, -3) }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 7, -3) })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 47: a pale ground: the two bars again with their trains: SAME SPEED, MORE MASS, MORE KINETIC ENERGY
function shotAnsBars(t) { return shotBars(t, { all: 1, bgc: "#EAF6DC", bgc2: "#FFFFFF", seed: 471, labc: P.ink })
    + chipA(t, MK("asame") - .1, 300, 260, "SAME SPEED", 44, "#fff", "#1F7FB0") + chipA(t, MK("amass") - .1, 300, 380, "MORE MASS", 44, "#fff", "#D9452B") + chipA(t, MK("ake") - .1, 700, 92, "MORE KINETIC ENERGY", 40, P.sun); }   /* fix pass (must): on top of the PACKED bar */
// 48: a light steel ground: the packed train and the empty train braking from the same speed; the packed one's brake line longer
function shotBrake(t) { const u = clamp((t - LA("a103") + .2) / (LB("a103") - LA("a103") + .6));
  return softGround("#DCE6F0", "#FFFFFF", 481) + brake606(t, { u }) + T(1560, 500, "PACKED", 40, INK606, { a: "start", ls: 2 }) + T(1560, 890, "EMPTY", 40, INK606, { a: "start", ls: 2 })
    + chipA(t, MK("abrake") - .1, 960, 150, "MORE BRAKING TO STOP", 48, P.sun); }
// 49 WIDE: the trio on the platform (the train standing behind): SPEED + MASS
function shotRemember(t) { return plat() + trainOnTrack(t, 1900, { rot: 0, pax: .3 }) + trio(t, [560, 960, 1360], 380, { bp: [[0, "thinking"]], mp: [[0, "cheer"]], pp: [[0, "sit"]], bo: { flip: false }, po: { flip: true, look: -3 } })
    + chipA(t, MK("aspeed") - .1, 760, 300, "SPEED", 56, "#fff", "#1F7FB0") + chipA(t, MK("amass2") - .1, 1160, 300, "MASS", 56, "#fff", "#D9452B"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (the packed train) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 1 ? 1.6 : 1), shine: (n) => n === 1 ? ((t - MK("a1") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["ke-bars-answer"], scene: "answer", label: "INSERT: the two KINETIC ENERGY bars again with their trains: SAME SPEED, MORE MASS, MORE KINETIC ENERGY", away: 1, render: (t) => shotAnsBars(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["braking"], scene: "answer", label: "INSERT: the packed train and the empty train braking from the same speed; the packed one's brake line longer: MORE BRAKING TO STOP", render: (t) => shotBrake(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["pip", "momo", "basil", "platform"], scene: "answer", label: "WIDE: the trio on the platform: kinetic energy depends on SPEED and MASS", render: (t) => shotRemember(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + coin(t, MK("coin"), 860, 420) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["basil", "full-truck"], scene: "answer", label: "CLOSE-UP: Basil: Hmm. Mass matters too. Noted. (oops before his line, then a small smile; the full truck in a round panel beside him)",
    render: (t) => softGround("#4A2E1E", "#6A4632", 521) + truckPanel(t, true, 1330, 660, 270, "#FFF0D8", "bt606")
      + stageCast("basil", 650, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a106") - .15, "sit"], [LB("a106") + .15, "sit"]] }) + say("a106", 1060, 170, t, { maxW: 560 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same void deck, the same props (a cut: no walk or run poses): Basil lifts the ruler (the gate swings up), both trucks roll down at the
   same speed; the full truck knocks its cup much further (CRASH!) than the empty one; Pip and Momo watching. Then the MEDIUM: Basil by the
   ramp, the full truck and its cup far along: "So THAT's how! Same speed, more mass, more kinetic energy. The full truck wins!". */
const GO = () => MK("yta") + .45;
const payRamp = (t) => ({ go: GO(), gate: clamp((t - MK("yta")) / .4) });
const HIT606 = () => { const L = RAMPL606, tr = Math.sqrt(2 * L / 720), vf = 720 * tr, xc = RAMP606.cup - TRUCKH606 - (RAMP606.foot[0] + 70); return GO() + tr + xc / vf; };
function shotPayWide(t) { const h = HIT606();
  return deckWide(t, { ramp: payRamp(t), bp: [[0, "pointing"], [h + .3, "cheer"]], pp: [[0, "surprised"], [h + .4, "cheer"]], mp: [[0, "surprised"]] })
    + sfxWord(t, GO() + .1, 760, 520, "ROLL!", { size: 56, d: 1.0, rot: -6 }) + sfxWord(t, h, 1250, 560, "CRASH!", { size: 78, d: 1.4, rot: 8 }) + LOGO(t); }
const PAYC = [800, 880], PAYZ = 1.25, PAYS = [900, 640];
function shotPayoff(t) { const [bx, by] = W2S(PAYC, PAYZ, PAYS, ...BAS);
  return deck(PAYC, PAYZ, PAYS, { blur: 2 }) + rampProps(PAYC, PAYZ, PAYS, t, payRamp(t)) + stageCast("basil", bx + 20, by, 380 * PAYZ, t, { look: 3, noreact: true, achieved: true, poses: [[0, "sit"]] })
    + chipA(t, MK("yspeed") - .1, 1480, 260, "SAME SPEED", 44, "#fff", "#1F7FB0") + chipA(t, MK("ymass") - .05, 1480, 360, "MORE MASS", 44, "#fff", "#D9452B") + chipA(t, MK("yke") - .05, 1480, 460, "MORE KINETIC ENERGY", 40, P.sun)
    + say("y101", 1300, 170, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "ramp"], scene: "payoff", label: "WIDE (the payoff): the void deck: Basil lifts the ruler; both trucks roll down at the same speed (ROLL!); the full truck knocks its cup much further (CRASH!) than the empty one; Pip and Momo watching", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "ramp"], scene: "payoff", label: "MEDIUM (the payoff): Basil by the ramp, the full truck and its cup far along: So THAT's how! Same speed, more mass, more kinetic energy. The full truck wins!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in
   the beat just before; the script's draft and the README rotation had Pip read all four): card 1 Pip (no buddy speaks between the pick and
   card 1, so the episode's reader keeps it: his pick, "lighter things zoom", is where his learning about energy starts); card 2 Pip (he asked
   it: "and a train standing at the station?"); card 3 Momo (she found it on the ride: "Speed up, more energy. Slow down, less!"); card 4 Pip
   (his pick, the empty train; he asked it: "so the empty train has less, at the same speed?"). Each is read in one breath. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [0, 6], bgc: "#2A4A7A", size: 60, others: ["momo", "basil"], set: "platform" },
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [0, 1, 9, 10], bgc: "#2A5A3A", size: 54, others: ["momo", "basil"], set: "wheel" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [1, 2, 9, 10], bgc: "#6A3A2A", size: 52, others: ["pip", "basil"], set: "cab" },
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [1, 2, 9, 10], bgc: "#4A2A6A", size: 52, others: ["momo", "basil"], set: "trains" }];
const MSFOOT = "Primary 6 Science · Energy · Energy Conversion: kinetic energy";
// a card read in two breaths: its words (both voice lines) under one key, only while the card is drawn (never left in TL.lines)
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "platform" ? plat() + trainOnTrack(t, 1700, { rot: 0 }) : m.set === "wheel" ? softGround("#26324A", "#34425E", 181) + TF(960, 450, 1, wheel606(t, { R: 270, rot: t * 260, blur: 1 }))
  : m.set === "cab" ? cab606(t, { pos: t * 6, v: .8 }) : softGround("#E4F3FF", "#FFFFFF", 71) + twoTrains(t, { u: .5 + .2 * Math.sin(t * .3), chips: false });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom", "ride", "side"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP6 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if one is added, replaces this local chip, as in P6 EP1-EP3)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP6", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_kinetic_energy", "hk_speed"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud606(t, 6, 0) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_mass", "hk_moving_object"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud606(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP6 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP6 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (the spelling comb P6 no. 6: energy,
   kinetic energy, speed, mass, moving object), spelt the same. Each pops where it is first said: SPEED (o001) and MASS (o001b, after a hold:
   SPEED lands first), both on the cold open's first shot, ENERGY (h005, the welcome), KINETIC ENERGY (l103, the question), MOVING OBJECT
   (z104, the big wheel); the read-along (script.py KEYWORDS) reads the script's order (energy, kinetic energy, speed, mass, moving object):
   KWLINE lists the read lines in the POP order (KWLINE[i] = the read line of KW[i]) and lib.js stands the pills in the order Heart reads them.
   Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["SPEED", "kwspeed", { at: [470, 220], size: 104 }], ["MASS", "kwmass", { at: [470, 220], size: 110 }], ["ENERGY", "kwenergy", { at: [960, 300], size: 104 }],
 ["KINETIC ENERGY", "kwke", { at: [960, 920], size: 92 }], ["MOVING OBJECT", "kwmo", { at: [960, 960], size: 92 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_speed", "hk_mass", "hk_energy", "hk_kinetic_energy", "hk_moving_object");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...msCard(1, MK("card2") + .05), ...SH_RIDE(), ...msCard(2, MK("card3") + .05), ...SH_SIDE(), ...msCard(3, MK("card4") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
