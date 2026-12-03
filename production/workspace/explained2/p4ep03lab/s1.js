// s1.js: P4 EP3 "The Case of the Mystery Leaf", script v3 (29 Nov 2026), THE v4 TEST CLIP (phase 1: the teacher OKs the new script
// and the new shot method before the full build). The cold open (c101-c105) and the new ZOOM IN! beat (z701-z709), filmed with STAGED
// SHOTS (kit/stage.js): every shot composed for itself (its own background layer, the cast drawn at the shot's own size, only the shot's
// cast); a cut only in the gap between two lines; the one camera move is the ZOOM IN! (MOVE 1 of the episode's 2).
// Built on the P4 EP3 engine (lib.js, ep2art.js GLITCH and the desk, ep3art.js the leaves, the set vd3, the deerstalker).
P.lim = "#6FB3DE"; BNAME.lim = "Uncle Lim";
window.PIP_HELMET = false; window.BASIL_HELMET = false;   /* no bike helmets in EP3 (SERIES_FORMAT 6z): Pip goggles only, Basil his deerstalker */
const slamV2 = (txt, y, size, col, k) => k <= 0 ? "" : TF(960, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, WA = (id, w, n = 0) => { const L = W1(id).filter((x) => x.w.toLowerCase().replace(/[^a-z'-]/g, "") === w); return (L[n] || L[0] || W1(id)[0]).a; };
const LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;   // a line's first word starts / last word ends (the voiced span)
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;                // a cut placed inside the gap between two lines

/* ---------------------------------------------------------------- the set (world coordinates of vd3, camera 1 = the plain frame) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 }, LEAFDESK = [905, 790];
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
const deskLeaf = (k = .44) => TF(LEAFDESK[0], LEAFDESK[1], k, `<g transform="rotate(-6) scale(1 .42) translate(-120 0)">${hibLeaf({ id: "dl" })}</g>`);
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370], GXW = 1890, GKW = .43, GYW = 1042;
const SNAIL = [178, 806, .3];
// Basil's deerstalker plops on at "Finally", sinks to his eyebrows (never his eyes), and he pushes it back up (ep3art.js detHat)
window.CAP = (t) => { const tc = MK("cap") - .1; if (t < tc - .5) return null; if (t < tc) return lerp(-6, 0, eo((t - tc + .5) / .5));
  if (t < tc + .45) return lerp(0, 1, eio((t - tc) / .45)); if (t < tc + 1.1) return 1; if (t < tc + 1.5) return lerp(1, .25, eio((t - tc - 1.1) / .4)); return .25; };
// GLITCH: rolls in from the right, travelling LEFT (mirrored; his screen words are drawn the right way round); x, y = his ground point
const glitchAt = (t, x, y, k, o = {}) => TF(x, y, o.right ? k : -k, `<!--FACES:right glitch-->` + glitchTape(t, { mirror: !o.right, ...o }), 0, k);
// his screen: LEAF RETURN SERVICE, then each reading as he says it (unit square of the screen)
const scrRead = (t) => { let s = scrLRS(); const a = WA("c103", "colour:"), b = WA("c103", "size:"), c = MK("owner");
  if (t >= a) s += `<rect x=".12" y=".33" width=".2" height=".14" rx=".03" fill="#4FA23A" stroke="#0E3A3A" stroke-width=".012"/>`;
  if (t >= b) s += `<rect x=".68" y=".36" width=".22" height=".08" rx=".01" fill="#F2C94C" stroke="#0E3A3A" stroke-width=".01"/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M${.7 + i * .045} .36 v.035" stroke="#0E3A3A" stroke-width=".008"/>`).join("");
  if (t >= c) s += scrOwner("MANGO TREE"); return s; };
const pigeonW = (t) => TF(300, 452, -.62, `<!--FACES:right pigeon-->` + pigeonV2(t, { ph: 3 }), 0, .62);

/* ================================================================ THE SHOT LIST (script v3 section 5b, cold + zoom) ================================================================ */
// the world through a still camera (the WIDE and the medium shots that share the set's own scale)
const worldWide = (t, c, cast) => { const at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3") + tapedLeaves(t) + TF(SNAIL[0], SNAIL[1], SNAIL[2], snail3(t)) + pigeonW(t), c[0], c[1], c[2])}</g>`;
  if (cast.includes("basil")) { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"], [LB("c101") + .1, "arms_crossed"], [MK("skr"), "surprised"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(), c[0], c[1], c[2]);
  if (cast.includes("momo")) { const [x, y] = at(MOM); s += stageCast("momo", x, y, MOM[2] * c[0], t, { poses: [[0, "sit"], [MK("skr"), "surprised"]], look: 6 }); }
  if (cast.includes("pip")) { const [x, y] = at(PIP); s += stageCast("pip", x, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"], [MK("cap"), "laugh/cheer"], [MK("cap") + 1.4, "sit"], [MK("skr"), "surprised"]], look: -6 }); }
  return s; };
const LOGO = (t) => logo(t);
const SH = () => [
  /* 1 WIDE: establishing. The whole void deck: the pandan by the letterboxes (a mango leaf already taped on it), the mango tree, the
     hibiscus hedge; the trio at the Help Desk; the mystery leaf on the desk. Basil speaks in the first second; the hat plops on (FLUMP!) */
  { t0: 0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "cold", label: "WIDE: the void deck, the Help Desk, the leaf (establishing)",
    render: (t) => worldWide(t, [1, 960, 540], ["basil", "momo", "pip"]) + say("c101", 1300, 430, t) + sfxWord(t, MK("cap") + .02, 1460, 330, "FLUMP!", { size: 76, d: .8, rot: 8 })
      + `<g data-lab="1">${OP(ramp(t, .2, .3) * (1 - ramp(t, 3.4, .3)), tpill(1560, 1020, "PART 1 · THE CASE", 40, P.ink, "#fff", { w: 700 }))}</g>` + LOGO(t) },
  /* 2 TWO-SHOT, cut on the action: Pip turns as GLITCH rolls in from the right with his tape roll: SKRRRITCH! (Pip 60+ px clear) */
  { t0: gapCut("c101", "c103", .2), kind: "TWO", subj: ["pip", "glitch"], scene: "cold", label: "TWO-SHOT: Pip turns, GLITCH rolls in (cut on the action)",
    render: (t) => { const u = clamp((t - MK("skr")) / 1.0), gx = lerp(2350, 1390, eo(u));
      return stageBG("vd3", [1700, 760], 1.7, [960, 540]) + stageCast("pip", 470, 1235, 720, t, { poses: [[0, "surprised"]], look: 4 })
        + glitchAt(t, gx, 1200, .74, { face: "surprised", roll: (2350 - gx) / .74, scr: scrLRS() }) + sfxWord(t, MK("skr") + .05, 1380, 250, "SKRRRITCH!", { size: 86, d: .95, rot: -6 }) + LOGO(t); } },
  /* 3 CLOSE-UP: GLITCH reads the leaf: his screen fills in as he speaks (the long line gets its own pops, no cut inside it) */
  { t0: LA("c103") - .25, kind: "CU", subj: ["glitch"], scene: "cold", label: "CLOSE-UP: GLITCH scans (green, big, OWNER: MANGO TREE)",
    render: (t) => stageBG("vd3", [1880, 700], 2.2, [960, 540], { blur: 4 }) + glitchAt(t, 1320, 1250, 1.3, { face: "smug", scr: scrRead(t) }) + say("c103", 480, 330, t) + LOGO(t) },
  /* 4 CLOSE-UP: Momo, horrified (her pandan!): the reverse shot, she looks right, towards GLITCH */
  { t0: gapCut("c103", "c104"), kind: "CU", subj: ["momo"], scene: "cold", label: "CLOSE-UP: Momo (\"my pandan?\")",
    render: (t) => stageBG("vd3", [470, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("momo", 820, 1410, 1250, t, { poses: [[0, "sit"], [LB("c104") + .05, "horrified/surprised"]], look: 3 }) + say("c104", 1400, 330, t) + LOGO(t) },
  /* 5 INSERT: the pandan pot: one wide mango leaf sticky-taped among its long straps (the tape catches the light) */
  { t0: MK("pandan") - .1, kind: "INS", subj: ["pandan"], scene: "cold", label: "INSERT: the mango leaf taped onto the pandan",
    render: (t) => { const u = clamp((t - MK("pandan")) / 1.0); return stageBG("vd3", [272, 700], 2.7, [960, 560], { world: () => tapedLeaves(t) })
      + `<g opacity="${n2(.85 * pulse(t, MK("pandan") + .25, .05, .4))}"><path d="M1030 250 L1120 225" stroke="#fff" stroke-width="18" stroke-linecap="round" filter="url(#b4)"/></g>`
      + `<g data-lab="1">${partTag(t, MK("pandan") + .15, 1500, 760, "A MANGO LEAF", "taped onto the pandan", "#C4170F", 1130, 420)}</g>` + LOGO(t); } },
  /* 6 MEDIUM: GLITCH at the hedge (a mango leaf taped on it too), tearing a fresh strip in the pause after "Correct.": SKRITCH! */
  { t0: gapCut("c104", "c105", .75), kind: "MED", subj: ["glitch"], scene: "cold", label: "MEDIUM: GLITCH by the hedge, tearing tape (SKRITCH!)",
    render: (t) => { const ta = LB("c105") > 0 ? W1("c105")[0].b + .05 : 0, st = clamp((t - ta) / .45);
      return stageBG("vd3", [1760, 700], 1.55, [1100, 540], { world: () => tapedLeaves(t) }) + glitchAt(t, 760, 1240, .9, { face: t < LB("c105") ? "smug" : "happy", strip: st, scr: scrLRS() })
        + sfxWord(t, ta + .1, 1250, 560, "SKRITCH!", { size: 84, d: .85, rot: 7 }) + say("c105", 1250, 260, t) + LOGO(t); } },
  /* 7 REACTION (silent, cut on the gap after GLITCH's line): Pip and Momo, horrified, looking right at GLITCH (a two-shot reaction) */
  { t0: MK("react") - .05, kind: "REACT", subj: ["pip", "momo"], scene: "cold", label: "REACTION: Pip and Momo, horrified (silent)",
    render: (t) => stageBG("vd3", [760, 760], 1.8, [960, 540], { blur: 3 }) + stageCast("momo", 560, 1330, 900, t, { poses: [[0, "horrified/surprised"]], look: 4 })
      + stageCast("pip", 1300, 1340, 880, t, { poses: [[0, "surprised"]], look: 4 }) + sfxWord(t, MK("react") + .1, 960, 230, "GASP!", { size: 80, d: .9, rot: -4 }) + LOGO(t) },
  /* 8 CARD: the part card (the new P4 format: PART 1 THE CASE, PART 2 THE LAB, PART 3 CASE CLOSED; the test clip jumps to THE LAB) */
  { t0: MK("later"), kind: "CARD", subj: ["part2"], scene: "later", label: "CARD: PART 2 · THE LAB",
    render: (t) => `<rect width="1920" height="1080" fill="${P.night || "#221A57"}"/>` + slamV2("PART 2", 420, 90, P.sun, clamp((t - MK("later")) / .16)) + slamV2("THE LAB", 580, 150, "#fff", clamp((t - MK("later") - .12) / .18))
      + OP(ramp(t, MK("later") + .3, .3), T(960, 720, "the science, explained", 50, "#E9E2FF", { w: 600 })) + LOGO(t) },
  /* 8 WIDE (the zoom scene opens on its wide): the trio round the leaf on the desk; Momo's magnifier over it; Basil calls ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the leaf; Basil: ZOOM IN!", render: (t) => zoomSrc(t) + say("z701", 1320, 300, t) + HUD(t) },
  /* 9 MOVE 1 of 2: ZOOM IN! through the leaf to the leaf big on a plain backdrop */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the leaf",
    render: (t) => { if (window._SAID) window._SAID.z701 = 1;   /* Basil's "ZOOM IN!" bubble ends with the wide shot: never redrawn by autoSay over the move */
      const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = camPt(ZC, [LEAFDESK[0] + 40, LEAFDESK[1] - 6]);
      return zoomThrough(u, lx, ly, zoomSrc(t), shotBlade(MK("move") + .7, true)) + sfxWord(t, MK("move") + .02, 1420, 260, "ZOOM!", { size: 110, d: .75, rot: -8 }) + HUD(t); } },
  /* 10 INSERT + HOST (Basil, at the left): the LEAF BLADE fills with light green, LEAF BLADE, "the flat, wide part" */
  { t0: MK("move") + .7, kind: "INS", subj: ["leaf-blade", "basil"], scene: "zoom", label: "INSERT + Basil: the LEAF BLADE (lit green)", render: (t) => shotBlade(t) + say("z702", 560, 230, t) + HUD(t) },
  /* 11 INSERT + HOST (Pip): the leaf stalk: a RED TRACE along it, LEAF STALK, "attaches the leaf to the stem" */
  { t0: gapCut("z702", "z703"), kind: "INS", subj: ["leaf-stalk", "pip"], scene: "zoom", label: "INSERT + Pip: the LEAF STALK (red trace)", render: (t) => shotStalk(t) + say("z703", 1380, 250, t) + HUD(t) },
  /* 11 INSERT (a diagram): a hibiscus twig: the STEM belongs to the plant, the LEAF STALK belongs to the leaf */
  { t0: gapCut("z703", "z704", .45), kind: "INS", subj: ["stem-vs-stalk"], scene: "zoom", label: "INSERT: STEM (the plant's) vs LEAF STALK (the leaf's)", render: (t) => shotStemStalk(t) + HUD(t) },
  /* 12 INSERT + HOST (Momo, at the left): the MAIN VEIN, a red trace from the leaf stalk to the tip */
  { t0: gapCut("z704", "z706"), kind: "INS", subj: ["leaf-vein", "momo"], scene: "zoom", label: "INSERT + Momo: the MAIN VEIN (red trace)", render: (t) => shotVein(t) + say("z706", 560, 230, t) + HUD(t) },
  /* 13 INSERT + HOST (Basil, at the right): the EDGE, a red trace all the way round the leaf blade */
  { t0: gapCut("z706", "z708"), kind: "INS", subj: ["leaf-edge", "basil"], scene: "zoom", label: "INSERT + Basil: the EDGE (red trace all round)", render: (t) => shotEdge(t) + say("z708", 1380, 230, t) + HUD(t) },
];

/* ---------------------------------------------------------------- the ZOOM IN! shots ---------------------------------------------------------------- */
const ZC = [1.35, 960, 690];   // the zoom scene's wide: the desk, a little closer than the cold open's establishing shot (a new scene, a new angle)
function zoomSrc(t) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3") + TF(SNAIL[0], SNAIL[1], SNAIL[2], snail3(t)), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"], [LB("z701") + .05, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(.5), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 120, y, MOM[2] * c[0], t, { poses: [[0, "pointing"]], mag: true, look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "thinking"]], look: -4 }); }
  return s; }
// the mystery leaf on the clean backdrop: base (blade start) at screen (x, y), rotation r (deg), scale k; extra = drawn in the leaf's own
// coordinates on top (traces, highlights); a leaf-local point -> screen point
const LEAF = { L: 300, W: 108, stalk: "M2 0 Q-40 6 -78 18", vein: "M-2 0 Q150 -4 291 0" };
const EDGE_D = () => leafOutline(300, 108, PROF_HIB, { teeth: 19, tAmp: 9 });
const leafAt = (x, y, k, r, o = {}, extra = "") => TF(x, y, k, `<g transform="rotate(${r})">${hibLeaf({ id: o.id || "zl", noMark: false, ...o })}${extra}</g>`);
const lpt = (x, y, k, r, p) => { const a = r * Math.PI / 180; return [x + k * (p[0] * Math.cos(a) - p[1] * Math.sin(a)), y + k * (p[0] * Math.sin(a) + p[1] * Math.cos(a))]; };
// the blade shot: the leaf big and level at the right, the blade glowing light green; Basil at the left as the host
function shotBlade(t, still) { const X = 930, Y = 560, K = 2.6, R = -10, t1 = still ? 9e9 : MK("blade") - .25, g = clamp((t - t1) / .6);
  const bladeGlow = g > 0 ? `<path d="${EDGE_D()}" fill="#C9F27A" opacity="${n2(.55 * g)}"/>` : "";
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "zb" }, bladeGlow);
  const [bx, by] = lpt(X, Y, K, R, [190, 40]);
  if (!still) s += `<g data-lab="1">${partTag(t, t1 + .2, 1520, 900, "LEAF BLADE", "the flat, wide part", "#2E7D1F", bx, by)}</g>`;
  if (!still) s += stageCast("basil", 460, 1260, 800, t, { poses: [[0, "pointing"]], look: 3 });
  return s; }
// shot 11: the stalk (the leaf big, its stalk at the lower left; Pip at the right as the host)
function shotStalk(t, still) { const X = 560, Y = 600, K = 2.7, R = -28, t1 = still ? 0 : WA("z703", "leaf"), uS = still ? 0 : clamp((t - t1 - .05) / .8);
  const [px, py] = lpt(X, Y, K, R, [-40, 8]), tStem = still ? 9e9 : MK("stem");
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "zs" }, redTrace(LEAF.stalk, uS, 14));
  if (!still) s += `<g data-lab="1">${partTag(t, t1 + .3, 520, 900, "LEAF STALK", "attaches the leaf to the stem", "#C4170F", px, py + 10)}</g>`;
  // at "stem": where the stalk joined the plant: a small inset of the leaf still on its twig (the stem)
  if (t >= tStem - .05) s += `<g data-lab="1">${TF(1010, 885, spring(t, tStem - .05, .4), miniTwig(t, tStem))}</g>`;
  if (!still) s += stageCast("pip", 1600, 1250, 760, t, { flip: true, poses: [[0, "pointing"]], look: -3 });
  return s; }
