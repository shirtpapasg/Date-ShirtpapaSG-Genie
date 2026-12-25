// s1.js: P6 EP6 Explained "Kinetic Energy: Speed, Mass | Same Speed, More Passengers: Which Has More Energy? | P6 EP6" (10 Dec 2026):
// THE COLD OPEN (the void deck: Basil has set two identical toy trucks at the top of a short plank ramp, one heaped with marbles, one empty, a
// paper cup at the foot of each lane, a ruler across the top holding them: "Same ramp, same speed, same push on the cups. Mass does not
// matter. Obviously."; SAME SPEED: WHICH HAS MORE ENERGY? and RUMBLE! (an MRT train passing on the viaduct beyond the open side) from the
// first frame; SPEED and MASS pop on Basil's two breaths; Momo and Pip have come in (a cut: no walk poses); Momo: Basil, what are you doing?;
// Pip: the empty one is lighter, maybe it pushes harder?; Momo: the full one looks so heavy!; Heart arrives (ENERGY pops)), THE PICK (two MRT
// trains at the same speed, one packed, one empty; WHICH HAS MORE KINETIC ENERGY? (KINETIC ENERGY pops); 1 THE PACKED TRAIN, 2 THE SAME,
// 3 THE EMPTY TRAIN), THE LOCK-IN and THE PICKS (Basil 2, Pip 3, Momo 1: the script's order).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P6 EP3 Explained's s1.js (its helpers, the lock-in card and the score bar); the void deck set, the ramp, the trucks, the cups and
// the trains are p6e06art.js.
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
/* fix pass (teacher: every chip 40 px inside the frame): a chip is kept whole inside the margin, whatever x, y it was given */
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => { if (t < t0) return ""; const hw = (tw(txt, size, 700) + size * 1.5) / 2, hh = size * 1.75 / 2;
  return LAB(TF(clamp(x, 40 + hw, 1880 - hw), clamp(y, 40 + hh, 1040 - hh), spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 }))); };
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
/* ---- v2 SOCRATIC (22 Dec 2026): Heart asks on an insert (a blue ask chip), a buddy answers in a close-up beside a round picture; a wrong
   guess in a GREY chip (P6 EP5 v2's act / chipS / cuWith / CU / chipOver / askChip, unchanged) ---- */
