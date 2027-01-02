// s1.js: P5 EP20 Explained "Transport in Plants and Humans: Separate Tubes, a Pump | Does a Tree Need a Heart?" (3 Dec 2026): THE COLD OPEN
// (a park connector by day: Pip presses a toy stethoscope to the trunk of a tall tembusu tree (SHHH!): "Shh! Water has to get up this tall
// tree somehow. I'm listening for its pump!"; DOES A TREE NEED A HEART? from the first frame; Momo and Basil have come in (a cut: no walk
// poses); Momo: what are you doing?; Basil: trees don't need a pump, blood just flows by itself; Momo: hear anything yet?; Heart arrives),
// THE PICK (the tembusu cut away and a body outline, each with its tubes lit; PUMP? on each; 1 BOTH, 2 NEITHER, 3 ONLY THE HUMAN), THE LOCK-IN
// and THE PICKS (Pip 1, Basil 2, Momo 3). PUMP pops in the cold open (Pip's "its pump"), TRANSPORT in the pick.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// The toy stethoscope is held only in Pip's sitting (talking) painting (p5e20art.js heldSteth520), so he holds it while he speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP19 Explained's s1.js (its helpers, the lock-in card and the score bar); the park, the tembusu and the stethoscope are p5e20art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
// a cut after a line with a key-word pop: late enough for the pop to hold 2.0 s and land on the shelf first, still before the next line
const kwCut = (a, b, mk) => Math.min(LA(b) - .04, Math.max(gapCut(a, b), MK(mk) - .05 + KWHOLD + .5 + .1));
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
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

// v2: the pictures in the close-ups' round panels (pic(t, px, py, r): drawn inside the clip circle)
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const treePic = (o = {}, bgc = "#DFF1FF") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + `<rect x="${px - r}" y="${py + r * .78}" width="${2 * r}" height="${r}" fill="#8FC76A"/>` + TF(px + r * .1, py + r * .8, 1, tembusu520(t, { H: r * 1.42, ...o }));
// the tembusu (cut away, both tubes flowing) and the body outline (vessels lit, blood flowing) side by side in one round panel
const bothPic = (bgc = "#E6F4FF") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + `<rect x="${px - r}" y="${py + r * .74}" width="${2 * r}" height="${r}" fill="#CFE8B8"/>`
  + TF(px - r * .36, py + r * .76, 1, tembusu520(t, { H: r * .82, see: 1, water: 1, food: 1 })) + TF(px + r * .46, py + r * .8, r * .00125, body519(t, { dim: .15, lit: { heart: 1, vessels: 1 }, flow: 1 }));
