// s3.js: P4 EP17 Explained: SIDE BY SIDE (one hat, three ways: SIDE ON: TRIANGULAR · TIP TO THE LIGHT: CIRCULAR · BOTTOM TO THE LIGHT:
// CIRCULAR, each shadow traced; a ball turned three ways, three round shadows (Momo); OUTDOORS, the Sun is the source of light (the void
// deck lawn by day, the trio's shadows); MORNING | LATE AFTERNOON (the Sun low in the east / in the west: long shadows, traced); AROUND
// NOON (the Sun high: the shortest shadow, traced; Pip); the Sun moves across the sky and the shadow swings to the OPPOSITE side (OPPOSITE
// pops); a SUNDIAL (Basil; SUNDIAL pops)), MARK SENTENCE CARDS 2, 3 and 4, SPOT THE MISTAKE (Momo's MY NOTES easel, one mistake: "Around
// noon, my shadow is the longest."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); "the longest." struck through in red,
// "the shortest." written under it in green (Basil says why), the little shadow in the drawing shrinks; Momo shy through the whole fix, Pip
// and Basil arms crossed; the cream MARK SENTENCE strip (Pip reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card
// 2; the side view: the tip faces the light, the round bottom blocks it, the round shadow traced; YOU +1, Momo +1; Pip: the sides block the
// light too; Basil: I'll allow it), THE CLOSE (tell someone at home, the key-word read-along of five, "Now you know!").
// Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
// Shadows by day point AWAY from the Sun, their length h / tan(the Sun's height), the Sun on the straight line from the shadow's tip past
// the top of the head (ep17art.js figShadow / sunFor). No clock times anywhere (FLAG 1).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// a mini side view for a panel: a small torch at the left, three short red rays, the hat at (x, y) turned "up" (side on), "tip" or "bottom"
function miniSide(t, x, y, kind) { const ax = kind === "up" ? [0, -1, 0] : kind === "tip" ? [-1, 0, 0] : [1, 0, 0], g = coneG([x + 70, y, 0], ax, 48, 112), bx = x - 150;
  return TF(bx - 146 * .36, y + (kind === "up" ? 56 : 0), .36, torchP(t, { on: 1 })) + [-.18, 0, .18].map((a) => rayP([[bx, y + (kind === "up" ? 56 : 0)], [x + 10, y + (kind === "up" ? 56 : 0) + a * 140]], 1, { w: 6, hk: .6 })).join("") + hatP(t, g, {}); }
const PAN3 = [[60, 370, 560, 600], [680, 370, 560, 600], [1300, 370, 560, 600]];
// 31: one hat, three ways (side by side, never overlapped): each panel the side view (torch -> hat) and below it the shadow on the screen, traced
function shotThreeWays(t) { const t0 = SCN.side.t0, kinds = ["up", "tip", "bottom"], top = ["SIDE ON", "TIP TO THE LIGHT", "BOTTOM TO THE LIGHT"], bot = ["TRIANGULAR", "CIRCULAR", "CIRCULAR"];
  let s = `<rect width="1920" height="1080" fill="#2A3A6E"/>`;
  PAN3.forEach(([x, y, w, h], i) => { const ti = t0 - .25 + i * .4, k = spring(t, ti, .45); if (k < .02) return; const cx = x + w / 2, sh = stdShadow(kinds[i], cx, y + h - 230, .78);
    s += TF(cx, y + h / 2, k, `<g transform="translate(${-cx} ${-(y + h / 2)})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="#FFF8EA" stroke="#fff" stroke-width="7"/>`
      + T(cx, y + 62, top[i], 38, "#1F2A5E", { ls: 1 }) + miniSide(t, cx - 30, y + 170, kinds[i]) + `<path d="M${x + 30} ${y + 262} H${x + w - 30}" stroke="#D9C9A8" stroke-width="4"/>`
      + `<rect x="${x + 50}" y="${y + 280}" width="${w - 100}" height="${h - 360}" rx="16" fill="#F4E3B4" stroke="${P.ink}" stroke-width="5"/>` + sh.svg + sh.trace(clamp((t - ti - .8 - i * .35) / .8), 8) + `</g>`)
      + chip(t, ti + 1.2 + i * .35, cx, y + h + 10, bot[i], 44, i ? P.sun : "#fff", P.ink); });
  return s; }