const act = (ids, pre = "thinking", post = "sit", mid = "thinking") => { ids = [].concat(ids); const p = [[0, pre]]; ids.forEach((id, i) => { p.push([LA(id) - .15, "sit"]); p.push([LB(id) + .12, i === ids.length - 1 ? post : mid]); }); return p; };
const chipS = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = P.ink) => { const hw = (tw(txt, size, 700) + size * 1.5) / 2 + 6; return chipA(t, t0, Math.max(40 + hw, Math.min(1880 - hw, x)), Math.max(40 + size, Math.min(1040 - size, y)), txt, size, fill, ink); };
function cuWith(t, who, ids, o) { const L = o.side !== "R", px = L ? 1440 : 500, py = L ? 770 : 480, r = o.r || (L ? 230 : 260);
  return softGround(o.g0, o.g1, o.seed || 7) + roundPanel(px, py, r, o.pic(t, px, py, r), o.pbg || "#FFF8EC", "cw" + (o.seed || 7))
    + (o.over ? o.over(t, px, py, r) : "")
    + stageCast(who, o.cx || (L ? 640 : 1300), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const fullPic = (fn, cx = 960, cy = 540, z = 1) => (t, px, py, r) => { const k = z * 2.3 * r / 1080; return TF(px - cx * k, py - cy * k, k, fn(t)); };
const objPic = (fn, bgc, k = 1, dy = 0) => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + dy * r / 260, k * r / 260, fn(t));
const CU = (prev, id, who, sub, label, o) => ({ t0: o.t0 !== undefined ? o.t0 : gapCut(prev, id), kind: "CU", subj: [who, sub], scene: o.scene || "zoom",
  label: `CLOSE-UP: ${BNAME[who]} (${label}): ${[].concat(o.ids || id).map((i) => TL.lines[i].text).join(" ")}`, ...(o.away ? { away: 1 } : {}),
  render: (t) => cuWith(t, who, o.ids || id, o) + HUD(t) });
const chipOver = (mk, txt, size = 44, fill = P.sun, ink = P.ink) => (t, px, py, r) => chipS(t, (typeof mk === "number" ? mk : MK(mk)) - .1, px, py - (r + 50), txt, size, fill, ink);
// P6 EP6 v2: two chips on one close-up (the first above the round picture, the second below it), each popping on its own word
const chipOver2 = (a, b) => (t, px, py, r) => chipOver(...a)(t, px, py, r) + chipS(t, (typeof b[0] === "number" ? b[0] : MK(b[0])) - .1, px, py + r + 50, b[1], b[2] || 44, b[3] || P.sun, b[4] || P.ink);
const GREY = "#8E86A8";   // a buddy's guess that the test will prove wrong
const askChip = (t, t0, x, y, txt, size = 44) => chipS(t, t0, x, y, txt, size, "#fff", "#2F6FD6");
// P6 EP6's round pictures (code art): a battery, the power rail, sparkles, a lightning-bolt ENERGY spark
const batteryArt = () => `<g transform="rotate(-12)"><rect x="-70" y="-150" width="140" height="300" rx="22" fill="#2B2147" stroke="${P.ink}" stroke-width="8"/><rect x="-70" y="-150" width="140" height="110" rx="22" fill="#F2B233"/><rect x="-70" y="-60" width="140" height="20" fill="#F2B233"/><rect x="-32" y="-180" width="64" height="34" rx="8" fill="#B8B0A0" stroke="${P.ink}" stroke-width="6"/>` + T(0, 60, "+", 90, "#fff") + `</g>`;
const boltArt = (k = 1) => `<path d="M${30 * k} ${-150 * k} L${-70 * k} ${20 * k} L${-5 * k} ${20 * k} L${-30 * k} ${150 * k} L${75 * k} ${-30 * k} L${10 * k} ${-30 * k}Z" fill="${P.sun}" stroke="${P.ink}" stroke-width="${8 * k}" stroke-linejoin="round"/>`;
const sparkleArt = (t) => [[-90, -60, 1], [80, -90, .7], [40, 70, .9], [-60, 100, .6], [120, 40, .5]].map(([x, y, k], i) => { const s = k * (1 + .2 * Math.sin(t * 4 + i * 1.7));
  return TF(x, y, s, `<path d="M0 -60 Q8 -8 60 0 Q8 8 0 60 Q-8 8 -60 0 Q-8 -8 0 -60Z" fill="#FFE27A" stroke="#E0A800" stroke-width="5"/>`); }).join("");
const railArt = (t) => `<rect x="-300" y="60" width="600" height="26" fill="#8E97A4"/><rect x="-300" y="-10" width="600" height="34" rx="6" fill="#F2C230" stroke="${P.ink}" stroke-width="6"/>` + [...Array(6)].map((_, i) => `<rect x="${-280 + i * 110}" y="86" width="60" height="22" fill="#8A6A48"/>`).join("")
  + OP(.6 + .4 * Math.sin(t * 7), TF(0, -110, .55, boltArt(1)));

/* ---------------------------------------------------------------- THE VOID DECK (BG.deck606) ---------------------------------------------------------------- */
// the void deck through a camera: world point c at screen sp, zoom z; the ramp set is a world prop drawn through the same camera
const deck = (c, z, sp, o = {}) => stageBG("deck606", c, z, sp, o);
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen, through the same (clamped) camera as stageBG
const rampProps = (c, z, sp, t, o = {}) => stageFG(stageCam(c, z, sp), rampSet606(t, o));
// RUMBLE! as each MRT train passes on the viaduct (p6e06art.js deckTrain606: one every TRAINP606 s); at the train's screen position
const RUMBLET = (i) => TRAIN0606 + i * TRAINP606 + 1.6;   // RUMBLE! once a pass, while the train is in the open side (the first at -0.48 s: on screen at 0:00)
const rumbleAt = (t, c, z, sp, sz = 50) => { let s = ""; for (let i = 0; i < 60; i++) { const t0 = RUMBLET(i); if (t0 > t + .1) break; if (t - t0 > 1.6) continue;
  const [x, y] = W2S(c, z, sp, 150, 540); s += sfxWord(t, t0, Math.max(250, x + 60), Math.max(150, y), "RUMBLE!", { size: sz, d: 1.6, rot: -6 }); } return s; };
// where the buddies stand in the void deck (world): Basil to the left of the ramp's books, Pip and Momo at the right, past the cups
const BAS = [260, 1012], PIPW = [1540, 1016], MOMW = [1790, 1018];

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): close on Basil and the ramp: Basil (sitting at the left, talking), the two trucks at the top held by the
// ruler, the cups at the foot; the viaduct through the open side at the top left (the MRT train rumbling past: RUMBLE!); SAME SPEED: /
// WHICH HAS MORE ENERGY? big at the top right
const OPC = [700, 760], OPZ = 1.45, OPS = [1015, 620];   // world x 0 at the frame's left edge: the whole open side (the viaduct) in view
function openFirst(t) { const [x, y] = W2S(OPC, OPZ, OPS, BAS[0] + 10, BAS[1]);
  return deck(OPC, OPZ, OPS) + rampProps(OPC, OPZ, OPS, t, { rumble: 1 }) + stageCast("basil", x, y, 380 * OPZ, t, { poses: [[0, "pointing"]], look: 3, noreact: true }); }