// a small round inset: a hibiscus twig (the stem) with one leaf joined to it by its leaf stalk
const miniTwig = (t, t0) => `<g filter="url(#dropS)"><circle r="150" fill="#fff" stroke="${P.ink}" stroke-width="7"/></g><clipPath id="mtC"><circle r="143"/></clipPath><g clip-path="url(#mtC)"><rect x="-150" y="-150" width="300" height="300" fill="#EAF6DE"/>`
  + `<path d="M-30 160 Q-20 0 -40 -160" stroke="#6E4628" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-30 160 Q-20 0 -40 -160" stroke="#9A6A3E" stroke-width="12" fill="none" stroke-linecap="round"/>`
  + TF(-14, -10, .52, `<g transform="rotate(-40) translate(78 -18)">${hibLeaf({ id: "mt", noMark: true })}${redTrace(LEAF.stalk, 1, 10)}</g>`) + `</g>` + T(0, 205, "on the plant", 34, P.ink, { w: 600 });
// shot 11: the stem vs the leaf stalk: a twig with two leaves (the diagram is the subject; Heart speaks off screen)
function shotStemStalk(t) { const tS = MK("plant") - .45, tL = WA("z704", "leaf", 0), tX = LB("z704") - .2;
  let s = plainBackdrop({ c0: "#F3FBEA", c1: "#CFE8B8" }) + `<g transform="translate(0 0)">`;   /* the plant's world: a pale green backdrop (a different picture from the leaf-alone inserts) */
  const twig = "M760 1100 Q790 760 740 470 Q712 300 760 60";
  s += `<path d="${twig}" stroke="#5A3A1E" stroke-width="46" fill="none" stroke-linecap="round"/><path d="${twig}" stroke="#9A6A3E" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  if (t >= tS) s += `<path d="${twig}" stroke="#FFB347" stroke-width="12" fill="none" stroke-linecap="round" opacity="${n2(.85 * clamp((t - tS) / .4))}"/>`;
  // two leaves joined to the twig by their stalks (the stalk's end, leaf point (-78, 18), sits on the twig)
  const A = { k: 1.55, r: -30 }, B = { k: 1.4, r: 205 };
  const place = (L, jx, jy) => { const [ex, ey] = lpt(0, 0, L.k, L.r, [-78, 18]); return [jx - ex, jy - ey]; };
  const [ax, ay] = place(A, 765, 560), [bx, by] = place(B, 752, 760);
  const uL = clamp((t - tL - .05) / .7);
  s += TF(ax, ay, A.k, `<g transform="rotate(${A.r})">${hibLeaf({ id: "ta", noMark: true })}${redTrace(LEAF.stalk, uL, 13)}</g>`);
  s += TF(bx, by, B.k, `<g transform="rotate(${B.r}) scale(1 -1)">${hibLeaf({ id: "tb", noMark: true })}${redTrace(LEAF.stalk, uL, 13)}</g>`);
  s += `</g>`;
  const [sxA, syA] = lpt(ax, ay, A.k, A.r, [-40, 8]);
  s += `<g data-lab="1">${partTag(t, tS, 1340, 330, "STEM", "part of the PLANT", "#8A4F12", 770, 330)}</g>`;
  s += `<g data-lab="1">${partTag(t, tL + .1, 1380, 640, "LEAF STALK", "part of the LEAF", "#C4170F", sxA, syA)}</g>`;
  if (t >= tX) s += `<g data-lab="1">${TF(1380, 900, spring(t, tX, .4), tpill(0, 0, "✗ \"leaf stem\"   ✓ leaf stalk", 54, "#fff", P.ink, { w: 700 }))}</g>`;
  return s; }
// shot 12: the main vein (the leaf big, tip up to the right; Momo at the left as the host)
function shotVein(t) { const X = 800, Y = 660, K = 2.55, R = -32, tM = MK("main") - .1, uM = clamp((t - tM) / 1.1), tS = MK("starts");
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "zv" }, redTrace(LEAF.vein, uM, 14) + (t >= tS ? `<circle cx="0" cy="0" r="${n2(14 + 4 * pulse(t, tS, .05, .5))}" fill="none" stroke="${TRACE_RED}" stroke-width="7"/>` : ""));
  const [mx, my] = lpt(X, Y, K, R, [170, -3]), [jx, jy] = lpt(X, Y, K, R, [0, 0]);
  s += `<g data-lab="1">${partTag(t, tM + .3, 1500, 520, "MAIN VEIN", "runs down the middle", "#C4170F", mx, my)}</g>`;
  if (t >= tS) s += `<g data-lab="1">${partTag(t, tS + .05, 1240, 930, "starts at the leaf stalk", "", "#C4170F", jx + 8, jy + 10, { size: 40 })}</g>`;
  s += stageCast("momo", 300, 1240, 760, t, { poses: [[0, "pointing"]], look: 3 });
  return s; }
// shot 13: the edge (the leaf centre-left, a little smaller and level; Basil at the right as the host with his hat)
function shotEdge(t) { const X = 300, Y = 560, K = 2.35, R = -8, tR = MK("round") - .1, uE = clamp((t - tR) / 1.7), tE = MK("edge");
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "ze" }, redTrace(EDGE_D(), uE, 12));
  const [ex, ey] = lpt(X, Y, K, R, [150, -104]);
  s += `<g data-lab="1">${partTag(t, Math.min(tE, tR + .6), 820, 190, "EDGE", "the outline of the leaf blade", "#C4170F", ex, ey - 8)}</g>`;
  s += stageCast("basil", 1470, 1260, 800, t, { flip: true, poses: [[0, "pointing"]], look: -3 });
  return s; }
// shot 14: Momo close, her fingertip on the edge; a magnifier ring on the tiny teeth
function shotTeeth(t) { const tT = MK("teeth");
  let s = plainBackdrop() + leafAt(-40, 900, 2.9, -18, { id: "zt" }, redTrace(EDGE_D(), 1, 10));
  s += stageCast("momo", 1240, 1410, 1300, t, { poses: [[0, "sit"]], look: -2 });
  s += `<g data-lab="1">${TF(560, 600, 1, `<circle r="170" fill="none" stroke="${P.ink}" stroke-width="18"/><circle r="170" fill="none" stroke="#fff" stroke-width="6" opacity=".7"/><path d="M120 120 L230 230" stroke="${P.ink}" stroke-width="34" stroke-linecap="round"/>`)}</g>`;
  if (t >= tT - .05) s += `<g data-lab="1">${partTag(t, tT - .05, 560, 880, "tiny teeth", "", "#C4170F", undefined, undefined, { size: 48 })}</g>`;
  return s; }

stageShots(SH());
SC.cold = (t) => stageRender(t);
SC.later = (t) => stageRender(t);
SC.zoom = (t) => stageRender(t);