// 32: a ball turned three ways, three round shadows on the lit wall (traced): the torch low in front at the right, so each shadow lies up
// and to the left of its ball, a little bigger (the ball is nearer the torch), still round; Momo points
const ellD = (cx, cy, rx, ry, rot) => { const c = Math.cos(rot), s = Math.sin(rot), P = (a) => [cx + rx * Math.cos(a) * c - ry * Math.sin(a) * s, cy + rx * Math.cos(a) * s + ry * Math.sin(a) * c];
  return "M" + [...Array(49)].map((_, i) => P(i * Math.PI / 24)).map((q) => `${n2(q[0])} ${n2(q[1])}`).join(" L") + "Z"; };
function shotBalls(t) { const t0 = gapCut("m102", "s102"), xs = [380, 800, 1220], BY = 680, R = 105, OFF = [-190, -200], rot = Math.atan2(OFF[1], OFF[0]);
  let wall = ""; xs.forEach((x) => { wall += `<path d="${ellD(x + OFF[0], BY + OFF[1], R * 1.3, R * 1.22, rot)}" fill="${SHC}"/>`; });
  let s = litWall(t, { cx: 760, cy: 470, r: 760, floor: 900, lampX: 1300, shadow: wall });
  xs.forEach((x, i) => { const ti = t0 + .3 + i * .45, ang = [0, 1.3, 2.6][i] + .4 * Math.sin(t * .8 + i);
    s += `<path d="M${x} ${BY + 60} V960" stroke="#9CC8E0" stroke-width="16" opacity=".6"/><ellipse cx="${x}" cy="962" rx="60" ry="12" fill="#8E9AA8" stroke="${P.ink}" stroke-width="5"/>` + TF(x, BY, 1, ballE17(t, R, ang))
      + redTrace(ellD(x + OFF[0], BY + OFF[1], R * 1.3, R * 1.22, rot), clamp((t - ti - .6) / .7), 9); });
  return s + stageCast("momo", 1560, 1060, 380, t, { flip: true, look: -3, poses: [[0, "pointing"], [LB("s102") + .1, "cheer"], [LB("s102") + 1.1, "sit"]] }) + say("s102", 1560, 420, t, { maxW: 440 })
    + chip(t, MK("sturn") - .1, 800, 1010, "ROUND from every side", 50, P.sun); }
// THE LAWN BY DAY. The buddies stand on the grass (feet at y), the Sun's height el; their shadows point away from the Sun.
// 33 WIDE: outdoors, the Sun is the source of light: the trio on the void deck lawn, the Sun up at the left, their shadows on the grass
const LAWN_EL = .62;
function shotLawn(t) { const S = sunFor(960, 960, 330, LAWN_EL, 1, 560);
  let s = dayLawn(t, { gy: 760 }) + `<g transform="translate(${n2(S.sun[0])} ${n2(S.sun[1])})">${sunE17(t, 62)}</g>`;
  [[560, 320], [960, 330], [1360, 320]].forEach(([x, h]) => { s += figShadow(x, 960, h, LAWN_EL, 1); });
  s += `<path d="M${n2(S.sun[0])} ${n2(S.sun[1])} L${n2(S.tip[0])} ${n2(S.tip[1])}" stroke="#FFF3B0" stroke-width="6" stroke-dasharray="14 12" opacity=".8"/>`;
  return s + stageCast("momo", 560, 960, 320, t, { look: 2, poses: [[0, "sit"]] }) + stageCast("pip", 960, 960, 310, t, { look: 2, poses: [[0, "pointing"]] }) + stageCast("basil", 1360, 960, 330, t, { flip: true, look: -2, poses: [[0, "sit"]] })
    + chip(t, MK("ssun") - .2, 560, 150, "the SUN: the source of light", 50, "#fff", "#C2410C"); }
