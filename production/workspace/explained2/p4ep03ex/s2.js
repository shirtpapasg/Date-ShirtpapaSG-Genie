// s2.js: P4 EP3 "Parts of a Leaf" (Explained): ZOOM IN! (Dr Binocs style: the leaf big on a plain backdrop, one part at a time, red traces
// on the line-shaped parts, a label with one plain line; Heart explains, the buddies react and ask, in close-ups between her lines) and
// THE RIDE (The Magic School Bus: the trio shrink into a drop of water: leaf stalk -> main vein -> smaller veins -> split and join: net veins).
// Camera moves: the two of the episode (the ZOOM IN! dive, the shrink into the drop).

/* ---------------------------------------------------------------- the leaf on the clean backdrop ---------------------------------------------------------------- */
const LEAF = { stalk: "M2 0 Q-40 6 -78 18", vein: "M-2 0 Q150 -4 291 0" };
const EDGE_D = () => leafOutline(300, 108, PROF_HIB, { teeth: 19, tAmp: 9 });
const leafAt = (x, y, k, r, o = {}, extra = "") => TF(x, y, k, `<g transform="rotate(${r})">${hibLeaf({ id: o.id || "zl", ...o })}${extra}</g>`);
const lpt = (x, y, k, r, p) => { const a = r * Math.PI / 180; return [x + k * (p[0] * Math.cos(a) - p[1] * Math.sin(a)), y + k * (p[0] * Math.sin(a) + p[1] * Math.cos(a))]; };
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
// the zoom scene's wide: the trio round the leaf on the Help Desk (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(.5) + (o.drop ? TF(LEAFDESK[0] - 70, LEAFDESK[1] + 4, .5, waterDrop(1)) : ""), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 120, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], mag: true, look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
const waterDrop = (k = 1) => `<g transform="scale(${k})"><path d="M0 -60 Q34 -14 34 14 A34 34 0 0 1 -34 14 Q-34 -14 0 -60Z" fill="#BFE6FF" opacity=".85" stroke="#3C8FCB" stroke-width="5"/><ellipse cx="-12" cy="2" rx="8" ry="14" fill="#fff" opacity=".8"/></g>`;
// the shots of the ZOOM IN! world (Heart speaks off screen: the leaf alone; the buddies' reactions are close-ups on the same backdrop)
function shotBlade(t, still) { const X = 760, Y = 560, K = 2.75, R = -10, t1 = still ? 9e9 : MK("blade") - .3, g = clamp((t - t1) / .6);
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "zb" }, g > 0 ? `<path d="${EDGE_D()}" fill="#C9F27A" opacity="${n2(.55 * g)}"/>` : "");
  if (!still) { const [bx, by] = lpt(X, Y, K, R, [190, 40]); s += LAB(partTag(t, t1 + .2, 1480, 900, "LEAF BLADE", "the flat, wide part", "#2E7D1F", bx, by)) + kwChip(t, t1 + .5, 1480, 760); }
  return s; }
const miniTwig = () => `<g filter="url(#dropS)"><circle r="150" fill="#fff" stroke="${P.ink}" stroke-width="7"/></g><clipPath id="mtC"><circle r="143"/></clipPath><g clip-path="url(#mtC)"><rect x="-150" y="-150" width="300" height="300" fill="#EAF6DE"/>`
  + `<path d="M-30 160 Q-20 0 -40 -160" stroke="#6E4628" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M-30 160 Q-20 0 -40 -160" stroke="#9A6A3E" stroke-width="12" fill="none" stroke-linecap="round"/>`
  + TF(-14, -10, .52, `<g transform="rotate(-40) translate(78 -18)">${hibLeaf({ id: "mt", noMark: true })}${redTrace(LEAF.stalk, 1, 10, .52)}</g>`) + `</g>` + T(0, 205, "on the plant", 34, P.ink, { w: 600 });
function shotStalk(t) { const X = 700, Y = 560, K = 2.7, R = -28, t1 = MK("stalk"), uS = clamp((t - t1 - .05) / .8), tStem = MK("stem");
  const [px, py] = lpt(X, Y, K, R, [-40, 8]);
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "zs" }, redTrace(LEAF.stalk, uS, 14, K));
  s += LAB(partTag(t, t1 + .3, 560, 900, "LEAF STALK", "attaches the leaf to the stem", "#C4170F", px, py + 10)) + kwChip(t, t1 + .6, 560, 760);
  if (t >= tStem - .05) s += LAB(TF(1560, 780, spring(t, tStem - .05, .4), miniTwig()));
  return s; }