const bodyPic = (o = {}, bgc = "#FFF6F4") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + r * .97, r * .0019, body519(t, o));
const twigPic = (o = {}) => (t, px, py, r) => picBg("#E4F1FF")(t, px, py, r) + TF(px, py, 1 + .02 * Math.sin(t * 2.2), stemCut515(t, r * .8, o));
const heartPic = (k = 1.15, bgc = "#FFF0F3") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + 10, k * r / 240, heart519(t, 1));
const vesPic = (tags, bgc = "#FFEAF0") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py, r / 520, vesselCut519(t, 1500, 320, {})) + (tags ? riders519(tags.map((w, i) => [w, 1, (i % 2 ? 1 : -1) * r * .18]), px, py, Math.round(r * .1), 8) : "");
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // v2 (as EP16/EP18/EP19): a speech bubble keeps off the picture
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE PARK CONNECTOR (BG.park520) ---------------------------------------------------------------- */
// Pip's stethoscope pressed on the trunk: Pip (sitting painting, h) placed so the chestpiece's face touches the trunk's left edge at world (ex, ey)
const PIPS0 = (h) => h / SPR.pip_sit_closed.bh;
const pipAtTrunk = (ex, ey, h) => { const s0 = PIPS0(h); return [ex - (772 - 517.5) * s0, ey - (430 - 639.8) * s0]; };
const trunkHalf = (wy) => { const H = TREE520.H, r = TREE520.y - wy, tw0 = H * .07, tw1 = H * .035; return r <= H * .12 ? tw0 : lerp(tw0, tw1, clamp((r - H * .12) / (H * .58 - H * .12))); };
const STETH_ON = heldSteth520({});                     // the chestpiece out beyond his right paw, pressed on the trunk
// the park through a camera: world point c at screen sp, zoom z; o.world(cam) for things in the world
const park = (c, z, sp, o = {}) => stageBG("park520", c, z, sp, o);
const W2S = (c, z, sp, x, y) => [sp[0] + (x - c[0]) * z, sp[1] + (y - c[1]) * z];

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the park close: Pip big at the trunk of the tall tembusu, his toy stethoscope's chestpiece pressed on the
// bark, listening hard; SHHH! in the air; DOES A TREE / NEED A HEART?
const OPC = [1240, 790], OPZ = 1.55, OPS = [980, 700];
function openFirst(t) { window.JOGON520 = 1; const r = openFirst0(t); window.JOGON520 = 0; return r; }
function openFirst0(t) { const ey = 930, [ex] = W2S(OPC, OPZ, OPS, TREE520.x - trunkHalf(ey), ey), sy = W2S(OPC, OPZ, OPS, 0, ey)[1], [px, py] = pipAtTrunk(ex, sy, 700);
  return park(OPC, OPZ, OPS) + stageCast("pip", px, py, 700, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: STETH_ON }); }
