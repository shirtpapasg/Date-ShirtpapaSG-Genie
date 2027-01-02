// s1.js: P6 EP10 Explained "How High Can the Skateboarder Go? Energy on a Ramp: Gravitational, Kinetic, Heat, Sound | P6 EP10" (2 Jan 2027):
// THE SHARED SHOT TEMPLATES, THE COLD OPEN (a void-deck playground: a curved toy U-ramp on a bench, a marble waiting at the top of one side
// behind a peg; Pip sits beside the far side; HOW HIGH CAN IT GO? and CLACK! from the first frame; Momo and Basil are already there by a
// cut), THE PICK (a skateboarder at the top of a U-shaped ramp, no push: 1 HIGHER THAN THE START, 2 NOT AS HIGH, 3 EXACTLY AS HIGH),
// THE LOCK-IN and THE PICKS (Pip 3, Momo 1, Basil 2).
// HOW EVERY SCIENCE LINE IS STAGED (House Rules, 2 Jan 2027, "show the science, then the faces"): Heart asks over the science, full frame
// (QI: an INSERT with a blue ask chip); a buddy who says what the science shows is heard over the science, drawn big in a panel, with the
// buddy small beside it (OB: a MEDIUM); a guess or a reaction is a close-up beside a round picture (CX: a CLOSE-UP).
// NO CAMERA MOVES IN CODE-BUILT SHOTS (House Rules, 2 Jan 2027): every shot is a still framing (a fixed view); a closer look is a CUT.
// DRAWING RULES (teacher, 23 Dec 2026): nobody walks (every move between places is a cut); no stretched arms (the buddies are their painted
// sprites; the code-art people have fixed-length limbs); nothing is held in a hand; whoever moves faces the way they go.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Built on P6 EP9 Explained's s1.js (its helpers, the lock-in card and the score bar); the ramp, the people and the cards are p6e10art.js.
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
/* ---------------------------------------------------------------- P6 EP10: fixed views and the three shot templates ---------------------------------------------------------------- */
const VC = (c, z) => [Math.max(960 / z, Math.min(1920 - 960 / z, c[0])), Math.max(540 / z, Math.min(1080 - 540 / z, c[1]))];   // the view never shows past the picture's edge
const BV = (c0, z, inner) => { const c = VC(c0, z); return `<g transform="translate(960 540) scale(${z}) translate(${-c[0]} ${-c[1]})">${inner}</g>`; };
const VW = (fn, c, z) => (t) => BV(c, z, fn(t));                     // a picture seen in a FIXED closer view (never a move)
const MKT = (m) => typeof m === "number" ? m : MK(m);
const CST = { a: ["#fff", "#2F6FD6"], g: ["#fff", GREY], w: ["#fff", P.ink], h: [HEAT910, "#fff"], s: [SND910, "#fff"], k: [KE910, "#fff"], p: [GPE910, "#fff"], r: ["#fff", RED910], y: [P.sun, P.ink] };
const fitW = (txt, size, maxW) => { let z = size; while (z > 24 && tw(txt, z, 700) + z * 1.5 > maxW) z -= 2; return z; };
// a column of chips (each pops on its own word): [mark or time, words, style]
const KWM910 = ["kwspeed", "kwpe", "kwgr", "kwke", "kwco"];
// the chips keep clear of the logo (top left), the scoreboard (top right) and the key-word shelf under it (as long as it will be while the chip shows)
const CHROW = (t, chips, y0 = 140, x = 960, size = 44, maxW = 1040, gap = 80) => (chips || []).map(([mk, txt, st], i) => { const c = CST[st || "y"], z = fitW(txt, size, maxW), tc = MKT(mk), hw = (tw(txt, z, 700) + z * 1.5) / 2 + 6, y = y0 + i * gap;
  const n = KWM910.filter((k) => MK(k) < tc + 14).length, lim = n ? 205 + 57 * n : 104; let xx = x;
  if (y - z < lim) xx = Math.min(xx, 1395 - hw); if (y - z < 104) xx = Math.max(xx, 400 + hw);
  return chipS(t, tc - .1, xx, y, txt, z, c[0], c[1]); }).join("");