// a lawn scene for a panel: one buddy, the Sun at height el on the side `side` (-1 east / left, +1 west / right), the shadow on the other
// side, traced; drawn in the full 1920x1080 world (the caller scales it into a panel)
function lawnOne(t, who, el, side, o = {}) { const h = o.h || 300, x = o.x || 960, y = o.y || 930, S = sunFor(x, y, h, el, -side, o.dist || 600);
  return dayLawn(t, { gy: 720, noBlock: o.noBlock }) + `<g transform="translate(${n2(S.sun[0])} ${n2(S.sun[1])})">${sunE17(t, o.sunR || 70)}</g>`
    + `<path d="M${n2(S.sun[0])} ${n2(S.sun[1])} L${n2(S.tip[0])} ${n2(S.tip[1])}" stroke="#FFF3B0" stroke-width="7" stroke-dasharray="16 12" opacity=".85"/>`
    + figShadow(x, y, h, el, -side, { trace: o.trace }) + stageCast(who, x, y, h, t, { flip: side > 0, look: 0, poses: o.poses || [[0, "sit"]] }); }
// 34: MORNING (the Sun low in the east, at the left: a long shadow to the right) | LATE AFTERNOON (the Sun low in the west: a long shadow to
// the left), side by side, never overlapped; each shadow traced; EAST / WEST on the horizon
const LOW_EL = .5;
function lawnPanel(t, box, inner) { const [x, y, w, h] = box, k = w / 1920, id = "lp" + box.join("_");
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})">${TF(x, y - (1080 * k - h) / 2 - 40 * k, k, inner)}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="none" stroke="#fff" stroke-width="7"/>`; }
function shotMornAft(t) { const a = MK("smorn") - .2, b = MK("slate") - .2, BX = [[60, 360, 880, 560], [980, 360, 880, 560]];
  const ew = (bx) => T(bx[0] + 70, bx[1] + bx[3] * .62, "EAST", 34, "#fff", { x: `stroke="${P.ink}" stroke-width="7" paint-order="stroke"` }) + T(bx[0] + bx[2] - 70, bx[1] + bx[3] * .62, "WEST", 34, "#fff", { x: `stroke="${P.ink}" stroke-width="7" paint-order="stroke"` });
  return `<rect width="1920" height="1080" fill="#1E4A6E"/>`
    + lawnPanel(t, BX[0], lawnOne(t, "basil", LOW_EL, -1, { x: 620, h: 420, y: 960, trace: clamp((t - MK("slong") + .2) / .8), noBlock: 1 })) + ew(BX[0])
    + lawnPanel(t, BX[1], lawnOne(t, "basil", LOW_EL, 1, { x: 1300, h: 420, y: 960, trace: clamp((t - MK("slong") + .0) / .8), noBlock: 1 })) + ew(BX[1])
    + chip(t, a, 500, 300, "MORNING", 54, "#fff", "#C2410C") + chip(t, b, 1420, 300, "LATE AFTERNOON", 50, "#fff", "#5B34C9")
    + chip(t, MK("slow") - .2, 960, 990, "the Sun is LOW: LONG shadows", 50, P.sun); }
// 35: AROUND NOON: the Sun high in the sky, Pip's shadow short at his feet (traced); Pip says it
const NOON_EL = 1.25;
function shotNoon(t) { return lawnOne(t, "pip", NOON_EL, -1, { x: 1060, y: 960, h: 380, dist: 400, sunR: 70, trace: clamp((t - MK("sshort") + .3) / .7), poses: [[0, "pointing"], [LB("s105") + .1, "cheer"], [LB("s105") + 1.1, "sit"]] })
    + chip(t, MK("snoon") - .2, 480, 260, "AROUND NOON", 58, "#fff", "#C2410C") + chip(t, MK("sshort") - .2, 1500, 1010, "the SHORTEST shadow", 50, P.sun) + say("s105", 520, 560, t, { maxW: 600 }); }