const hookBig = (t) => slamV2("DOES A TREE", 112, 80, "#fff", clamp((t + .25) / .3), 1290) + slamV2("NEED A HEART?", 222, 80, P.sun, clamp((t + .15) / .3), 1290);
const hookWords = () => T(960, 70, "DOES A TREE NEED A HEART?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the park wide: Pip at the trunk with his stethoscope; Momo and Basil standing on the grass at the left
const WIDEC = [960, 540];
function parkWide(t, o = {}) { const ey = 905, ex = TREE520.x - trunkHalf(ey), [px, py] = pipAtTrunk(ex, ey, 380);
  let s = park(WIDEC, 1, [960, 540]);
  s += stageCast("momo", o.mx || 360, 1050, 360, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  s += stageCast("basil", o.bx || 660, 1055, 380, t, { poses: o.bp || [[0, "sit"]], look: 3, ...(o.bo || {}) });
  s += stageCast("pip", px, py, 380, t, { poses: o.pp || [[0, "sit"]], look: 3, noreact: true, held: STETH_ON, ...(o.po || {}) });
  return s; }
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip big at the tembusu, his stethoscope pressed on the trunk (SHHH!); the big words */
  { t0: 0, kind: "INS", subj: ["pip", "tembusu"], scene: "hook", label: "INSERT (the first frame): a park connector by day: Pip presses a toy stethoscope to the trunk of a tall tembusu tree, listening hard (SHHH!): Shh! Water has to get up this tall tree somehow. I'm listening for its pump!; DOES A TREE NEED A HEART?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .3, 420, 290, "SHHH!", { size: 54, d: 1.4, rot: -8 }) + say("o001", 1340, 470, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip still listening at the trunk */
  { t0: kwCut("o001", "o002", "kwpump"), kind: "WIDE", subj: ["pip", "momo", "basil", "tembusu"], scene: "hook", label: "WIDE: the park connector: Momo and Basil have come in; Pip at the tall tembusu with his toy stethoscope on the trunk; Momo: Pip, what are you doing?",
    render: (t) => parkWide(t, { mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 700, 430, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (sure: blood just flows by itself), the park soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: Trees don't need a pump. Neither do we. Blood just flows by itself. Obviously. (arms crossed before and after)",
    render: (t) => park([700, 700], 2.2, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>`
      + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 700, 260, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (curious: hear anything yet?), the stethoscope on the trunk in a round panel beside her (a teal ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "stethoscope"], scene: "hook", label: "CLOSE-UP: Momo: Hmm. Hear anything yet? (curious; the stethoscope pressed on the bark in a round panel; a teal ground)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 41) + roundPanel(1420, 600, 290, park([TREE520.x - 60, 860], 2.6, [1420, 600]) + TF(1420 - 40 - 58, 640, 1.2, `<g transform="scale(-1 1)">${stethAlone520(1)}</g>`), "#BFE3F5", "sp520")
      + stageCast("momo", 620, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1080, 150, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the tembusu by the park connector (another angle: lower, closer); Heart arrives (Momo and Basil wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "tembusu"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the tall tembusu by the park connector (Momo and Basil wave; Pip still listening)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1100, 860], z = 1.25, sp = [1100, 890], ey = 881, ex = W2S(c, z, sp, TREE520.x - trunkHalf(ey), ey)[0], sy = W2S(c, z, sp, 0, ey)[1], [px, py] = pipAtTrunk(ex, sy, 430);
      return park(c, z, sp) + stageCast("momo", 300, 1070, 410, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3, jump: [[MK("hinv"), 12]] })
        + stageCast("basil", 690, 1075, 430, t, { poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: 3 }) + stageCast("pip", px, py, 430, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: STETH_ON, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["BOTH"], ["NEITHER"], ["ONLY THE", "HUMAN"]];
const CARDC = ["#C2410C", "#2F6FD6", "#0A8F6A"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic520(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 900 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 1000 ? 905 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "Which of them has a pump to move things along?";
// 7 INSERT: the tembusu cut away (its tubes lit: water up, food down) and a body outline (its blood vessels lit), side by side on a pale
// green ground: A TRANSPORT SYSTEM under each; 8 INSERT: the same two on a lilac ground, a PUMP? chip on each (the question on screen)
const TQ = { x: 600, y: 930, H: 620 }, BQ = { x: 1240, y: 960, k: .74 };
// fix 12 Dec (audit): the tembusu and the person are drawn the same height; a real tembusu grows 20-30 m, so every side-by-side says NOT TO SCALE
const NOTSCALE520 = () => LAB(TF(1710, 1032, 1, tpill(0, 0, "NOT TO SCALE", 28, "#5C6670", "#fff", { w: 700 })));
function twoSystems(t, o = {}) { return TF(TQ.x, TQ.y, 1, tembusu520(t, { H: TQ.H, see: 1, water: o.lit ? 1 : .6, food: o.lit ? 1 : .6, roots: 1 }))
    + TF(BQ.x, BQ.y, BQ.k, body519(t, { dim: o.lit ? 0 : .3, lit: { heart: 1, vessels: 1 }, flow: o.lit ? 1 : 0 })); }
function shotTwoSys(t, h) { return plainBackdrop({ c0: "#F2FBEA", c1: "#D6EEC2" }) + twoSystems(t, { lit: t >= MK("kwtransport") - .2 })
    + (h ? host("basil", 1720, 1075, 400, t, "l102g", "thinking", "arms_crossed", { flip: true }) + chipA(t, LB("l102g") - .6, 920, 150, "BOTH MOVE THINGS AROUND", 40, "#fff", "#2F5F88") : "")
    + chipA(t, MK("lplants") - .1, TQ.x, 1010, "PLANTS", 46, "#fff", "#2E7A28") + chipA(t, MK("lhumans") - .1, BQ.x, 1010, "HUMANS", 46, "#fff", "#7A1630")
    + chipA(t, MK("kwtransport") + 2.6, 860, 150, "A TRANSPORT SYSTEM IN EACH", 40, P.sun) + NOTSCALE520(); }
function shotPumpQ(t) { const a = LA("l103") - .1;
  return softGround("#EFE8FA", "#FFFFFF", 81) + TF(TQ.x + 40, TQ.y + 40, 1, tembusu520(t, { H: TQ.H, see: 1, water: .8, food: .8 })) + TF(BQ.x - 20, BQ.y + 20, BQ.k, body519(t, { lit: { heart: 1, vessels: 1 } }))
    + pq(t, a, TQ.x + 40, 800, 0) + pq(t, a + .2, BQ.x - 20, 200, 1.6) + NOTSCALE520(); }
// fix 12 Dec: the two PUMP? chips breathe (the question held on screen)
const pq = (t, t0, x, y, ph) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4) * (1 + .05 * Math.sin(t * 4.5 + ph)), tpill(0, 0, "PUMP?", 64, P.sun, P.ink, { w: 700 })));
// v2: the tall tembusu alone (v 0: TRAVEL INSIDE?; v 1: its top leaves ringed: TOP LEAVES, WATER? HOW?) and the body outline (AND INSIDE YOU?)
const TP = { x: 760, y: 1000, H: 800 };
function shotTreeQ(t, v) { const H = TP.H, tip = [TP.x - H * .1, TP.y - H * .8 - H * .3 * .75];
  const s = plainBackdrop({ c0: "#E6F4FF", c1: "#BFE0F6" }) + `<rect y="${TP.y}" width="1920" height="${1080 - TP.y}" fill="#8FC76A"/><path d="M0 ${TP.y} H1920" stroke="#4FA23A" stroke-width="8"/>` + TF(TP.x, TP.y, 1, tembusu520(t, { H }));
  if (v === 0) return s + TF(1380, 520, spring(t, MK("ltravel") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "TRAVEL INSIDE?", 56, P.sun, P.ink, { w: 700 })) + T(1380, 640, "?", 120, "#2F5F88");
  return s + LAB(redTrace(ringTrace(tip[0], tip[1] + 40, 150), clamp((t - LA("l102c") - .1) / .6), 9)) + chipA(t, MK("ltop") - .1, 1330, 240, "TOP LEAVES", 50, "#fff", "#2E7A28") + leadA(t, MK("ltop") - .1, 1120, 250, tip[0] + 150, tip[1] + 40)
    + chipA(t, LB("l102c") - .5, 1330, 420, "WATER? HOW?", 50, "#fff", WAT515.dk)
    + [0, 1, 2].map((i) => OP(clamp((t - LB("l102c") + .3) / .5), wdrop515(1330 + (i - 1) * 70, 560 + 12 * Math.sin(t * 3 + i * 2), 22))).join("")
    + LAB(OP(clamp((t - LA("l102c")) / .5), `<path d="M${TP.x + 230} ${TP.y - 40} V${tip[1] + 200}" stroke="${WAT515.dk}" stroke-width="8" stroke-dasharray="18 20" stroke-dashoffset="${n2(-t * 60)}" fill="none"/>`)); }
function shotBodyQ(t) { const B = { x: 760, y: 1040, k: .95 };
  return plainBackdrop({ c0: "#FFF6F4", c1: "#F4D9DD" }) + TF(B.x, B.y, B.k, body519(t, { dim: .55, lit: { heart: .5 } }))
    + TF(1380, 480, spring(t, MK("lyou") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "AND INSIDE YOU?", 54, P.sun, P.ink, { w: 700 })) + youPill(1380, 620, 1.3); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* v2 SOCRATIC (20 Dec 2026): TRANSPORT worked out by the buddies (l102-l102h): the tall tree (does anything travel inside?), Basil's guess,
     the top leaves (how do they get water?), Momo (water travels up), the body (and inside you?), Pip (food and water reach every part),
     Basil (both move things around) as a host beside the two systems, then Heart names TRANSPORT */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["tembusu"], scene: "pick", label: "INSERT: Pip's tall tembusu on a sky ground: TRAVEL INSIDE?", render: (t) => shotTreeQ(t, 0) + HUD(t) },
  { t0: gapCut("l102", "l102b"), kind: "CU", subj: ["basil", "tree"], scene: "pick", label: "CLOSE-UP: Basil (the tembusu in a round panel): No. Trees just stand there. Obviously.",
    render: (t) => cuWith(t, "basil", "l102b", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 91, pic: treePic({}), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("lstand") - .1, px, py + r + 50, "JUST STANDS THERE?", 40, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("l102b", "l102c"), kind: "INS", subj: ["tembusu-top"], scene: "pick", label: "INSERT: the tembusu: its top leaves ringed in red, far above the ground: TOP LEAVES, WATER? HOW?", render: (t) => shotTreeQ(t, 1) + HUD(t) },
  { t0: gapCut("l102c", "l102d"), kind: "CU", subj: ["momo", "tree-water"], scene: "pick", label: "CLOSE-UP: Momo (the tembusu cut away in a round panel, blue water drops rising up the trunk): Ooh! Water must travel up inside the tree!",
    render: (t) => cuWith(t, "momo", "l102d", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 93, pic: treePic({ see: 1, water: 1, foodA: 0 }), pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("lup") - .1, px, py + r + 50, "WATER TRAVELS UP!", 44, "#fff", WAT515.dk) }) + HUD(t) },
  { t0: gapCut("l102d", "l102e"), kind: "INS", subj: ["body-you"], scene: "pick", label: "INSERT: a body outline, faint: AND INSIDE YOU?", render: (t) => shotBodyQ(t) + HUD(t) },
  { t0: gapCut("l102e", "l102f"), kind: "CU", subj: ["pip", "body-flow"], scene: "pick", label: "CLOSE-UP: Pip (the body outline in a round panel, its blood vessels lighting up): Um... food and water reach every part of me.",
    render: (t) => cuWith(t, "pip", "l102f", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 95, pic: (t, px, py, r) => bodyPic({ dim: .35, lit: { heart: 1, vessels: clamp((t - MK("lfood") + .3) / .8) }, flow: clamp((t - MK("lfood") + .3) / .8) })(t, px, py, r), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("lfood") - .1, px, py - r - 50, "FOOD AND WATER", 42, "#fff", "#2F5F88") + chipS(t, LB("l102f") - .5, px, py + r + 50, "TO EVERY PART", 44) }) + HUD(t) },
  { t0: gapCut("l102f", "l102g"), kind: "CU", subj: ["basil", "two-systems"], scene: "pick", label: "CLOSE-UP: Basil (the tembusu and a body outline side by side in a round panel, both flowing): Hmm. So plants and humans both move things around. Noted.",
    render: (t) => cuWith(t, "basil", "l102g", { side: "R", g0: "#2A4A3A", g1: "#3E6A50", seed: 117, pic: bothPic(), pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, LB("l102g") - .6, px, py + r + 50, "BOTH MOVE THINGS AROUND", 38, "#fff", "#2F5F88") }) + HUD(t) },
  /* 7 INSERT: the tembusu cut away and a body outline, each with its tubes lit (TRANSPORT pops as Heart names it) */
  { t0: gapCut("l102g", "l102h"), kind: "INS", subj: ["two-systems"], scene: "pick", label: "INSERT: side by side: the tembusu (cut away: water-carrying and food-carrying tubes lit) and a body outline (blood vessels lit): PLANTS, HUMANS (TRANSPORT pops)", render: (t) => shotTwoSys(t) + HUD(t) },
  /* 8 INSERT: the two with a PUMP? chip on each (the question on screen) */
  { t0: kwCut("l102h", "l103", "kwtransport"), kind: "INS", subj: ["pump-q"], scene: "pick", label: "INSERT: the tembusu and the body outline, a PUMP? chip on each (the question on screen)", render: (t) => shotPumpQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 BOTH, 2 NEITHER, 3 ONLY THE HUMAN: a tree and a person, each with a PUMP or NO PUMP tag), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3); Pip says his (both)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "cheer"]], look: -3 }) + say("p101", 760, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (neither: blood just flows by itself. Obviously.)",
    render: (t) => softGround("#6A3A8A", "#9A6AC0", 61) + TF(360, 720, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 780, 300, t, { maxW: 600 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (only the human: the heart is our pump!)",
    render: (t) => softGround("#0A6A4E", "#1E8A6A", 71) + TF(1560, 700, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "cheer"]] }) + say("p103", 1140, 300, t, { maxW: 620 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a tree and a person with "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic520(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 3). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