let _sd910 = 200;
// QI: Heart asks over the science, full frame
const QI = (prev, id, sub, scene, pic, chips, o = {}) => ({ t0: o.t0 !== undefined ? o.t0 : gapCut(prev, id), kind: o.kind || "INS", subj: [sub].concat(o.subj || []), scene, away: 1,
  label: `${o.kind === "WIDE" ? "WIDE" : "INSERT"} (${sub}): ${o.note ? o.note + ": " : ""}Heart: ${TL.lines[id].text}`,
  render: (t) => pic(t) + (o.over ? o.over(t) : "") + CHROW(t, chips, o.y0 || 140, o.cx || 960) + (o.logoOnly ? LOGO(t) : HUD(t)) });
// OB: the science big in a panel (74 %), the speaker small at the right, heard over it
const OBG = { pip: ["#E9E2FF", "#CFC2F7"], momo: ["#FFE6DE", "#F7C7B8"], basil: ["#DDF5EE", "#B5E3D6"] };
const OBP = { x: 30, y: 250, k: .74 }, OBLX = 1920 - 30 - 1920 * .74;   // OBLX: the panel at the right (o.left: the buddy at the left), so two panel shots in a row are two different framings
function obPanel(inner, id, x0) { const w = 1920 * OBP.k, h = 1080 * OBP.k, OBPx = { ...OBP, x: x0 === undefined ? OBP.x : x0 };
  return `<g filter="url(#drop)"><rect x="${OBPx.x}" y="${OBP.y}" width="${w}" height="${h}" rx="30" fill="#fff"/></g><clipPath id="${id}"><rect x="${OBPx.x}" y="${OBP.y}" width="${w}" height="${h}" rx="30"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${OBPx.x} ${OBP.y}) scale(${OBP.k})">${inner}</g></g><rect x="${OBPx.x}" y="${OBP.y}" width="${w}" height="${h}" rx="30" fill="none" stroke="#fff" stroke-width="9"/>`; }
const OBPRE = { pip: ["thinking", "sit"], momo: ["cheer", "cheer"], basil: ["thinking", "arms_crossed"] };
const OB = (prev, id, who, sub, scene, pic, chips, o = {}) => { const sd = ++_sd910, ids = o.ids || id, pp = OBPRE[who];
  return { t0: o.t0 !== undefined ? o.t0 : gapCut(prev, [].concat(ids)[0]), kind: "MED", subj: [who, sub], scene, away: 1,
    label: `MEDIUM (${sub}, big in a panel; ${BNAME[who]} small at the ${o.left ? 'left' : 'right'}, heard over it): ${[].concat(ids).map((i) => TL.lines[i].text).join(" ")}`,
    render: (t) => softGround(OBG[who][0], OBG[who][1], sd) + obPanel(pic(t) + (o.over ? o.over(t) : ""), "ob" + sd, o.left ? OBLX : OBP.x) + CHROW(t, chips, OBP.y + 64, (o.left ? OBLX : OBP.x) + (o.cx || 960) * OBP.k, 40, 1000, 74)
      + stageCast(who, o.left ? 230 : 1690, 1076, 400, t, { flip: !o.left, look: o.left ? 3 : -3, poses: act(ids, o.pre || pp[0], o.post || pp[1]) }) + [].concat(ids).map((i) => say(i, o.left ? 236 : 900, o.left ? 560 : 150, t, { maxW: o.left ? 400 : 860, size: 38 })).join("") + HUD(t) }; };
