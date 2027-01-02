// s1.js: P6 EP9 Explained "Energy Conversion: Chains, Chemical, Electrical | What Happens to the Energy in a Torch? | P6 EP9" (23 Dec 2026):
// THE COLD OPEN (the class whiteboard: Basil's one-step chain BATTERY -> LIGHT writes itself with a SQUEAK! (no pen in a hand: nothing is
// held, so no arm reaches anywhere); WHAT HAPPENS TO THE ENERGY? from the first frame; Pip and Momo are already there (a cut: no walking);
// Momo's guess (electrical energy first: GREY); ELECTRICAL ENERGY pops; Pip (a middle step); Heart arrives (the buddies wave)), THE PICK (the
// switched-on battery torch, TORCH (FLASHLIGHT); WHICH CHAIN IS RIGHT?; the three chain cards; ENERGY CONVERSION and CHEMICAL POTENTIAL pop),
// THE LOCK-IN and THE PICKS (Basil 1, Momo 2, Pip 3).
// DRAWING RULES (teacher, 23 Dec 2026): nobody walks (every move between places is a cut); nobody reaches: arms keep their painted length;
// nothing is held in a hand; a buddy who moves would face the way they go (none does here).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Built on P6 EP8 Explained's s1.js (its helpers, the lock-in card and the score bar); the board, the chains and the strips are p6e09art.js.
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
    + stageCast(who, o.cx || (L ? 640 : 1288), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [], nofx: !!o.nofx })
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

/* ---------------------------------------------------------------- THE CLASS WHITEBOARD (board909) ---------------------------------------------------------------- */
// board world = screen at z 1; a view zooms about a world point. The trio stand still in front of the board (feet on the floor): Pip, Momo, Basil
const BV = (c, z, inner) => `<g transform="translate(960 540) scale(${z}) translate(${-c[0]} ${-c[1]})">${inner}</g>`;
const B2S = (c, z, x, y) => [960 + (x - c[0]) * z, 540 + (y - c[1]) * z];
const PIPB = [420, 1046], MOMB = [780, 1050], BASB = [1560, 1046];
const BWRITE = (t) => ({ w: clamp((t - .25) / 3.4), arrow: clamp((t - MK("ostep") + .2) / .6) });
// the board seen wide, the trio in front of it (o.pp / o.mp / o.bp their poses; o.board the board's state)
function boardWide(t, o = {}) { const c = o.c || [960, 560], z = o.z || 1, P0 = (w) => B2S(c, z, ...w);
  return BV(c, z, board909(t, o.board || {})) + (o.noCast ? "" :
    stageCast("pip", ...P0(PIPB), 330 * z, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) })
  + stageCast("momo", ...P0(MOMB), 345 * z, t, { poses: o.mp || [[0, "sit"]], look: 2, ...(o.mo || {}) })
  + stageCast("basil", ...P0(BASB), 360 * z, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) })); }