// 36: the Sun moves across the sky from the east to the west; Momo's shadow swings round to the OPPOSITE side, short around noon, long when low
function shotOpposite(t) { const t0 = gapCut("m104", "s106"), u = clamp((t - t0 - .2) / 4.6), az = lerp(-1, .75, u), el = lerp(.52, 1.3, Math.cos(az * Math.PI / 2)), side = az < 0 ? -1 : 1, x = 900, y = 930, h = 320;
  const S = sunFor(x, y, h, el, -side, 520 + 140 * Math.abs(az));
  const mix = (a, b, f) => '#' + [0, 1, 2].map((i) => Math.round(lerp(parseInt(a.substr(1 + 2 * i, 2), 16), parseInt(b.substr(1 + 2 * i, 2), 16), f)).toString(16).padStart(2, '0')).join('');
  const SK = [['#F59A7A', '#FFE1C2'], ['#4FAEEB', '#D6F0FF'], ['#F2994A', '#FFE3A8']], f = u * 2, sky = f < 1 ? [mix(SK[0][0], SK[1][0], f), mix(SK[0][1], SK[1][1], f)] : [mix(SK[1][0], SK[2][0], f - 1), mix(SK[1][1], SK[2][1], f - 1)];
  return dayLawn(t, { gy: 720, blockX: 1380, sky, pave: 1 }) + `<g transform="translate(${n2(S.sun[0])} ${n2(S.sun[1])})">${sunE17(t, 66)}</g>`
    + `<path d="M${n2(S.sun[0])} ${n2(S.sun[1])} L${n2(S.tip[0])} ${n2(S.tip[1])}" stroke="#FFF3B0" stroke-width="7" stroke-dasharray="16 12" opacity=".85"/>`
    + figShadow(x, y, h, el, -side, { trace: 1, op: .5 }) + stageCast("momo", x, y, h, t, { look: 0, poses: [[0, "sit"]] })
    + chip(t, MK("kwopp") + 2.2, 960, 1015, "OPPOSITE SIDE FROM THE SUN", 46, "#fff", "#9E1328"); }