// CX: a close-up of the buddy beside a round picture (P6 EP9's CU), the chips above / below the picture
const CXG10 = { pip: ["#2A1E5A", "#3E2E7A"], momo: ["#5A1E36", "#7A2E4E"], basil: ["#123A2C", "#1E5A44"] };
const CXP = { pip: ["thinking", "thinking"], momo: ["cheer", "cheer"], basil: ["thinking", "arms_crossed"] };
const CXB = (prev, id, who, sub, scene, pic, chips, o = {}) => { const sd = ++_sd910, c = (chips || []).map(([mk, txt, st]) => [mk, txt, fitW(txt, 42, 700), ...CST[st || "y"]]);
  const oo = { scene, side: who === "momo" ? "R" : undefined, g0: CXG10[who][0], g1: CXG10[who][1], seed: sd, pic, pbg: "#FFF8EC", pre: CXP[who][0], post: CXP[who][1], over: c.length >= 2 ? chipOver2(c[0], c[1]) : c.length ? chipOver(...c[0]) : undefined, ...o };
  return { t0: o.t0 !== undefined ? o.t0 : gapCut(prev, id), kind: "CU", subj: [who, sub], scene, label: `CLOSE-UP: ${BNAME[who]} beside a round picture (${sub}): ${TL.lines[id].text}`,
    render: (t) => cuWith(t, who, id, oo) + (o.logoOnly ? LOGO(t) : HUD(t)) }; };
// the trio standing (screen places), with their poses
const trio910 = (t, y, h, o = {}) => stageCast("pip", o.xs ? o.xs[0] : 560, y, h, t, { poses: o.pp || [[0, "sit"]], ...(o.pp ? { look: 3 } : idleBud606(t, 1, 3)), ...(o.po || {}) })
  + stageCast("momo", o.xs ? o.xs[1] : 960, y, h * 1.03, t, { poses: o.mp || [[0, "sit"]], ...(o.mp ? {} : idleBud606(t, 2, 0)), ...(o.mo || {}) })
  + stageCast("basil", o.xs ? o.xs[2] : 1360, y, h * 1.03, t, { flip: true, poses: o.bp || [[0, "arms_crossed"]], ...(o.bp ? { look: -3 } : idleBud606(t, 3, -3)), ...(o.bo || {}) });

/* ---------------------------------------------------------------- the skateboarder's runs (state functions: the science in one place) ---------------------------------------------------------------- */
// standing still at the top (a small balance sway only); a run DOWN from the top to the flat (her speed increases all the way down: fastest
// at the bottom); a run UP the far side (she slows down all the way up). The bars follow her HEIGHT in every frame.
const gOf910 = (x) => rampH910(x) / RP910.H;
const standS = (t) => ({ x: 258, dir: 1, c: .12, lean: 3 * Math.sin(t * 2.2) });
const downX = (u) => u <= 0 ? 258 : u < 1 ? 258 + 702 * Math.pow(u, 1.7) : Math.min(1106, 960 + 702 * 1.7 * (u - 1));
const upX = (u, he = .7) => { const xe = rampX910(RP910.H * he, 1); return u <= 0 ? 960 : u >= 1 ? xe : 960 + (xe - 960) * (1 - Math.pow(1 - u, 1.7)); };
const loopU = (u, tail = .22) => ((u % (1 + tail)) + 1 + tail) % (1 + tail);
const downS = (t, t0, D, loop) => { const u = (t - t0) / D, x = downX(loop ? loopU(u) : u); return { x, dir: 1, c: x < 320 ? .35 : .85, spin: x * 2.4, lean: 4 * Math.sin(t * 5) }; };
const upS = (t, t0, D, loop, he) => { const u = (t - t0) / D, x = upX(loop ? loopU(u, .12) : u, he); return { x, dir: 1, c: .85, spin: x * 2.4, lean: 4 * Math.sin(t * 5) }; };
const barsDown = (s, o = {}) => ({ g: gOf910(s.x), k: (1 - gOf910(s.x)) * .98, ...o });
const barsUp = (s, o = {}) => ({ g: gOf910(s.x), k: Math.max(0, .95 - gOf910(s.x)), ...o });
const rampTop = (t, o = {}) => ramp910(t, { ...standS(t), ...o });