const bigNum909 = (n) => `<g filter="url(#dropS)"><circle r="120" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/></g>` + T(0, 58, String(n), 170, P.ink);
const hookBig = (t) => slamV2("WHAT HAPPENS TO", 112, 76, "#fff", clamp((t + .25) / .3), 960) + slamV2("THE ENERGY?", 214, 82, P.sun, clamp((t + .15) / .3), 960);
const hookWords = () => T(960, 92, "WHAT HAPPENS TO THE ENERGY?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the first frame: the board close; the chain writes itself (SQUEAK!); Basil big at the right, still, pointing, then talking
function openFirst(t) { const c = [1180, 470], z = 1.0;
  return BV(c, z, board909(t, BWRITE(t))) + `<rect x="0" y="860" width="1920" height="220" fill="#C9A77A" opacity="0"/>`
    + stageCast("basil", 1560, 1270, 660, t, { flip: true, look: -3, poses: act("o001", "pointing", "arms_crossed") }); }
// round pictures for the close-ups
const torchOnPic = objPic((t) => TF(-150, 30, .5, torch808(t, { on: 1, beam: 420 })), "#E6F2FF", 1);
const boardPic = fullPic((t) => board909(t, {}), 960, 430, .62);
const oneStepPic = objPic((t) => TF(0, 0, .8, chain909(t, [["BATTERY"], ["LIGHT"]], { z: 44, aw: 120 })), "#FBFDFF", 1);
const hCU = (prev, id, who, sub, label, o) => ({ ...CU(prev, id, who, sub, label, o), render: (t) => cuWith(t, who, id, o) + LOGO(t) });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): the board close; BATTERY -> LIGHT writes itself (SQUEAK!); Basil big at the right */
  { t0: 0, kind: "INS", subj: ["basil", "board"], scene: "board", label: "INSERT (the first frame): the class whiteboard: Basil's one-step chain BATTERY -> LIGHT writes itself with one big arrow (SQUEAK!); WHAT HAPPENS TO THE ENERGY?; Basil: Torch chain, done in one step. Battery to light. Obviously.",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .35, 300, 330, "SQUEAK!", { size: 58, d: .9, rot: -6 }) + sfxWord(t, MK("ostep") - .1, 1200, 330, "SQUEAK!", { size: 50, d: .8, rot: 6 }) + say("o001", 760, 820, t, { maxW: 620 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo are already there (a cut: no walking) */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "board"], scene: "board", label: "WIDE: the whiteboard: the trio in front of it (Pip and Momo already there); the torch on the ledge; Pip: Basil, what are you doing?",
    render: (t) => boardWide(t, { pp: act("o002", "surprised", "thinking"), mp: [[0, "thinking"]], bp: [[0, "arms_crossed"]], bo: { noreact: true } }) + hookWords() + say("o002", 700, 250, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (sure, and wrong: electrical energy first: GREY); ELECTRICAL ENERGY pops */
  hCU("o002", "o003", "momo", "elec-first-guess", "the torch", { scene: "board", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 31, pic: torchOnPic, pbg: "#E6F2FF", pre: "cheer", post: "cheer", over: chipOver("ofirst", "ELECTRICAL ENERGY FIRST?", 42, "#fff", GREY) }),
  /* 4 CLOSE-UP: Pip (unsure, and right: a middle step) */
  hCU("o003", "o004", "pip", "middle-step", "the one-step chain", { scene: "board", g0: "#2A1E5A", g1: "#3E2E7A", seed: 41, pic: oneStepPic, pbg: "#FBFDFF", pre: "thinking", post: "thinking", over: chipOver("omiddle", "A MIDDLE STEP?", 46, "#fff", "#2F6FD6") }),
  /* 5 WIDE (the welcome): the board lower and closer; Heart arrives (the buddies wave once, then paws down) */
  { t0: SCN.boardhello.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "board-hello"], scene: "boardhello", label: "WIDE: Heart arrives: the trio at the whiteboard (the one-step chain on it, the torch on the ledge); the buddies wave, then paws down",
    render: (t) => { const w0 = LA("h005") + .05;
      return boardWide(t, { c: [960, 640], z: 1.12, pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0 + .7)], bp: [[0, "arms_crossed"], [w0 + 1.0, "waving"], [w0 + 2.3, "arms_crossed"]], po: { jump: [[w0 + .2, 10]] }, bo: { noreact: true, jump: [[MK("hinv"), 10]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };
const QTXT = "Which chain is right?";
// the three chain strips stacked; o.glow(n), o.stamp(n), o.x(n) a cross tag, o.k their scale
const strips3 = (t, ys, k, o = {}) => [1, 2, 3].map((n) => TF(o.xs ? o.xs[n - 1] : 960, ys[n - 1] + (o.bob ? o.bob(n) : 0), k, strip909(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, x: o.x ? o.x(n) : null }))).join("");
// the switched-on battery torch, big, labelled TORCH (FLASHLIGHT)
function shotTorchPick(t) { return softGround("#E4F3FF", "#FFFFFF", 71) + `<rect x="0" y="760" width="1920" height="320" fill="url(#e808Table)"/><path d="M0 760 H1920" stroke="${P.ink}" stroke-width="6"/>`
  + TF(820, 640, 1.05, torch808(t, { on: 1, beam: 560 })) + chipA(t, MK("lon") - .3, 700, 900, "TORCH (FLASHLIGHT)", 50, "#fff", P.ink) + chipA(t, MK("lon") - .1, 1500, 900, "SWITCHED ON", 44, P.sun); }
const stripLit = (t, n) => { const ti = [MK("c1"), MK("c2"), MK("c3")][n - 1] - .1, tn = n < 3 ? [MK("c2"), MK("c3")][n - 1] - .1 : 1e9; return t >= ti && t < tn ? 1 : 0; };
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears); Heart: Here's the big question.",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], ...idleBud606(t, 1, 3) }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]], ...idleBud606(t, 2, 0) }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 3, -3) }) + HUD(t) },
  /* 7 INSERT: the switched-on battery torch (ENERGY CONVERSION pops) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["torch-pick"], scene: "pick", label: "INSERT: a battery torch switched on, big on a table, its beam glowing: TORCH (FLASHLIGHT), SWITCHED ON; WHICH CHAIN IS RIGHT? (ENERGY CONVERSION pops)", render: (t) => shotTorchPick(t) + stageQ(t, QTXT) + HUD(t) },
  /* 8 INSERT: the three chain cards, each lighting as it is read (CHEMICAL POTENTIAL pops) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three chain cards stacked (1 CHEMICAL POTENTIAL -> LIGHT; 2 ELECTRICAL -> CHEMICAL POTENTIAL -> LIGHT; 3 CHEMICAL POTENTIAL -> ELECTRICAL -> LIGHT and HEAT), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + strips3(t, [330, 570, 810], .86, { glow: (n) => .9 * stripLit(t, n) }) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: card 3 big, read */
  { t0: gapCut("l103b", "l104"), kind: "INS", subj: ["card-3"], scene: "pick", label: "INSERT: card 3 big (CHEMICAL POTENTIAL -> ELECTRICAL -> LIGHT and HEAT), cards 1 and 2 small above",
    render: (t) => plainBackdrop({ c0: "#E6F0FF", c1: "#B8CCF0" }) + OP(.55, strips3(t, [260, 440, -400], .55, { xs: [700, 1240, 0] })) + TF(960, 720, 1.12, strip909(t, 3, { glow: .9 })) + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; a big number counts one, two, three (no hand) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; a big YOU number counts 1, 2, 3",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 3) }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 6, -3) })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, bigNum909(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s); the three chain cards glow in turn", render: (t) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): a big number above each buddy: Basil 1, Momo 2, Pip 3; Basil says his */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (a big number card above each: Basil 1, Momo 2, Pip 3); Basil: One. Battery straight to light. Short and sweet. Obviously.",
    render: (t) => bg("stage") + [["1", 480, 0], ["2", 960, 1], ["3", 1440, 2]].map(([n, x, i]) => TF(x, 330 + 6 * Math.sin(t * 1.6 + i), spring(t, SCN.picks.t0 + .2 + i * .25, .4), `<g filter="url(#drop)"><rect x="-90" y="-90" width="180" height="180" rx="30" fill="${STRIPC909[+n - 1]}" stroke="#fff" stroke-width="8"/></g>` + T(0, 40, n, 120, "#fff"))).join("")
      + stageCast("basil", 480, 1050, 390, t, { poses: act("p101", "arms_crossed", "arms_crossed"), look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "cheer"]], ...idleBud606(t, 7, 0) }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], ...idleBud606(t, 8, -3) }) + say("p101", 960, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (electrical first: it is a torch!)",
    render: (t) => softGround("#5A1E36", "#7A2E4E", 131) + TF(560, 760, .5, strip909(t, 2, {})) + stageCast("momo", 1400, 1430, 1150, t, { flip: true, look: -2, poses: act("p102", "cheer", "cheer") }) + say("p102", 780, 300, t, { maxW: 600 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure, and right) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (the wires carry electrical energy in the middle)",
    render: (t) => softGround("#2A1E5A", "#3E2E7A", 141) + TF(1300, 760, .5, strip909(t, 3, {})) + stageCast("pip", 560, 1420, 1130, t, { look: 2, poses: act("p103", "thinking", "thinking") }) + say("p103", 1140, 300, t, { maxW: 620 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the switched-on torch and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 300], RR = 200, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><rect x="${RC[0] - RR}" y="${RC[1] - RR}" width="${2 * RR}" height="${2 * RR}" fill="#E6F2FF"/><g transform="translate(${RC[0] - 40} ${RC[1] + 10}) scale(.36)">${torch808(t, { on: 1, beam: 380 })}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 32, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 70, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + strips3(t, [620, 790, 960], .6, { xs: [1050, 1050, 1050], glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1640, 300, "LOCK IT IN!", 46, P.sun, { ls: 3 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "")
    + stageCast("pip", 200, 1076, 380, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
