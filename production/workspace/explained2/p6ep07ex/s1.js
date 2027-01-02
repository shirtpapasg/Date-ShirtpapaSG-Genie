// s1.js: P6 EP7 Explained "Potential Energy: Gravitational, Elastic, Chemical | What Is Hiding in a Wound-Up Toy? | P6 EP7" (22 Dec 2026):
// THE COLD OPEN (the void deck: Pip sits by his wound-up toy car, the key's last turns (CLICK-CLICK!), and pats it as if it were asleep: "All
// wound up, but not moving. Um... so it has no energy at all!"; WHAT IS HIDING IN THIS TOY? from the first frame; Basil and Momo have come in
// (a cut: no walk poses); Momo: it wants to zoom off!; Basil: full of kinetic energy, just waiting (a GREY chip; KINETIC ENERGY pops); Heart
// arrives), THE PICK (a toy car wound up, then held still: WOUND UP, HELD STILL, NOT MOVING; WHAT ENERGY DOES THE WOUND-UP TOY HAVE?; 1 NO
// ENERGY, 2 KINETIC ENERGY, 3 ELASTIC POTENTIAL ENERGY (POTENTIAL ENERGY and ELASTIC pop)), THE LOCK-IN and THE PICKS (Pip 1, Basil 2, Momo 3).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P6 EP6 Explained v2's s1.js (its helpers, the lock-in card and the score bar); the void deck is p6e06art.js, the toy p6e07art.js.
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
// P6 EP7: a chip high on the left keeps between the logo and the bubble (x 430..940): a long one is set smaller
const fitTop = (txt, size) => { let z = size; while (z > 26 && tw(txt, z, 700) + z * 1.5 + 12 > 520) z -= 2; return z; };
const chipOver = (mk, txt, size = 44, fill = P.sun, ink = P.ink) => (t, px, py, r) => { const hi = py - r < 260 && px < 960, sz = hi ? fitTop(txt, size) : size; return chipS(t, (typeof mk === "number" ? mk : MK(mk)) - .1, hi ? Math.max(px, 430 + (tw(txt, sz, 700) + sz * 1.5) / 2 + 6) : px, py - (r + 50), txt, sz, fill, ink); };   // P6 EP7: a chip high up stays right of the logo
// P6 EP6 v2: two chips on one close-up (the first above the round picture, the second below it), each popping on its own word
// P6 EP7: on a right-hand close-up (the picture at the left, the bubble under it) both chips stand above the picture, the second under the first
const chipOver2 = (a, b) => (t, px, py, r) => {
  const mt = (m) => (typeof m === "number" ? m : MK(m)) - .1;
  if (px < 960) {   // stacked above the picture, a little smaller, and kept right of the logo (its pill ends near x 400)
    const sz1 = fitTop(a[1], Math.min(a[2] || 44, 38)), sz2 = fitTop(b[1], Math.min(b[2] || 44, 38)), cx = (txt, sz) => Math.max(px, 430 + (tw(txt, sz, 700) + sz * 1.5) / 2 + 6);
    return chipS(t, mt(a[0]), cx(a[1], sz1), py - r - 104, a[1], sz1, a[3] || P.sun, a[4] || P.ink) + chipS(t, mt(b[0]), cx(b[1], sz2), py - r - 40, b[1], sz2, b[3] || P.sun, b[4] || P.ink);
  }
  return chipOver(...a)(t, px, py, r) + chipS(t, mt(b[0]), px, py + r + 50, b[1], b[2] || 44, b[3] || P.sun, b[4] || P.ink);
};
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

/* ---------------------------------------------------------------- THE VOID DECK (BG.deck606) and the toy ---------------------------------------------------------------- */
// the void deck through a camera: world point c at screen sp, zoom z; the toy car is a world prop drawn through the same camera
const deck = (c, z, sp, o = {}) => stageBG("deck606", c, z, sp, o);
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen
// where things are in the void deck (world): Pip sits by his toy car at the left; Basil and Momo have come in at the right
const TOYW = [1010, 1012], TOYK = .75, PIPW7 = [700, 1016], BASW7 = [1440, 1012], MOMW7 = [1720, 1018];
const toyAt = (c, z, sp, t, o = {}) => stageFG(stageCam(c, z, sp), TF(o.x !== undefined ? o.x : TOYW[0], TOYW[1], TOYK, toy707(t, o)));
// CLICK-CLICK!: Pip's last turns of the key in the first 0.9 s; then the toy sits still, the key held
const KEYT = (t) => 540 * eo(clamp(t / .9));
const OPC = [860, 900], OPZ = 1.7, OPS = [760, 700];
function openFirst(t) { const [x, y] = W2S(OPC, OPZ, OPS, ...PIPW7);
  return deck(OPC, OPZ, OPS) + stageCast("pip", x, y, 350 * OPZ, t, { poses: [[0, "pointing"]], look: 3, noreact: true }) + toyAt(OPC, OPZ, OPS, t, { key: KEYT(t) }); }