// 37: a sundial: the Sun moves slowly across the sky, the rod's shadow moves round the marked dial (traced); Basil beside it
function shotSundial(t) { const t0 = gapCut("s106", "s107"), u = clamp((t - t0) / 6), az = lerp(-1.05, -.45, u), el = lerp(.62, .95, u), D = sundialP(t, { cx: 820, cy: 800, rx: 470, ry: 150, hg: 230, az, el, sunDist: 560, trace: clamp((t - MK("stime") + .3) / .8) });
  return dayLawn(t, { gy: 640, noBlock: 1 }) + `<g transform="translate(${n2(D.sun[0])} ${n2(D.sun[1])})">${sunE17(t, 60)}</g>` + D.s
    + stageCast("basil", 1560, 1060, 420, t, { flip: true, look: -3, poses: [[0, "thinking"], [MK("kwsund") - .1, "pointing"], [LB("s107") + 1.2, "sit"]] }) + say("s107", 1380, 560, t, { maxW: 480 })
    + chip(t, MK("stime") - .1, 820, 1010, "the shadow moves as the Sun moves", 46, "#fff", "#1F5FD0"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["three-ways"], scene: "side", label: "INSERT: one hat, three ways: SIDE ON: TRIANGULAR · TIP TO THE LIGHT: CIRCULAR · BOTTOM TO THE LIGHT: CIRCULAR (traced)", render: (t) => shotThreeWays(t) + HUD(t) },
  ...msCard(1, "s101"),   /* v6 (30 Nov, the teacher: "once again all 3 back to back. Anyway to split them?"): card 2 alone, straight after the three ways */
  { t0: gapCut("m102", "s102"), kind: "INS", subj: ["balls", "momo"], scene: "side", label: "INSERT: a ball turned three ways, three round shadows (traced); Momo", render: (t) => shotBalls(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "WIDE", subj: ["lawn", "momo", "pip", "basil"], scene: "side", label: "WIDE: the void deck lawn by day, the trio in the sun, their shadows on the grass", render: (t) => shotLawn(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["morn-aft"], scene: "side", label: "INSERT: MORNING (the Sun low in the east) | LATE AFTERNOON (low in the west): long shadows, traced", render: (t) => shotMornAft(t) + HUD(t) },
  ...msCard(2, "s104"),   /* v6: card 3 alone, straight after MORNING | LATE AFTERNOON */
  { t0: gapCut("m103", "s105"), kind: "INS", subj: ["noon", "pip"], scene: "side", label: "INSERT: AROUND NOON: the Sun high, Pip's short shadow (traced)", render: (t) => shotNoon(t) + HUD(t) },
  ...msCard(3, "s105"),   /* v6: card 4 alone, straight after AROUND NOON (Pip's noon line sits between cards 3 and 4) */
  { t0: gapCut("m104", "s106"), kind: "INS", subj: ["opposite", "momo"], scene: "side", label: "INSERT: the Sun moves across the sky; the shadow swings to the OPPOSITE side (OPPOSITE pops)", render: (t) => shotOpposite(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["sundial", "basil"], scene: "side", label: "INSERT: a sundial: the rod's shadow moves round the dial (traced; SUNDIAL pops); Basil", render: (t) => shotSundial(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
// the line Momo reads glows: line 1 through n101, line 2 through n102
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 44: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easel17(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 45: the arms-crossed ring, big, the two lines of the notes big beside it through the whole countdown; Momo small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "A cone can make a triangular", "or a circular shadow."], ["2", "Around noon, my shadow", "is the longest."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="48" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 74}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="48" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 300, 1080, 320, t, { look: 2, poses: [[0, "surprised"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck wall at night behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => `<g filter="url(#stB4)">${litWall(t, { cx: wx, cy: 430, r: 560, floor: 930, lampX: 200 })}</g>` + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".1"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Pip reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 40, keys, x }) + OP(a, TF(x - tw(L.text, 40, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up): "Around noon, my shadow / is [the longest., struck] / the shortest. ✔"
const fixedCard = () => { const f = "Atkinson Hyperlegible", x2 = -450 + tw("is ", 50, 700, f), w2 = tw("the longest.", 50, 700, f);
  return `<g filter="url(#drop)"><rect x="-500" y="-260" width="1000" height="420" rx="24" fill="#FFFDF6"/></g>`
    + `<text x="-450" y="-170" font-family="${f}" font-weight="700" font-size="50" fill="${P.ink}">Around noon, my shadow</text>`
    + `<text x="-450" y="-80" font-family="${f}" font-weight="700" font-size="50" fill="${P.ink}">is </text><text x="${n2(x2)}" y="-80" font-family="${f}" font-weight="700" font-size="50" fill="#8E86A8">the longest.</text><path d="M${n2(x2 - 6)} -97 H${n2(x2 + 6 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + `<text x="${n2(x2)}" y="20" font-family="${f}" font-weight="700" font-size="50" fill="#1F8A4C">the shortest.</text>` + T(400, 110, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  /* 42 INSERT (the beat opens on Momo with his easel): MY NOTES; line 1 lights as he reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easel17(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1360, 960, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  /* 43 INSERT: the easel close: line 2 lit (around noon, my shadow is the longest); Momo small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Momo small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easel17(t, { lit: noteLit(t) })) + stageCast("momo", 1770, 1092, 320, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 1240, 430, t, { maxW: 640, size: 40 }) + HUD(t) },
  /* 44 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 45 CARD: the arms-crossed ring (5 s), the two lines big beside it, Momo small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 46 INSERT: the strike and the rewrite: "the longest." struck through in red, "the shortest." in green (Basil says why) */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'the longest' struck through in red; 'the shortest' in green; Basil says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1190, 1250, .92, easel17(t, { lit: [0, 0], ...fixState(t) })) + stageCast("basil", 220, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 250, 330, t, { maxW: 380, size: 40 }) + HUD(t) },
  /* 47 CLOSE-UP: Momo shy (oops), the corrected line beside him */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops), the green line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(580, 640, .95, fixedCard())) + stageCast("momo", 1360, 1380, 1120, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  /* 48 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Pip reads it (confident), Basil arms crossed, Momo still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Basil arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easel17(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["shortest", "around", "noon"], 960)
      + stageCast("pip", 250, 900, 360, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1500, 900, 340, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("basil", 1730, 900, 360, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 620, 190, t, { maxW: 600, size: 38 }) + HUD(t) },
  /* 49 WIDE: the score: YOU +1 (an arms-crossed coin); Momo still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy",
    render: (t) => bg("stage") + TF(330, 1000, .37, easel17(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: the side view: the hat tip on to the torch; the edge rays just past its round bottom; the round shadow on the screen, traced
const ANS = { bx: 300, by: 540, g: coneG([960, 540, 0], [-1, 0, 0], 110, 260), sx: 1380, fl: 900, scrW: 190, wz: 220, scrS: 60, scrY: 160, scrH: 720 };
function shotAnswerRig(t) { const a = MK("atip") - .2, b = MK("ablocks") - .2;
  return rig17(t, { ...ANS, bgc: "#2A2266", fan: [.25, .5, .75], sparks: 1, trace: clamp((t - b) / .8) })
    + chip(t, a, 560, 200, "the TIP faces the light", 50, "#fff", "#1F5FD0") + chip(t, b, 860, 1000, "the ROUND BOTTOM still blocks it", 46, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (a circle) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("two") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("two") + .1] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-rig"], scene: "answer", label: "INSERT: the hat tip on; the round bottom blocks the light; the round shadow traced", render: (t) => shotAnswerRig(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a105", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: not a dot, the sides block the light too! (oops, then a grin)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(420, 330, .7, x2fixCard(t, 3)) + stageCast("pip", 1300, 1420, 1180, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a104") - .6, "cheer"], [LB("a104") + .6, "pointing"]] }) + say("a104", 600, 660, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("a103", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: a cone made a circle. I'll allow it. (oops)",
    render: (t) => cuWall(t, 640, 450, "tip", 1.1, { lampX: 1250 }) + stageCast("basil", 1320, 1330, 1120, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a105") + .1, "arms_crossed"]] }) + say("a105", 980, 130, t, { maxW: 520 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF (v4, 30 Nov) ----------------------------------------------------------------
   Back at the night wall, the same show set as the cold open (the BASIL'S SHADOW SHOW card, Pip's torch on its stool): Basil turns the hat on
   its stick, tip to the torch; its shadow (the true projection all the way) goes from the triangle mountain through a teardrop to a round
   moon; TA-DA! (the fanfare) in the gap; then "So THAT's how! ..." Basil in his plain sit pose (the stick in his paw), hopping on TA-DA! */
const PAYOFF = { torch: [1660, 1000, .86], spot: [800, 470, 360], R: 92, H: 220, floor: 990, card: [1420, 300, .72, 5], basil: { x: 470, y: 1070, h: 480 } };
function shotPayoff(t) { const u = (t - MK("yturn")) / 1.3, ta = MK("ytada");
  return showSet(t, { ...PAYOFF, nolamp: 1, turn: u, basil: { ...PAYOFF.basil, jump: [[ta + .05, 18], [MK("ymoon"), 12]] } })
    + sfxWord(t, ta, 1240, 640, "TA-DA!", { size: 92, d: 1.6, rot: 7 }) + say("y101", 460, 250, t, { maxW: 560 }) + HUD(t); }
const SH_PAYOFF = () => [
  /* 55 WIDE (the payoff opens on its wide: the whole show set): Basil turns the hat tip to the torch; a round shadow grows on the wall; TA-DA!; "So THAT's how!" */
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "show"], scene: "payoff", label: "WIDE (the payoff: the show set): back at the wall, Basil turns the hat tip to the torch, a round moon grows on the wall, TA-DA!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3, 30 Nov: SPREAD through the episode) ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it. Each placement (the script v6: card 1 after the ZOOM
   IN!, card 2 after the three ways, card 3 after MORNING | LATE AFTERNOON, card 4 after AROUND NOON; never two back to back) is two shots per card: the card flies in over the scene's set (not yet lit) while Momo pops
   big into his coral disc at the left and says "Say it with me!" (a bubble; one per card, the brief), then the card alone on its own colour,
   read by Momo (lib.js markCard: the words light up as they are said), held about 2.5 s. */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: "#FF7A59", keyAt: [1, 7, 8, 12, 13, 14, 15], bgc: "#2A2266", size: 60, set: "zoom" },
  { sid: "m2s", id: "m102", who: "momo", disc: "#FF7A59", keyAt: [5, 9], bgc: "#2F86A8", size: 72, others: ["pip", "basil"], set: "three" },
  { sid: "m3s", id: "m103", who: "momo", disc: "#FF7A59", keyAt: [3, 11, 12, 13, 14], bgc: "#4A1F4F", size: 62, set: "morn" },
  { sid: "m4s", id: "m104", who: "momo", disc: "#FF7A59", keyAt: [3, 4, 5], bgc: "#3C9A5F", size: 62, others: ["pip", "basil"], set: "noon" }];
const MSFOOT = "Primary 4 Science · Energy · Light: the shape of a shadow";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "three" ? shotThreeWays(t) : m.set === "zoom" ? rig17(t, { ...ZR, bgc: "#252C63" }) : m.set === "dial" ? dayLawn(t, { gy: 640, noBlock: 1 }) + sundialP(t, { cx: 820, cy: 800, rx: 470, ry: 150, hg: 230, az: -.45, el: .95 }).s
  : m.set === "morn" ? lawnOne(t, "basil", LOW_EL, -1, { x: 620, h: 420, y: 960, noBlock: 1 }) : lawnOne(t, "pip", NOON_EL, -1, { x: 1060, y: 960, h: 380, dist: 400, sunR: 70 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the card flies in over the set (not yet lit); Momo pops big into the coral disc at the left: "Say it with me!"
function msIntro(t, i) { const m = MSC[i], S = TL.lines[m.sid], t0 = gapCut(MSC_PREV[i], m.sid, .5), R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_PREV = ["z108", "s101", "s104", "s105"];   // v6: never two cards back to back
// the two shots of card i (placed by the shot lists straight after the line prev)
const msCard = (i, prev) => { const m = MSC[i]; return [
  { t0: gapCut(prev, m.sid, .5), kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: i ? "side" : "zoom", label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: i ? "side" : "zoom", label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// chant fix, 4 Dec 2026 (the 3 Dec rule: a buddy never speaks without a moving mouth; as P5 EP7 and P4 EP4-EP6): the trio SAY "Now you know!"
// (u1305) in their talking paintings (a hop on "Now"); the cheer bursts start when the chant ends (the cheer paintings have no lip-sync mouth)
const nykEnd = () => TL.lines.u1305.end;   // the last word ends
const SH_END = () => [
  /* 55 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down); the hat tip on, its round shadow on the wall */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => wallWide(t, { ax: "tip", bj: [[SCN.home.t0 + .4, 14]], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_triangular", "hk_circular"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#2DB3A0"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_opposite", "hk_sundial"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1170, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1430, 1070, 345, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1690, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 860, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio SAY it in their talking paintings, a hop on Now; then cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd()), jump: [[k - .02, 26]] }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd(), .25), jump: [[k + .06, 26]] }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(nykEnd(), .5), jump: [[k + .14, 26]] }) + logo(t); } },
  /* the like and subscribe beat (the teacher, 30 Nov: "do some amazing animation for the like and subscribe line too"): the shared kit
     ../subscribe_end.js: Pip boops LIKE as Heart says "like", Momo rings the bell, Basil pushes SUBSCRIBE (SUBSCRIBED ✓, confetti) */
  SUBX.shot(gapCut("u1305", "h1306"), { scene: "nyk", ...SUBT() }),
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };   // the beat times: LIKE is booped on "like"
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };


/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ---------------------------------------------------------------- */
// lib.js shelf(): top right, under the score pill; sun-yellow pills stacking downwards. Each key word pops LARGE where it is said (o.at: the
// spot the shot keeps free for it, no dimming), with the "term" chime (sound_cues.js), holds KWHOLD = 2.0 s, then flies to the shelf. The
// shelf slides aside in the hook, the lock-in, the picks and the countdowns (SHELF_HIDE), and in every MOVE and full-frame CARD shot (the
// Mark Sentence cards included) and the away shots (the ride, the spot-the-mistake prompt and fix, the answer card) (SHELF_AWAY below); in
// the read-along (scene kwrecap) the shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 17B spelling list (TheOneApp spell-words.js 17B = five of no. 17's pairs: shape, triangular, circular, opposite,
// sundial), spelt the same; = script.py KEYWORDS (the read-along), in the order first said: SHAPE in the welcome (h004), TRIANGULAR (z104),
// CIRCULAR (z106), OPPOSITE (s106), SUNDIAL (s107).
[["SHAPE", "kwshape", { at: [960, 170], size: 110 }], ["TRIANGULAR", "kwtri", { at: [960, 150], size: 96 }], ["CIRCULAR", "kwcir", { at: [960, 140], size: 92 }],
 ["OPPOSITE", "kwopp", { at: [1420, 860], size: 96 }], ["SUNDIAL", "kwsund", { at: [1080, 190], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_shape", "hk_triangular", "hk_circular", "hk_opposite", "hk_sundial");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 2.0 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, "z108"), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut (EP12/EP13 left them flying for a moment after a cut): its hold is shortened if
// it must be; window.KWLAND lists the hold of each, for the checks
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