function shotStemStalk(t) { const tS = MK("plant") - .45, tL = MK("leafst"), tX = LB("z106") - .2;
  const twig = "M760 1100 Q790 760 740 470 Q712 300 760 60";
  let s = plainBackdrop({ c0: "#F3FBEA", c1: "#CFE8B8" }) + `<path d="${twig}" stroke="#5A3A1E" stroke-width="46" fill="none" stroke-linecap="round"/><path d="${twig}" stroke="#9A6A3E" stroke-width="30" fill="none" stroke-linecap="round"/>`;
  if (t >= tS) s += `<path d="${twig}" stroke="#FFB347" stroke-width="12" fill="none" stroke-linecap="round" opacity="${n2(.85 * clamp((t - tS) / .4))}"/>`;
  const A = { k: 1.55, r: -30 }, B = { k: 1.4, r: 205 }, place = (L, jx, jy) => { const [ex, ey] = lpt(0, 0, L.k, L.r, [-78, 18]); return [jx - ex, jy - ey]; };
  const [ax, ay] = place(A, 765, 560), [bx, by] = place(B, 752, 760), uL = clamp((t - tL - .05) / .7);
  s += TF(ax, ay, A.k, `<g transform="rotate(${A.r})">${hibLeaf({ id: "ta", noMark: true })}${redTrace(LEAF.stalk, uL, 13, A.k)}</g>`) + TF(bx, by, B.k, `<g transform="rotate(${B.r}) scale(1 -1)">${hibLeaf({ id: "tb", noMark: true })}${redTrace(LEAF.stalk, uL, 13, B.k)}</g>`);
  const [sxA, syA] = lpt(ax, ay, A.k, A.r, [-40, 8]);
  s += LAB(partTag(t, tS, 1340, 330, "STEM", "part of the PLANT", "#8A4F12", 770, 330)) + LAB(partTag(t, tL + .1, 1380, 640, "LEAF STALK", "part of the LEAF", "#C4170F", sxA, syA));
  if (t >= tX) s += LAB(TF(1380, 900, spring(t, tX, .4), tpill(0, 0, "✗ \"leaf stem\"   ✓ leaf stalk", 54, "#fff", P.ink, { w: 700 })));
  return s; }
function shotVein(t) { const X = 560, Y = 640, K = 2.6, R = -28, tM = MK("main") - .1, uM = clamp((t - tM) / 1.1), tS = MK("starts");
  const dark = `<defs><radialGradient id="dvG" cx=".42" cy=".58" r=".75"><stop offset="0" stop-color="#2E8A7A"/><stop offset=".6" stop-color="#16413F"/><stop offset="1" stop-color="#0B1E22"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#dvG)"/>`;   // backlit (a clearly different picture from the green twig diagram before it)
  let s = dark + leafAt(X, Y, K, R, { id: "zv", glow: .5 }, redTrace(LEAF.vein, uM, 14, K) + (t >= tS ? `<circle cx="0" cy="0" r="${n2((14 + 4 * pulse(t, tS, .05, .5)) / K * 2)}" fill="none" stroke="${TRACE_RED}" stroke-width="${n2(7 / K)}"/>` : ""));
  const [mx, my] = lpt(X, Y, K, R, [170, -3]), [jx, jy] = lpt(X, Y, K, R, [0, 0]);
  s += LAB(partTag(t, tM + .3, 1500, 560, "MAIN VEIN", "runs down the middle", "#C4170F", mx, my));
  if (t >= tS) s += LAB(partTag(t, tS + .05, 800, 950, "starts at the leaf stalk", "", "#C4170F", jx + 8, jy + 10, { size: 40 }));
  return s; }
// the smaller veins: closer on one patch of the blade; the small veins light up yellow, branch by branch
function shotSmall(t) { const t0 = MK("smaller") - .2, u = clamp((t - t0) / 1.4);
  let s = plainBackdrop({ c0: "#FFF8E6", c1: "#EEDDB8" }) + leafAt(-240, 760, 6.2, -20, { id: "zm", noMark: true, hi: { small: u } });
  s += LAB(partTag(t, t0 + .4, 1450, 880, "SMALLER VEINS", "branch out all over the blade", "#A66A00", 1180, 640));
  return s; }