const hookBig = (t) => slamV2("WHAT IS HIDING", 112, 78, "#fff", clamp((t + .25) / .3), 1360) + slamV2("IN THIS TOY?", 222, 78, P.sun, clamp((t + .15) / .3), 1360);
const hookWords = () => T(960, 92, "WHAT IS HIDING IN THIS TOY?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the void deck wide: Pip by his toy at the left, Basil and Momo standing at the right
const WIDEC = [960, 640], WIDEZ = 1, WIDES = [960, 640];
function deckWide(t, o = {}) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w);
  let s = deck(WIDEC, WIDEZ, WIDES);
  s += stageCast("pip", ...P0(PIPW7), 350, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  s += toyAt(WIDEC, WIDEZ, WIDES, t, o.toy || { key: 540 });
  s += stageCast("basil", ...P0(BASW7), 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  s += stageCast("momo", ...P0(MOMW7), 370, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  return s; }
// the toy alone in a round picture (the close-ups)
const toyPic = (o = {}) => objPic((t) => `<rect x="-300" y="120" width="600" height="200" fill="#DCCFB2"/>` + TF(0, 122, 1.15, toy707(t, { key: 540, ...o })), "#FFF0D8", 1);
// the cold open's close-ups: no score bar yet (it appears at the pick), only the logo
const hCU = (prev, id, who, sub, label, o) => ({ ...CU(prev, id, who, sub, label, o), render: (t) => cuWith(t, who, id, o) + LOGO(t) });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip big beside his toy car on the void-deck floor, the key's last turns (CLICK-CLICK!); the big words */
  { t0: 0, kind: "INS", subj: ["pip", "toy"], scene: "hook_toy", label: "INSERT (the first frame): the void deck: Pip pats his wound-up toy car on the floor (CLICK-CLICK!: the key's last turns): All wound up, but not moving. Um... so it has no energy at all!; WHAT IS HIDING IN THIS TOY?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .05, 1250, 520, "CLICK-CLICK!", { size: 58, d: .9, rot: -6 }) + say("o001", 1300, 430, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Basil and Momo have come in (a cut: no walk poses); Pip by his toy */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "basil", "momo", "toy"], scene: "hook_toy", label: "WIDE: the void deck: Basil and Momo have come in; Pip sits by his toy car; Basil: Pip, what are you doing?",
    render: (t) => deckWide(t, { pp: [[0, "pointing"]], bp: [[0, "thinking"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 1200, 420, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (bright: it wants to zoom off!), the toy in a round panel */
  hCU("o002", "o003", "momo", "zoom-off", "the toy car", { scene: "hook_toy", side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 31, pic: toyPic({ tremble: 1 }), pre: "surprised", post: "cheer", over: chipOver("ozoom", "IT WANTS TO ZOOM OFF!", 44, P.sun) }),
  /* 4 CLOSE-UP: Basil (sure: full of kinetic energy, just waiting; a GREY chip: the test will prove him wrong); KINETIC ENERGY pops */
  hCU("o003", "o004", "basil", "ke-guess", "the toy car", { scene: "hook_toy", g0: "#123A2C", g1: "#1E5A44", seed: 41, pic: toyPic(), pre: "arms_crossed", post: "arms_crossed", over: (t, px, py, r) => chipS(t, MK("owait") - .1, px, py + r + 50, "FULL OF KINETIC ENERGY?", 40, "#fff", GREY) }),
  /* 5 WIDE (the welcome): the trio round the toy (another angle: lower, the toy bigger); Heart arrives (Pip and Momo wave) */
  { t0: SCN.welcome_toy.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "toy"], scene: "welcome_toy", label: "WIDE: Heart arrives: the trio round the toy car (Pip and Momo wave; Basil arms crossed)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1100, 860], z = 1.12, sp = [960, 760], P0 = (w) => W2S(c, z, sp, ...w);
      return deck(c, z, sp) + stageCast("pip", ...P0([760, PIPW7[1]]), 350 * z, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 }) + toyAt(c, z, sp, t, { key: 540 })
        + stageCast("basil", ...P0([1420, BASW7[1]]), 380 * z, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3, noreact: true, jump: [[MK("hinv"), 10]] })
        + stageCast("momo", ...P0([1660, MOMW7[1]]), 370 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["NO", "ENERGY"], ["KINETIC", "ENERGY"], ["ELASTIC POTENTIAL", "ENERGY"]];
const CARDC = ["#D9452B", "#6A4FB8", "#1F7FB0"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80) scale(.75)">${cardPic707(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// fix pass 12 Dec (audit: still answer cards): o.bob(n) a small up-and-down per card, o.shine(n) 0..1 a light sweeping across a card
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + (o.bob ? o.bob(n) : 0), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })
  + (o.shine && o.shine(n) > 0 && o.shine(n) < 1 ? `<clipPath id="shn${n}"><rect x="-230" y="-250" width="460" height="500" rx="34"/></clipPath><g clip-path="url(#shn${n})"><path d="M${n2(-420 + 840 * o.shine(n))} -260 l120 0 l-200 520 l-120 0Z" fill="#fff" opacity=".45"/></g>` : ""))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "What energy does the wound-up toy have?";
// 7 INSERT: a pale ground: the toy car on a strip of floor, big; the key turns (wound up), then stops (held still): WOUND UP, HELD STILL, NOT MOVING
function shotHeld(t) { const t0 = gapCut("l101", "l102"), hk = MK("lheld") - .1, k = t < hk ? 900 * clamp((t - t0) / (hk - t0)) : 900;
  return softGround("#E4F3FF", "#FFFFFF", 71) + `<rect x="0" y="820" width="1920" height="260" fill="#DCCFB2"/><path d="M0 820 H1920" stroke="#BDB2A0" stroke-width="6"/>`
    + TF(960, 830, 1.7, toy707(t, { key: k, wind: lerp(.3, 1, clamp((t - t0) / (hk - t0))) }))
    + chipA(t, MK("lwound") - .1, 520, 220, "WOUND UP", 48, P.sun) + chipA(t, MK("lheld") - .1, 960, 160, "HELD STILL", 48, "#fff", "#2F6FD6") + chipA(t, MK("lnot") - .1, 1400, 220, "NOT MOVING", 48, "#fff", "#2B2147"); }
// 8 INSERT: a deep navy ground: the toy and a big "?" in a round panel; the question
function shotQuestion(t) { return softGround("#1A2350", "#2A3570", 81) + TF(0, 8 * Math.sin(t * 1.7), 1, roundPanel(960, 520, 330, `<rect x="630" y="190" width="660" height="660" fill="#E6F2FF"/>` + TF(960, 520, 1.05 + .02 * Math.sin(t * 2.3), cardPic707(t, 0)), "#E6F2FF", "q707")); }
const cardsIns = (t) => [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 540, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 540 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("");
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the toy wound up, then held still */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["toy-held"], scene: "pick", label: "INSERT: a toy car wound up (its key turning), then held still: WOUND UP, HELD STILL, NOT MOVING", away: 1, render: (t) => shotHeld(t) + HUD(t) },
  /* 8 INSERT: the question */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["question"], scene: "pick", label: "INSERT: the toy and a big ? in a round panel; WHAT ENERGY DOES THE WOUND-UP TOY HAVE?", render: (t) => shotQuestion(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read (POTENTIAL ENERGY pops under them) */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 NO ENERGY, 2 KINETIC ENERGY, 3 ELASTIC POTENTIAL ENERGY), each lighting as it is read (POTENTIAL ENERGY pops)",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + cardsIns(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9b INSERT: card 3 big (ELASTIC POTENTIAL ENERGY): new to it? just take a guess! (ELASTIC pops) */
  { t0: kwCut("l104", "l104b", "kwpe"), kind: "INS", subj: ["card3"], scene: "pick", label: "INSERT: card 3 big, its spring glowing: NEW TO ELASTIC POTENTIAL ENERGY? JUST TAKE A GUESS! (ELASTIC pops)", away: 1,
    render: (t) => softGround("#2A1E5A", "#3E2E7A", 91) + TF(620, 560, 1.25 + .02 * Math.sin(t * 2), x2fixCard(t, 3, { glow: .5 + .3 * Math.sin(t * 3) })) + chipA(t, MK("lguess") - .1, 1340, 300, "JUST TAKE A GUESS!", 50, P.sun) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: kwCut("l104b", "l105", "kwela"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3; Pip says his first (the script's order) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3); Pip says his (no energy: it is not doing anything)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "cheer"], [SCN.picks.t0 + 1.4, "sit"]], look: -3 }) + say("p101", 960, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (kinetic energy: it is ready to zoom. Obviously.)",
    render: (t) => softGround("#123A2C", "#1E5A44", 131) + TF(1560, 700, .55, x2fixCard(t, 2)) + stageCast("basil", 640, 1420, 1170, t, { look: 2, poses: [[0, "arms_crossed"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (bright) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (the wound-up spring is storing it!)",
    render: (t) => softGround("#8A2E1E", "#B04A32", 141) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("momo", 1290, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "cheer"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the two trains and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.66)">${cardPic707(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 93, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [590, 960, 1330], 838, .76, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1715, 800, "LOCK IT IN!", 46, P.sun, { ls: 3 }))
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