const hookBig = (t) => slamV2("SAME SPEED:", 112, 78, "#fff", clamp((t + .25) / .3), 1360) + slamV2("WHICH HAS MORE ENERGY?", 222, 70, P.sun, clamp((t + .15) / .3), 1250);   /* fix pass: moved left, clear of the key-word shelf */
/* fix pass (teacher: every word 40 px inside the frame): the top question, hook words, lock-in cards and LOCK IT IN! moved in from the edges */
const hookWords = () => T(960, 92, "SAME SPEED: WHICH HAS MORE ENERGY?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the void deck wide: Basil at the left of the ramp, the ramp and the cups, Pip and Momo standing at the right
const WIDEC = [960, 640], WIDEZ = 1, WIDES = [960, 640];
function deckWide(t, o = {}) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w);
  let s = deck(WIDEC, WIDEZ, WIDES) + rampProps(WIDEC, WIDEZ, WIDES, t, o.ramp || { rumble: 1 });
  s += stageCast("basil", ...P0(o.bas || BAS), 380, t, { poses: o.bp || [[0, "sit"]], look: 3, noreact: true, ...(o.bo || {}) });
  s += stageCast("pip", ...P0(PIPW), 350, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  s += stageCast("momo", ...P0(MOMW), 370, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  return s; }
// one truck alone in a round panel (the close-ups): the empty one (Pip) or the full one (Momo), on a strip of floor
const truckPanel = (t, full, x, y, r, bgc, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="${bgc}"/><rect x="${x - r}" y="${y + r * .35}" width="${2 * r}" height="${r}" fill="#CFC6B4"/>` + TF(x, y + r * .4, 1.9, truck606(t, { full, rot: 0 })), bgc, id);
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil big beside the ramp, the trucks held at the top, the cups; the train rumbling past; the big words */
  { t0: 0, kind: "INS", subj: ["basil", "ramp", "trucks"], scene: "hook", label: "INSERT (the first frame): the void deck: Basil beside a short plank ramp, two identical toy trucks at the top (one heaped with marbles, one empty), a paper cup at the foot of each lane: Same ramp, same speed, same push on the cups. Mass does not matter. Obviously.; SAME SPEED: WHICH HAS MORE ENERGY? (RUMBLE!: an MRT train passing on the viaduct beyond)",
    render: (t) => openFirst(t) + hookBig(t) + rumbleAt(t, OPC, OPZ, OPS, 54) + say("o001", 1240, 420, t, { maxW: 600 }) + say("o001b", 1240, 420, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Momo and Pip have come in (a cut: no walk or run poses); Basil busy at his ramp */
  { t0: gapCut("o001b", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "ramp"], scene: "hook", label: "WIDE: the void deck: Momo and Pip have come in; Basil at his ramp, the two trucks at the top, the cups; Momo: Basil, what are you doing?",
    render: (t) => deckWide(t, { bp: [[0, "pointing"]], mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], pp: [[0, "thinking"]] }) + hookWords() + rumbleAt(t, WIDEC, WIDEZ, WIDES, 46) + say("o002", 1420, 420, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (unsure: the empty one is lighter, maybe it pushes harder?), the empty truck in a round panel beside him (a deep blue ground) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip", "empty-truck"], scene: "hook", label: "CLOSE-UP: Pip: Um... the empty one is lighter. Maybe it pushes harder? (thinking; the empty truck in a round panel; a deep blue ground)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 31) + truckPanel(t, false, 1400, 650, 280, "#DDF1FF", "pe606")
      + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 1080, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (wide-eyed: the full one looks so heavy!), the full truck in a round panel beside her (a deep plum ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "full-truck"], scene: "hook", label: "CLOSE-UP: Momo: Ooh, the full one looks so heavy! (surprised; the full truck, heaped with marbles, in a round panel; a deep plum ground)",
    render: (t) => softGround("#5A2A5A", "#7A3E7A", 41) + truckPanel(t, true, 520, 650, 280, "#FFF0D8", "mf606")
      + stageCast("momo", 1320, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "surprised"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "surprised"]] }) + say("o004", 840, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the ramp (another angle: lower, the ramp bigger); Heart arrives (Pip and Momo wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "ramp"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the ramp and the two trucks (Pip and Momo wave; Basil arms crossed)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1000, 840], z = 1.1, sp = [960, 760], P0 = (w) => W2S(c, z, sp, ...w);
      return deck(c, z, sp) + rampProps(c, z, sp, t, { rumble: 1 }) + stageCast("basil", ...P0([330, BAS[1]]), 380 * z, t, { poses: [[0, "arms_crossed"]], look: 3, noreact: true, jump: [[MK("hinv"), 10]] })
        + stageCast("pip", ...P0([1420, PIPW[1]]), 350 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: -3 })
        + stageCast("momo", ...P0([1660, MOMW[1]]), 370 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["THE PACKED", "TRAIN"], ["THE", "SAME"], ["THE EMPTY", "TRAIN"]];
const CARDC = ["#D9452B", "#6A4FB8", "#1F7FB0"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80) scale(.75)">${cardPic606(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// fix pass 12 Dec (audit: still answer cards): o.bob(n) a small up-and-down per card, o.shine(n) 0..1 a light sweeping across a card
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + (o.bob ? o.bob(n) : 0), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })
  + (o.shine && o.shine(n) > 0 && o.shine(n) < 1 ? `<clipPath id="shn${n}"><rect x="-230" y="-250" width="460" height="500" rx="34"/></clipPath><g clip-path="url(#shn${n})"><path d="M${n2(-420 + 840 * o.shine(n))} -260 l120 0 l-200 520 l-120 0Z" fill="#fff" opacity=".45"/></g>` : ""))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "Which train has more kinetic energy?";
// two trains on two tracks (screen): the packed one above, the empty one below, moving at the SAME speed (the same x at every moment: they run
// side by side), each with its SPEED 60 km/h chip. o.u 0..1 how far along; o.k their size; o.chips false to leave the speed chips out
function twoTrains(t, o = {}) { const k = o.k || .5, x = o.x !== undefined ? o.x : lerp(1180, 1620, o.u || 0), ys = o.ys || [500, 930], rot = x * 3.5;
  let s = ""; ys.forEach((y, i) => { s += `<rect x="-40" y="${y}" width="2000" height="22" fill="#8E97A4"/><path d="M-40 ${y} H1960" stroke="#E8EDF2" stroke-width="4"/>` + [...Array(26)].map((_, j) => `<rect x="${-40 + j * 80}" y="${y + 18}" width="40" height="14" fill="#8A6A48"/>`).join("")
    + TF(x, y, k, train606(t, { cars: 2, pax: i === 0 ? 1 : 0, rot, lines: 1 }));
    if (o.chips !== false) s += TF(x - TRAINL606 * k, y - 364 * k - 70, .9, speedChip606("60 km/h", { wob: .05 * Math.sin(t * 9 + i) })); });   /* riding above the train's roof */
  return s; }
// 7 INSERT: a pale sky ground: two MRT trains side by side at the same speed (the packed one above, the empty one below): SAME SPEED, PACKED, EMPTY
function shotTwoTrains(t) { const u = clamp((t - LA("l102") + .2) / (LB("l102") - LA("l102") + 1));
  /* fix pass 12 Dec (audit: PACKED sat below the packed train, nearer the empty one; EMPTY came too late to be seen): each label rides just
     ahead of its own train's nose, on its own track; EMPTY pops a little earlier */
  const x = lerp(1180, 1620, eio(u) * .6 + .2 * u), lx = Math.min(1790, x + 150);
  return softGround("#E4F3FF", "#FFFFFF", 71) + twoTrains(t, { u: eio(u) * .6 + .2 * u })
    + chipA(t, MK("lsame") - .1, 960, 160, "SAME SPEED", 50, P.sun) + chipA(t, MK("lpacked") - .1, lx, 410, "PACKED", 44, "#fff", "#D9452B") + chipA(t, MK("lempty") - .45, lx, 840, "EMPTY", 44, "#fff", "#1F7FB0"); }
// 8 INSERT: a deep navy ground: the two trains and a big "?" in a round panel; the question; KINETIC ENERGY pops below it
function shotQuestion(t) { return softGround("#1A2350", "#2A3570", 81) + TF(0, 8 * Math.sin(t * 1.7), 1, roundPanel(960, 470, 330, `<rect x="630" y="140" width="660" height="660" fill="#E6F2FF"/>` + TF(960, 470, 1.05 + .02 * Math.sin(t * 2.3), cardPic606(t, 0)), "#E6F2FF", "q606")); }   /* fix pass: the panel bobs */
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the two trains at the same speed, one packed, one empty */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["two-trains"], scene: "pick", label: "INSERT: two MRT trains side by side at the same speed (SPEED 60 km/h on both): SAME SPEED, PACKED (passengers at every window), EMPTY", away: 1, render: (t) => shotTwoTrains(t) + HUD(t) },
  /* 8 INSERT: the question; KINETIC ENERGY pops */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["question"], scene: "pick", label: "INSERT: the two trains and a big ? in a round panel; WHICH TRAIN HAS MORE KINETIC ENERGY? (KINETIC ENERGY pops)", render: (t) => shotQuestion(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: kwCut("l103", "l104", "kwke"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE PACKED TRAIN, 2 THE SAME: the two trains with an =, 3 THE EMPTY TRAIN), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3; Basil says his first (the script's order) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3); Basil says his (the same: same speed, same energy)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "arms_crossed"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 1240, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (the empty one? lighter things zoom)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 131) + TF(1560, 700, .55, x2fixCard(t, 3)) + stageCast("pip", 640, 1400, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "thinking"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 1 (more passengers, more mass, more energy!)",
    render: (t) => softGround("#8A2E1E", "#B04A32", 141) + TF(360, 720, .55, x2fixCard(t, 1)) + stageCast("momo", 1290, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "cheer"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the two trains and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.66)">${cardPic606(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 93, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 838, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1700, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 1). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