function shotEdge(t) { const X = 540, Y = 560, K = 2.75, R = -8, tR = MK("round") - .1, uE = clamp((t - tR) / 1.7), tE = MK("edge");
  let s = plainBackdrop() + leafAt(X, Y, K, R, { id: "ze" }, redTrace(EDGE_D(), uE, 12, K));
  const [ex, ey] = lpt(X, Y, K, R, [150, -104]);
  return s + LAB(partTag(t, Math.min(tE, tR + .6), 1300, 190, "EDGE", "the outline of the leaf blade", "#C4170F", ex, ey - 8)); }
// a buddy's reaction close-up in the ZOOM IN! world: the plain backdrop, the leaf's corner in the foreground
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field), so the picture clearly changes from the insert
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });
const treeInset = () => `<g filter="url(#dropS)"><circle r="150" fill="#fff" stroke="${P.ink}" stroke-width="7"/></g><clipPath id="trC"><circle r="143"/></clipPath><g clip-path="url(#trC)"><rect x="-150" y="-150" width="300" height="300" fill="#E8F4FF"/>`
  + `<path d="M0 150 V20 M0 60 L-60 -10 M0 40 L55 -30 M-60 -10 L-90 -60 M-60 -10 L-40 -70 M55 -30 L30 -90 M55 -30 L95 -70 M0 20 L0 -80" stroke="#6E4628" stroke-width="16" fill="none" stroke-linecap="round"/></g>` + T(0, 205, "branches", 34, P.ink, { w: 600 });

/* ---------------------------------------------------------------- THE RIDE: the drop and the vein world ---------------------------------------------------------------- */
// the drop: a clear bubble-car; the trio inside, facing the way it goes (dir 1 = right); cast = which buddies ride in it
function dropCar(t, x, y, r, cast = ["momo", "basil", "pip"], dir = 1, o = {}) { const id = "dc" + Math.round(x) + Math.round(y) + cast.join("").length;
  const xs = cast.length === 1 ? [0] : cast.length === 2 ? [-.4, .4] : [-.6, 0, .6], h = r * (cast.length === 1 ? 1.25 : cast.length === 2 ? .9 : .74);   // spaced so no face sits behind another
  let inn = ""; cast.forEach((w, i) => { inn += stageCast(w, x + xs[i] * r, y + r * .62, h * (w === "basil" ? 1.06 : 1), t, { flip: dir < 0, poses: o.poses && o.poses[w] ? o.poses[w] : [[0, "sit"]], look: 3 * dir, shadow: false }); });
  return `<ellipse cx="${n2(x)}" cy="${n2(y + r * .98)}" rx="${n2(r * .8)}" ry="${n2(r * .12)}" fill="#0B3A2A" opacity=".25" filter="url(#b4)"/>`
    + `<clipPath id="${id}"><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}"/></clipPath><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#DFF4FF" opacity=".55"/><g clip-path="url(#${id})">${inn}</g>`
    + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="#BFE6FF" opacity=".18" stroke="#3C8FCB" stroke-width="${n2(Math.max(4, r * .04))}"/><path d="M${n2(x - r * .62)} ${n2(y - r * .45)} A${n2(r * .78)} ${n2(r * .78)} 0 0 1 ${n2(x - r * .05)} ${n2(y - r * .78)}" stroke="#fff" stroke-width="${n2(r * .07)}" fill="none" opacity=".75" stroke-linecap="round"/>`; }
// a station sign (high contrast): the part's name and one plain line
const stationSign = (t, t0, x, y, title, line) => LAB(TF(x, y, spring(t, t0, .45), `<rect x="-8" y="30" width="16" height="130" fill="#5A3A1E"/><g filter="url(#drop)"><rect x="-260" y="-80" width="520" height="${line ? 150 : 110}" rx="22" fill="#1B5E3A" stroke="#fff" stroke-width="7"/></g>`
  + T(0, -14, title, 58, "#fff", { ls: 3 }) + (line ? T(0, 46, line, 32, "#D9F7C8", { w: 600 }) : "")));
// the leaf stalk tunnel (seen along it): rings receding into the leaf
function tunnelBG(t) { let s = `<defs><radialGradient id="tnG" cx=".5" cy=".46" r=".7"><stop offset="0" stop-color="#E9FFB8"/><stop offset=".35" stop-color="#8CCB4E"/><stop offset="1" stop-color="#2F6B22"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#tnG)"/>`;
  for (let i = 0; i < 9; i++) { const k = Math.pow(.72, i), ph = (t * .6) % 1; s += `<ellipse cx="960" cy="500" rx="${n2(1150 * k * (1 + .18 * ph))}" ry="${n2(700 * k * (1 + .18 * ph))}" fill="none" stroke="#C8F08A" stroke-width="${n2(18 * k)}" opacity="${n2(.55 * (1 - i / 10))}"/>`; }
  return s + `<path d="M0 1080 Q960 820 1920 1080" fill="#2F6B22" opacity=".35"/>`; }