/* ================================================================ THE COLD OPEN (the void-deck playground) ================================================================ */
const hookBig = (t) => slamV2("HOW HIGH", 112, 84, "#fff", clamp((t + .25) / .3), 700) + slamV2("CAN IT GO?", 216, 84, P.sun, clamp((t + .15) / .3), 700);
const hookWords = (x = 960, y = 92) => T(x, y, "HOW HIGH CAN IT GO?", 50, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const TOYC = [900, 850], TOYK = 1.05;
// the toy U-ramp on its bench at the playground; the marble rocks a little behind its peg (nothing is held; nobody reaches)
function toySet(t, o = {}) { const u = o.u !== undefined ? o.u : .004 + .004 * Math.sin(t * 5);
  return (o.bgz ? `<g transform="translate(960 830) scale(${o.bgz}) translate(-960 -830)">${bg("vdp4")}</g>` : bg("vdp4")) + `<rect x="0" y="830" width="1920" height="250" fill="#D9CDBA" opacity=".55"/>` + TF(TOYC[0], TOYC[1], 1, bench910(1240)) + TF(TOYC[0], TOYC[1], TOYK, toy910(t, { u, gate: o.gate !== false, dot: o.dot, cup: o.cup })); }
const toyTopR = () => [TOYC[0] + TOYK * TY910.W, TOYC[1] - TOYK * (40 + TY910.H)];
const toyPic = (o = {}) => (t, px, py, r) => picBg("#F3EBDD")(t, px, py, r) + TF(px, py + r * .55, r / 470, bench910(1000) + toy910(t, { u: .004 + .004 * Math.sin(t * 5), gate: 1, dot: 1, ...o }));
const SH_OPEN = () => [
  /* 1 INSERT, THE FIRST FRAME (0:00): the toy U-ramp close; the marble clacks into place at the top (CLACK!); Pip sits beside the far side */
  { t0: 0, kind: "INS", subj: ["pip", "toy-ramp"], scene: "hook", label: "INSERT (the first frame): a void-deck playground: a curved toy U-ramp on a bench, a marble at the top of one side behind a peg (CLACK!); HOW HIGH CAN IT GO?; Pip sits beside the far side; a dotted line at the same height draws across: Same height in, same height out. Um... it will land right back in my paw!",
    render: (t) => { const [rx, ry] = toyTopR();
      return toySet(t, { bgz: 1.05, dot: clamp((t - MK("osame") - .3) / 1.6) }) + (t >= MK("oland") - .1 ? redTrace(ringTrace(rx - 24, ry - 26, 46), clamp((t - MK("oland") + .1) / .5), 9) : "")
        + stageCast("pip", 1600, 1075, 470, t, { flip: true, look: -3, poses: act("o001", "thinking", "thinking") }) + hookBig(t)
        + sfxWord(t, .35, 420, 420, "CLACK!", { size: 70, d: .9, rot: -8 }) + chipA(t, MK("opaw") - .1, rx + 10, ry - 120, "RIGHT BACK UP HERE?", 40, "#fff", GREY) + say("o001", 1180, 330, t, { maxW: 560 }) + LOGO(t); } },
  /* 2 WIDE: Momo and Basil are already there (a cut: no walking) */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "toy-ramp"], scene: "hook", label: "WIDE: the playground: the toy U-ramp on its bench, the trio round it (Momo and Basil already there); Momo: Pip, what are you doing?",
    render: (t) => bg("vdp4") + `<rect x="0" y="830" width="1920" height="250" fill="#D9CDBA" opacity=".55"/>` + TF(960, 800, .62, bench910(1240) + TF(0, 0, TOYK, toy910(t, { u: .004 + .004 * Math.sin(t * 5), gate: 1, dot: 1 })))
      + stageCast("momo", 330, 1060, 400, t, { look: 3, poses: act("o002", "surprised", "thinking") }) + stageCast("basil", 1290, 1062, 400, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]], noreact: true }) + stageCast("pip", 1650, 1064, 380, t, { flip: true, look: -3, poses: [[0, "thinking"]] })
      + hookWords() + say("o002", 640, 300, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (sure, and wrong: even higher: GREY) */
  CXB("o002", "o003", "momo", "even-higher-guess", "hook", toyPic(), [["ohigher", "EVEN HIGHER?", "g"]], { logoOnly: 1, pbg: "#F3EBDD", pre: "cheer", post: "cheer" }),
  /* 4 CLOSE-UP: Basil (dry) */
  CXB("o003", "o004", "basil", "waiting-marble", "hook", toyPic(), [["omarble", "ONE MARBLE, WAITING", "w"]], { logoOnly: 1, pbg: "#F3EBDD", pre: "arms_crossed", post: "arms_crossed" }),
  /* 5 WIDE (the welcome): Heart arrives (the buddies wave once, then paws down) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "toy-ramp-hello"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the playground, the toy U-ramp behind them; the buddies wave, then paws down; HOW HIGH CAN IT GO?; LET'S INVESTIGATE!",
    render: (t) => { const w0 = LA("h005") + .05;
      return bg("vdp4") + `<rect x="0" y="830" width="1920" height="250" fill="#D9CDBA" opacity=".55"/>` + TF(960, 700, .5, bench910(1240) + TF(0, 0, TOYK, toy910(t, { u: .004 + .004 * Math.sin(t * 5), gate: 1, dot: 1 })))
        + trio910(t, 1066, 400, { xs: [420, 960, 1500], pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0 + .7)], bp: [[0, "arms_crossed"], [w0 + 1.0, "waving"], [w0 + 2.3, "arms_crossed"]], po: { jump: [[w0 + .2, 10]] }, bo: { noreact: true, jump: [[MK("hinv"), 10]] } })
        + (t >= MK("hhigh") - .1 ? TF(960, 150, spring(t, MK("hhigh") - .1, .4), hookWords(0, 20)) : "") + chipA(t, MK("hinv") - .1, 960, 260, "LET'S INVESTIGATE!", 52) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };
const QTXT = "How high does she get?";
const cards3 = (t, ys, k, o = {}) => [1, 2, 3].map((n) => TF(o.xs ? o.xs[n - 1] : 960, ys[n - 1], k, card910(t, n, { glow: o.glow ? o.glow(n) : 0, x: o.x ? o.x(n) : null }))).join("");
const cardLit = (t, n) => { const ti = [MK("c1"), MK("c2"), MK("c3")][n - 1] - .1, tn = n < 3 ? [MK("c2"), MK("c3")][n - 1] - .1 : 1e9; return t >= ti && t < tn ? 1 : 0; };
const bigNum910 = (n) => `<g filter="url(#dropS)"><circle r="120" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/></g>` + T(0, 58, String(n), 170, P.ink);
const cardPic = (n, o = {}) => objPic((t) => TF(0, 0, .3, card910(t, n, o)), "#FFF8EA", 1);
// the pick's run: she rolls down on "down", up the far side on "up" (the cut comes before she gets to her highest point)
const pickS = (t) => t < MK("ldown") - .1 ? standS(t) : t < MK("lup") ? downS(t, MK("ldown") - .1, MK("lup") - MK("ldown") + .1) : upS(t, MK("lup"), 2.6, 0, .5);
const SH_PICK = () => [
  /* WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears); Heart: Here's the big question.",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + trio910(t, 1040, 390, { pp: [[0, "thinking"]], mp: [[0, "thinking"]] }) + HUD(t) },
  QI("l101", "l102", "ramp-top", "pick", (t) => rampTop(t), [["lskate", "A SKATEBOARDER", "w"], ["ltop", "AT THE TOP OF A U-SHAPED RAMP", "y"], ["lpush", "NO PUSH AT ALL", "y"]], { y0: 200, over: (t) => stageQ(t, QTXT) }),
  QI("l102", "l103", "ramp-run", "pick", VW((t) => ramp910(t, { ...pickS(t), dot: clamp((t - MK("lhow") + .2) / .8) }), [1060, 600], 1.12), [["ldown", "SHE ROLLS DOWN", "w"], ["lup", "AND UP THE OTHER SIDE", "w"], ["lhow", "HOW HIGH DOES SHE GET?", "a"]], { y0: 200, over: (t) => stageQ(t, QTXT) }),
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three answer cards stacked (1 HIGHER THAN THE START; 2 NOT AS HIGH; 3 EXACTLY AS HIGH), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + cards3(t, [330, 570, 810], .86, { glow: (n) => .9 * cardLit(t, n) }) + stageQ(t, QTXT) + HUD(t) },
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; a big YOU number counts 1, 2, 3",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 3) }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 6, -3) })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, bigNum910(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3) + youPill(0, -170, .9)) : "") + HUD(t) },
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s): the question stays on screen; the three answer cards glow in turn", render: (t) => lockCard(t) + HUD(t) },
  /* WIDE (the picks open on their wide): a big number above each buddy: Pip 3, Momo 1, Basil 2; Pip says his */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "picks", label: "WIDE: the picks (a big number card above each: Pip 3, Momo 1, Basil 2); Pip: Three. Um... exactly as high. Same height in, same height out.",
    render: (t) => bg("stage") + [["3", 480, 0], ["1", 960, 1], ["2", 1440, 2]].map(([n, x, i]) => TF(x, 330 + 6 * Math.sin(t * 1.6 + i), spring(t, SCN.picks.t0 + .2 + i * .25, .4), `<g filter="url(#drop)"><rect x="-90" y="-90" width="180" height="180" rx="30" fill="${CARDC910[+n - 1]}" stroke="#fff" stroke-width="8"/></g>` + T(0, 40, n, 120, "#fff"))).join("")
      + stageCast("pip", 480, 1050, 380, t, { poses: act("p101", "thinking", "thinking"), look: 3 }) + stageCast("momo", 960, 1050, 390, t, { poses: [[0, "cheer"]], ...idleBud606(t, 7, 0) }) + stageCast("basil", 1440, 1050, 400, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 8, -3) }) + say("p101", 1000, 560, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 1 (higher: she speeds up on the way down!); SPEED pops",
    render: (t) => softGround("#5A1E36", "#7A2E4E", 131) + TF(560, 800, .5, card910(t, 1, {})) + stageCast("momo", 1400, 1430, 1150, t, { flip: true, look: -2, poses: act("p102", "cheer", "cheer") }) + say("p102", 780, 330, t, { maxW: 600 }) + HUD(t) },
  { t0: kwCut("p102", "p103", "kwspeed"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (not as high: some energy goes somewhere else)",
    render: (t) => softGround("#123A2C", "#1E5A44", 141) + TF(1340, 800, .5, card910(t, 2, {})) + stageCast("basil", 620, 1430, 1150, t, { look: 2, poses: act("p103", "arms_crossed", "arms_crossed") }) + say("p103", 1180, 330, t, { maxW: 620 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the ramp and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 300], RR = 200, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0] - 960 * .2} ${RC[1] - 640 * .2}) scale(.2)">${ramp910(t, { ...standS(t), dot: 1 })}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 32, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 70, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [620, 790, 960], .6, { xs: [1050, 1050, 1050], glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1640, 300, "LOCK IT IN!", 46, P.sun, { ls: 3 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "")
    + stageCast("pip", 200, 1076, 380, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
