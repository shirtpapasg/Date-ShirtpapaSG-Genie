// s1.js: P5 EP28 Explained "Electrical Safety: Electric Shock, Frayed Wires, Overloading | Can You Spot 4 Hazards?" (22 Dec 2026), the last
// P5 episode: THE COLD OPEN (the living room, four hazards hiding in plain sight: wet drops by the kettle, a frayed lamp cord, five plugs on
// two stacked adaptors, a fish tank by a socket; Basil, the TV remote in his paw, well away from the wall switch; the TV on standby, its red
// light on; CAN YOU SPOT 4 HAZARDS? and HMPH! from the first frame; Pip and Momo have come in (a cut); Heart arrives), THE PICK (1 DRYING YOUR
// HANDS, 2 SWITCHING OFF AT THE WALL, 3 A FULL POWER STRIP), THE LOCK-IN, THE PICKS (Pip 3, Momo 1, Basil 2) and the living-room zoom (Momo's
// "it has to be hot" goes in to be tested; HAZARDS FOUND 0/4; ZOOM IN! onto the kettle's plug: MOVE 1).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP27 v2's s1.js (its helpers, the lock-in card and the score bar); the room, the hazards and the cards are p5e28art.js.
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
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // a speech bubble keeps off the picture
/* ---- the SOCRATIC helpers (P5 EP20 v2's): act, chipS, host, cuWith; the round pictures in the close-ups ---- */
const act = (ids, pre = "thinking", post = "sit", mid = "thinking") => { ids = [].concat(ids); const p = [[0, pre]]; ids.forEach((id, i) => { p.push([LA(id) - .15, "sit"]); p.push([LB(id) + .12, i === ids.length - 1 ? post : mid]); }); return p; };
const chipS = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = P.ink) => { const hw = (tw(txt, size, 700) + size * 1.5) / 2 + 6; return chipA(t, t0, Math.max(40 + hw, Math.min(1880 - hw, x)), Math.max(40 + size, Math.min(1040 - size, y)), txt, size, fill, ink); };
const host = (who, x, y, h, t, ids, pre, post, o = {}) => stageCast(who, x, y, h, t, { poses: act(ids, pre, post), look: o.flip ? -3 : 3, ...o });
function cuWith(t, who, ids, o) { const L = o.side !== "R", px = L ? 1440 : 500, py = L ? 770 : 480, r = o.r || (L ? 230 : 260);
  return softGround(o.g0, o.g1, o.seed || 7) + roundPanel(px, py, r, o.pic(t, px, py, r), o.pbg || "#FFF8EC", "cw" + (o.seed || 7))
    + (o.over ? o.over(t, px, py, r) : "")
    + stageCast(who, o.cx || (L ? 640 : 1300), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const fullPic = (fn, cx = 960, cy = 540, z = 1) => (t, px, py, r) => { const k = z * 2.3 * r / 1080; return TF(px - cx * k, py - cy * k, k, fn(t)); };
const objPic = (fn, bgc, k = 1, dy = 0) => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + dy * r / 260, k * r / 260, fn(t));
const withHost = (t, base, who, ids, x, y, h, o = {}) => base + host(who, x, y, h, t, ids, o.pre || "thinking", o.post || "sit", { flip: !!o.flip }) + [].concat(ids).map((id) => say(id, o.bx || 960, o.by || 200, t, { maxW: 600 })).join("");
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
const CU = (prev, id, who, sub, label, o) => ({ t0: o.t0 !== undefined ? o.t0 : gapCut(prev, id), kind: "CU", subj: [who, sub], scene: o.scene,
  label: `CLOSE-UP: ${BNAME[who]} (${label}): ${[].concat(o.ids || id).map((i) => TL.lines[i].text).join(" ")}`, ...(o.away ? { away: 1 } : {}),
  render: (t) => cuWith(t, who, o.ids || id, o) + HUD(t) });
const chipOver = (mk, txt, size = 44, fill = P.sun, ink = P.ink) => (t, px, py, r) => chipS(t, (typeof mk === "number" ? mk : MK(mk)) - .1, px, py - (r + 50), txt, size, fill, ink);
const GREY = "#8E86A8";   // a buddy's guess that the test will prove wrong
const askChip = (t, t0, x, y, txt, size = 44) => chipS(t, t0, x, y, txt, size, "#fff", "#2F6FD6");
const ov = (o, t) => typeof o === "function" ? o(t) : o;
const GREEN = "#1F8A4C";

/* ---------------------------------------------------------------- THE LIVING ROOM ---------------------------------------------------------------- */
// the TV remote (origin its middle; about 60 x 170)
const remote528 = () => `<g transform="rotate(-18)"><rect x="-30" y="-85" width="60" height="170" rx="22" fill="#3A3550" stroke="${INK528}" stroke-width="6"/><circle cx="0" cy="-52" r="12" fill="#E8304A"/>${[0, 1, 2].map((r) => [-12, 12].map((c) => `<circle cx="${c}" cy="${-14 + r * 26}" r="7" fill="#AAB0C8"/>`).join("")).join("")}</g>`;
const COUNT_ON = () => SCN.livingzoom.t0;        // the counter shows from the zoom to the four found
const foundN = (t) => ["found1", "found2", "found3", "found4"].filter((m) => t >= MK(m)).length;
// the HAZARDS FOUND counter at the top middle (an insert's own label); it bumps as each one is found
const counterAt = (t, x = 960, y = 76, k = .78, wy = y + 110) => { const n = foundN(t), tb = n ? MK("found" + n) : -9; return DHUD(TF(x, y, k * (1 + .22 * pulse(t, tb, .01, .4)), counter528(t, n))) + (n && t < tb + 1.2 ? sfxWord(t, tb + .02, x + 330, wy, "FOUND!", { size: 48, d: 1.1, rot: -6 }) : ""); };
// the living room, the trio standing in it (a cut: no walk poses)
function roomWide(t, o = {}) { let s = room528(t, o.room || {});
  if (o.basil !== 0) s += stageCast("basil", o.bx || 280, 1050, 380, t, { poses: o.bp || [[0, "arms_crossed"]], look: 3, ...(o.bo || {}) });
  if (o.pip !== 0) s += stageCast("pip", o.px || 840, 1048, 340, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1180, 1048, 360, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  return s; }
// the first frame: the room close round the TV and its wall switch; Basil big at the left, the remote in his paw, well away from the switch
const RK28 = { k: 1.45, x: -200, y: -368 };
function openFirst(t) { return TF(RK28.x, RK28.y, RK28.k, room528(t, {})) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>`
    + stageCast("basil", 430, 1110, 680, t, { look: 3, poses: [[0, "arms_crossed"], [LA("o001") - .15, "sit"], [LB("o001") + .12, "arms_crossed"]] })
    + TF(720, 760, 1.0, remote528()) + LAB(OP(.85 + .15 * Math.sin(t * 5), `<path d="M760 700 L1400 430" stroke="#E8304A" stroke-width="5" stroke-dasharray="14 16" opacity=".6"/>`)); }
const hookBig = (t) => slamV2("CAN YOU SPOT", 104, 74, "#fff", clamp((t + .25) / .3), 1000) + slamV2("4 HAZARDS?", 210, 96, P.sun, clamp((t + .15) / .3), 1000);
const hookWords = () => T(960, 64, "CAN YOU SPOT 4 HAZARDS?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const roomPic = (o = {}, cx = 1000, cy = 600, z = 1.7) => fullPic((t) => room528(t, ov(o, t)), cx, cy, z);
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil big with the remote, well away from the wall switch; the TV on standby; the big words; HMPH! */
  { t0: 0, kind: "INS", subj: ["basil", "tv-standby"], scene: "livingroom", label: "INSERT (the first frame): the living room close round the TV: Basil big at the left, the TV remote in his paw, well away from the wall switch; the TV on standby, its red light on; CAN YOU SPOT 4 HAZARDS? (HMPH!)",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .15, 860, 430, "HMPH!", { size: 60, d: 1.6, rot: -8 }) + say("o001", 1000, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: the living room, Pip and Momo have come in; Basil arms crossed */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "living-room"], scene: "livingroom", label: "WIDE: the living room, its four hazards in plain sight (drops by the kettle, the frayed lamp cord, five plugs on two adaptors, the fish tank by a socket); Pip and Momo have come in: Basil, what are you doing? Momo: Smart...",
    render: (t) => roomWide(t, { bp: [[0, "arms_crossed"]], pp: act("o002", "surprised", "thinking"), mp: act("o003", "pointing", "cheer") }) + hookWords() + say("o002", 960, 300, t, { maxW: 520 }) + say("o003", 960, 300, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (are you sure?), the TV's red standby light in a round panel */
  CU("o003", "o004", "pip", "are-you-sure", "the TV on standby, its red light on", { scene: "livingroom", g0: "#2A2240", g1: "#3E3460", seed: 31, pic: roomPic({}, 1100, 560, 2.2), pre: "thinking", post: "thinking", over: chipOver(LA("o004") + .4, "RED LIGHT: STILL ON", 42, "#fff", "#C2183A") }),
  /* 4 WIDE (the welcome): the trio in the living room; Heart arrives (they wave) */
  { t0: SCN.livingwelcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "living-room"], scene: "livingwelcome", label: "WIDE: welcome: the trio in the living room (Heart's welcome; they wave)",
    render: (t) => { const w0 = LA("h005") + .05; return roomWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .8)], pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], mo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["DRYING", "YOUR HANDS"], ["SWITCHING OFF", "AT THE WALL"], ["A FULL", "POWER STRIP"]];
const CARDC = ["#1F5FA8", "#7A3FB8", "#C2410C"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.56)">${cardPic528(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff")
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + 4 * Math.sin(t * 1.7 + n * 2.1), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }), 1.1 * Math.sin(t * 1.3 + n * 1.9))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };
const QTXT = "Which of these is an electrical hazard?";
const SH_PICK = () => [
  /* 5 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears): THE BIG QUESTION",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 6 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 DRYING YOUR HANDS, 2 SWITCHING OFF AT THE WALL, 3 A FULL POWER STRIP), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 540, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 540 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 7 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 8 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 9 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3); Pip says his (the power strip? it looks too full)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, look: -3, poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]] }) + say("p101", 1200, 560, t, { maxW: 560 }) + HUD(t) },
  /* 10 CLOSE-UP: Momo (sure) with card 1 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 1 (kettles are hot, so that's a hazard!)",
    render: (t) => softGround("#1E3A6A", "#2E5490", 131) + TF(1560, 700, .55, x2fixCard(t, 1)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 11 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (switching off at the wall is risky. Obviously.)",
    render: (t) => softGround("#4A2A6A", "#6A3E8A", 141) + TF(360, 720, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a socket and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.5)">${cardPic528(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 3). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };

/* ================================================================ THE LIVING-ROOM ZOOM (MOVE 1) ================================================================ */
// the room (no one in it), the kettle's plug ringed, the counter at 0/4
const roomRing = (t, t0) => LAB(redTrace(ringTrace(RM528.A[0], RM528.A[1], 95), clamp((t - t0) / .5), 8));
const kettlePic = objPic((t) => TF(0, 90, 1.3, kettle528()) + [[60, -40], [90, -10], [30, -10]].map(([x, y], i) => `<path transform="translate(${x + 40} ${y - 90}) scale(1.2)" d="M0 -14 Q-10 -24 0 -40 M10 -14 Q0 -24 10 -40" stroke="#C9D2DC" stroke-width="5" fill="none" opacity=".8"/>`).join(""), "#FFE9DC", 1);
const SH_ZOOM = () => [
  { t0: SCN.livingzoom.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "living-room-zoom"], scene: "livingzoom", label: "WIDE: the living room, the trio; Heart: Let's find out. What makes something a hazard? (HAZARDS FOUND 0/4)",
    render: (t) => roomWide(t, { bp: [[0, "thinking"]], pp: [[0, "thinking"]], mp: [[0, "thinking"]] }) + counterAt(t) + askChip(t, LA("z101") + 1.2, 960, 200, "WHAT MAKES SOMETHING A HAZARD?", 40) + HUD(t) },
  CU("z101", "z102", "momo", "hot-guess", "the kettle, steaming", { scene: "livingzoom", side: "R", g0: "#6A2E14", g1: "#8A4422", seed: 701, pic: kettlePic, pbg: "#FFE9DC", pre: "thinking", post: "cheer", over: chipOver(LA("z102") + .6, "IT HAS TO BE HOT?", 46, "#fff", GREY) }),
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["living-room-plug"], scene: "livingzoom", label: "INSERT: the living room, no one in it: the kettle's plug ringed in red: LOOK CLOSELY; ZOOM IN!",
    render: (t) => room528(t, {}) + roomRing(t, MK("zlook") - .1) + counterAt(t) + chipA(t, MK("zlook") - .1, RM528.A[0] + 40, RM528.A[1] - 150, "THIS PLUG", 44, P.sun) + HUD(t) },
  /* MOVE 1 of 2: the dive into the room, onto the kettle's plug */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["plug"], scene: "livingzoom", label: "MOVE 1/2: ZOOM IN! onto the kettle's plug (the wet hands beside it)",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, RM528.A[0], RM528.A[1], room528(t, {}), wetSet528(MK("move") + .7, {})) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
];