// the leaf blade seen from above: a green field, a wide pale main vein across it, side veins branching off
function veinField(o = {}) { const dk = o.loop;   /* the fork is deeper in the leaf: a darker field (a clearly new picture) */
  let s = `<defs><linearGradient id="vfG${dk ? "d" : ""}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dk ? "#245E1E" : "#4FA23A"}"/><stop offset=".5" stop-color="${dk ? "#2F7428" : "#6CBF46"}"/><stop offset="1" stop-color="${dk ? "#1C4A17" : "#3F8F2E"}"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#vfG${dk ? "d" : ""})"/>`;
  for (let i = 0; i < 26; i++) { const x = hash(i, 3) * 1920, y = hash(i, 7) * 1080; s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(30 + 40 * hash(i, 9))}" fill="#9BE06A" opacity=".12"/>`; }
  const side = (x0, y0, dx, dy, w) => `<path d="M${x0} ${y0} q${dx * .5} ${dy * .2} ${dx} ${dy}" stroke="#B9F08A" stroke-width="${w}" fill="none" stroke-linecap="round" opacity=".9"/><path d="M${x0} ${y0} q${dx * .5} ${dy * .2} ${dx} ${dy}" stroke="#E6FFC8" stroke-width="${w * .45}" fill="none" stroke-linecap="round"/>`;
  if (o.main) { for (const [x, sg] of [[300, -1], [620, 1], [940, -1], [1260, 1], [1580, -1]]) s += side(x, 560, 320, sg * 420, 34);
    s += `<path d="M-40 600 Q960 520 1960 560" stroke="#C9F59A" stroke-width="210" fill="none"/><path d="M-40 600 Q960 520 1960 560" stroke="#F1FFD9" stroke-width="120" fill="none" opacity=".9"/>`; }
  if (o.branch) { const P_ = [["M-40 540 C400 540 520 540 760 540", 150], ["M760 540 C1000 540 1100 300 1400 220", 90], ["M760 540 C1000 540 1100 780 1400 860", 90], ["M1400 220 C1600 180 1700 100 1960 60", 50], ["M1400 220 C1600 260 1750 330 1960 360", 50], ["M1400 860 C1620 860 1760 960 1960 1000", 50], ["M1400 860 C1620 820 1760 760 1960 720", 50]];
    for (const [d, w] of P_) s += `<path d="${d}" stroke="#C9F59A" stroke-width="${w}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F1FFD9" stroke-width="${w * .55}" fill="none" stroke-linecap="round"/>`; }
  if (o.loop) { const d1 = "M-40 560 C300 560 420 560 560 560", up = "M560 560 C760 560 760 260 960 260 C1160 260 1160 560 1360 560", dn = "M560 560 C760 560 760 860 960 860 C1160 860 1160 560 1360 560", d2 = "M1360 560 C1600 560 1760 560 1960 560";
    for (const d of [d1, up, dn, d2]) s += `<path d="${d}" stroke="#C9F59A" stroke-width="120" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#F1FFD9" stroke-width="66" fill="none" stroke-linecap="round"/>`; }
  return s; }
// a point along the loop's upper / lower path (u 0..1 from the fork to the join)
const loopPt = (u, sg) => { const a = Math.PI * u; return [560 + 800 * u, 560 - sg * 300 * Math.sin(a)]; };
// the whole leaf, its veins glowing like a net (the view rises)
const netView = (t, t0) => plainBackdrop({ c0: "#1E5A3A", c1: "#0E2E20" }) + leafAt(400, 560, 3.6, -6, { id: "nv", glow: 1, hi: { small: clamp((t - t0) / 1.2), main: 1 } });

const SH_ZOOM = () => [
  /* Z1 WIDE (the zoom opens on its wide): the trio round the leaf on the desk; Momo's magnifier; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the leaf; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* Z2 MOVE 1 of 2: the dive into the leaf */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the leaf",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = camPt(ZC, [LEAFDESK[0] + 40, LEAFDESK[1] - 6]);
      return zoomThrough(u, lx, ly, deskSrc(t), shotBlade(MK("move") + .7, true)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["leaf-blade"], scene: "zoom", label: "INSERT: LEAF BLADE (lit green)", render: (t) => shotBlade(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .4), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: the blade is most of the leaf!", render: (t) => zoomCU(t, "momo", 1240, 1400, 1250, { look: -2 }) + say("z103", 1300, 200, t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["leaf-stalk"], scene: "zoom", label: "INSERT: LEAF STALK (red trace) + on the plant", render: (t) => shotStalk(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: isn't that the leaf stem?", render: (t) => zoomCU(t, "pip", 1260, 1350, 1200, { flip: true, look: -2 }) + say("z105", 640, 200, t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["stem-vs-stalk"], scene: "zoom", label: "INSERT: STEM (the plant's) vs LEAF STALK (the leaf's)", render: (t) => shotStemStalk(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["leaf-vein"], scene: "zoom", label: "INSERT: MAIN VEIN (red trace)", render: (t) => shotVein(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["leaf-small"], scene: "zoom", label: "INSERT (closer): SMALLER VEINS light up", render: (t) => shotSmall(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: like the branches of a tree!", render: (t) => zoomCU(t, "basil", 1300, 1540, 1150, { flip: true, look: -2 }, LAB(TF(400, 430, spring(t, MK("smaller") + 1.5, .4), treeInset()))) + say("z109", 760, 860, t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["leaf-edge"], scene: "zoom", label: "INSERT: EDGE (red trace all round)", render: (t) => shotEdge(t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHERE do the little veins go?", render: (t) => zoomCU(t, "momo", 1240, 1400, 1250, { look: -2, poses: [[0, "sit"], [LB("z111") + .05, "thinking"]] }) + say("z111", 1300, 200, t) + HUD(t) },
];
const SH_RIDE = () => [
  /* R1 WIDE (the ride opens on its wide): the trio at the desk; a drop of water at the leaf stalk's cut end */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the desk, a drop of water by the leaf stalk", render: (t) => deskSrc(t, { drop: 1, mp: [[0, "sit"]], bp: [[0, "det_think"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* R2 MOVE 2 of 2: SHRINK! into the drop */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["drop"], scene: "ride", label: "MOVE 2/2: SHRINK! into the drop",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = camPt(ZC, [LEAFDESK[0] - 70, LEAFDESK[1] - 12]);
      return zoomThrough(u, lx, ly, deskSrc(t, { drop: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), rideInDrop(MK("shrinkmove") + .9, true)) + sfxWord(t, MK("shrinkmove") + .02, 1420, 300, "BLOOP!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: inside the drop (Pip: un-shrink?)", render: (t) => rideInDrop(t) + say("r102", 1460, 230, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["drop-stalk"], scene: "ride", label: "WIDE: the leaf stalk tunnel (station sign)",
    render: (t) => { const u = clamp((t - LA("r103") + .3) / (LB("r103") - LA("r103") + .6)); return tunnelBG(t) + dropCar(t, 960, lerp(820, 560, eo(u)), lerp(250, 120, eo(u))) + stationSign(t, LA("r103") + .4, 400, 230, "LEAF STALK", "a narrow tunnel into the leaf") + HUD(t); } },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["drop-main"], scene: "ride", label: "WIDE: along the MAIN VEIN (from above)",
    render: (t) => { const u = clamp((t - LA("r104") + .3) / 4.2), x = lerp(220, 1300, u); return veinField({ main: 1 }) + dropCar(t, x, 570 - 40 * u, 130) + stationSign(t, LA("r104") + .3, 1500, 230, "MAIN VEIN", "the widest path, down the middle") + HUD(t); } },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the front of the drop (Wheee!)", render: (t) => rideFront(t) + say("r105", 1400, 230, t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["drop-branch"], scene: "ride", label: "WIDE: SMALLER VEINS branch off",
    render: (t) => { const u = clamp((t - LA("r106") + .2) / 4.6), a = clamp(u * 2), b = clamp(u * 2 - 1), x = u < .5 ? lerp(120, 760, a) : lerp(760, 1380, b), y = u < .5 ? 540 : lerp(540, 250, eio(b)), r = u < .5 ? 100 : lerp(100, 62, b);
      return veinField({ branch: 1 }) + dropCar(t, x, y, r) + stationSign(t, LA("r106") + .3, 420, 860, "SMALLER VEINS", "narrower and narrower") + HUD(t); } },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["drop-split"], scene: "ride", label: "WIDE: the drop splits at a fork, the paths join again (BLOOP!)",
    render: (t) => { const t0 = LA("r107") - .3, tj = MK("join"), u = clamp((t - t0) / (tj + .3 - t0)); let s = veinField({ loop: 1 });
      if (u <= .14) s += dropCar(t, u <= 0 ? 380 : loopPt(u, 0)[0], 560, 125); else if (u < .86) {   /* one drop until the two paths have pulled apart (no rider ever behind another) */ const [ax, ay] = loopPt(u, 1), [bx, by] = loopPt(u, -1); s += dropCar(t, ax, ay, 78, ["momo", "basil"]) + dropCar(t, bx, by, 64, ["pip"]); }
      else s += dropCar(t, u < 1 ? loopPt(u, 0)[0] : lerp(1360, 1600, clamp((t - tj - .3) / 2)), 560, 125);
      return s + sfxWord(t, tj + .32, 1360, 300, "BLOOP!", { size: 80, d: .8, rot: 6 }) + say("r107", 560, 170, t, { maxW: 700 }) + say("r108", 1500, 860, t) + HUD(t); } },
  { t0: gapCut("r108", "r109"), kind: "WIDE", subj: ["net"], scene: "ride", label: "WIDE: the view rises: the whole web glows like a net", render: (t) => netView(t, LA("r109")) + HUD(t) },
  /* POP! back to full size at the desk */
  { t0: MK("pop") - .02, kind: "MED", subj: ["basil", "momo", "pip"], scene: "ride", label: "MEDIUM: POP! back to full size at the desk",
    render: (t) => stageBG("vd3", [980, 760], 1.6, [960, 560], { blur: 2 }) + stageCast("momo", 420, 1240, 700, t, { in: MK("pop"), poses: [[0, "surprised"]] }) + stageCast("basil", 960, 1240, 640, t, { in: MK("pop") + .1, poses: [[0, "det_shocked"]] }) + stageCast("pip", 1500, 1240, 680, t, { in: MK("pop") + .2, flip: true, poses: [[0, "surprised"]] }) + sfxWord(t, MK("pop") + .05, 960, 250, "POP!", { size: 110, d: .85 }) + HUD(t) },
  { t0: gapCut("r109", "r110", .99) > MK("pop") + .9 ? MK("pop") + .95 : MK("pop") + .95, kind: "INS", subj: ["net-veins"], scene: "ride", label: "INSERT: NET VEINS (the leaf, its veins glowing)",
    render: (t) => { const tk = MK("netv") - .2; return plainBackdrop() + leafAt(700, 560, 2.8, -10, { id: "nl", glow: .6, hi: { small: 1 } }) + LAB(partTag(t, tk, 1480, 860, "NET VEINS", "split and join, like a net", "#A66A00", 1100, 560)) + kwChip(t, tk + .3, 1480, 720) + HUD(t); } },
];
// inside the drop (the MEDIUM): the drop big at the stalk's cut end, the tunnel mouth beyond
const rideInDrop = (t, still) => stageBG("vd3", [LEAFDESK[0] - 70, LEAFDESK[1] - 20], 3.2, [960, 600], { blur: 6 }) + dropCar(t, 900, 600, 430, ["momo", "basil", "pip"], 1, { poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]] } });
// the front of the drop, close: Basil and Momo (the main vein rushing past)
const rideFront = (t) => veinField({ main: 1 }) + `<g opacity=".5">${[0, 1, 2, 3, 4].map((i) => `<path d="M${n2(((i * 430 - t * 900) % 2200 + 2200) % 2200 - 200)} ${300 + i * 110} h160" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>` + dropCar(t, 960, 640, 560, ["momo", "basil"], 1, { poses: { momo: [[0, "cheer"], [LB("r105") - .3, "sit"]] } });
