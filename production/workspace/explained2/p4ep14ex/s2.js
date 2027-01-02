// s2.js: P4 EP14 Explained: ZOOM IN! (Dr Binocs style: on a plain backdrop: we see an object only when light from it ENTERS OUR EYES (an
// eye, rays going in); the lamp is a SOURCE OF LIGHT (lit, red-traced); its light enters our eyes DIRECTLY (a red ray lamp -> eye); the
// book gives out no light of its own (in the dark); light from the lamp bounces off it: REFLECTED (BOING!); the REFLECTED LIGHT enters our
// eyes (the ray book -> eye, the eye lights); Basil: my eyes don't shine out?; ✗ EYES SHINE OUT vs ✓ LIGHT ENTERS THE EYES; Momo: but WHY
// can I see the Moon?) and THE RIDE ON A BEAM OF SUNLIGHT (The Magic School Bus: shrink onto a beam of sunlight by the Sun; never look at
// the Sun; across dark space (WHOOSH!); the Moon ahead (no light of its own); the beam bounces off it (BOINK!); down to Earth; into a
// child's eye at the void deck (DING!), the child sees the Moon; POP! back to size).
// Every light ray (ep14art.js rayP) is a straight red line, its arrowheads pointing the way the light travels: from the source or the
// object INTO the eye, never out of it. Camera moves: the two of the episode (the ZOOM IN! dive onto the desk, the shrink onto the beam).
// The Mark Sentence card shots are made in s3.js (msCard(i): the card flies in, Momo's "Say it with me!", then the card read).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the desk at night, the lamp lit and the book on it (a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(`<g filter="url(#e13Night)">${bg("vd3")}</g>`, c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
const deskBook = () => camPt(ZC, [800, 730]);   // the ZOOM IN! dive: between the lamp and the book (clear of every face)

// screen positions used by the diagrams: the lamp's bulb at (x, y - 232 k) for TF(x, y, k, lampP())
const bulb = (x, y, k) => [x, y - 232 * k];
// 15: ENTERS OUR EYES: an eye big on a plain backdrop, light rays going INTO it from the left
function shotEnters(t) { const e = MK("enters") - .3, X = 1180, Y = 560, K = 1.7, [ix, iy] = eyeIn(X, Y, K);
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + TF(X, Y, K, eyeP(t, { lit: clamp((t - e - .8) / .3) * (.7 + .3 * Math.sin(t * 4)) }))
    + [[260, 300], [220, 560], [260, 820]].map(([x, y], i) => rayP([[x, y], [ix - 10, iy + (i - 1) * 22]], clamp((t - e - i * .12) / .8))).join("")
    + chip(t, MK("zobj") - .2, 420, 960, "an object we see", 48, "#fff") + chip(t, e, 1180, 900, "light ENTERS OUR EYES", 60); }
// 16: SOURCE OF LIGHT: the desk lamp big and lit on a dark backdrop, its outline red-traced: it gives out its own light
function shotSource(t) { const sr = MK("kwsrc") - .1, X = 640, Y = 1000, K = 1.95;
  return plainBackdrop({ c0: "#3A2F7A", c1: "#17123A" }) + TF(X, Y, K, lampP(t, { on: 1 })) + TF(X, Y, K, redTrace(LAMP_D, clamp((t - sr) / .7), 10, K))
    + chip(t, sr + 2.3, 1350, 700, "gives out its own light", 52, "#fff", "#C2410C"); }
// 17: DIRECTLY: the lamp at the left, an eye at the right, a red ray straight from the bulb into the eye
function shotDirect(t) { const r0 = MK("zent") - .2, LX = 360, LY = 940, LK = 1.15, EX = 1470, EY = 600, EK = 1.35, [bx, by] = bulb(LX, LY, LK), [ix, iy] = eyeIn(EX, EY, EK), arr = r0 + .9;
  return plainBackdrop({ c0: "#E6F4FF", c1: "#A8CDEB" }) + TF(LX, LY, LK, lampP(t, { on: 1 })) + TF(EX, EY, EK, eyeP(t, { lit: clamp((t - arr) / .3) * (.7 + .3 * Math.sin(t * 4)) }))
    + rayP([[bx + 70, by], [ix - 10, iy]], clamp((t - r0) / .9)) + chip(t, MK("kwdir") + 2.3, 900, 900, "straight into our eyes", 52, "#fff", "#1F5FD0"); }
// 18: the book alone in the dark: it gives out no light of its own (only its shape, very dim)
function shotBookDark(t) { return `<rect width="1920" height="1080" fill="#07060F"/>` + `<ellipse cx="960" cy="900" rx="520" ry="60" fill="#151228"/>` + TF(960, 900, 1.9, bookP(t, { dark: .82 }))
  + chip(t, LA("z104") - .1, 960, 150, "the book in the dark", 48, "#fff") + chip(t, MK("zno") - .2, 960, 990, "NO light of its own", 56, "#fff", "#9E1328"); }
// 19: REFLECTED: the lamp's light reaches the book and bounces off it (BOING!)
function shotReflect(t) { const r0 = MK("bounce") - .6, LX = 330, LY = 980, LK = 1.0, BX = 1150, BY = 960, BK = 1.45, [bx, by] = bulb(LX, LY, LK), hit = [BX - 40, BY - 200 * BK], out = [1720, 300];
  const u1 = clamp((t - r0) / .7), u2 = clamp((t - r0 - .75) / .6);
  return plainBackdrop({ c0: "#FFF1E6", c1: "#F6CBA8" }) + TF(LX, LY, LK, lampP(t, { on: 1 })) + `<ellipse cx="${BX}" cy="${n2(BY - 160 * BK)}" rx="260" ry="320" fill="url(#e13Warm)" opacity="${n2(.6 * u1)}"/>` + TF(BX, BY, BK, bookP(t))
    + rayP([[bx + 60, by], hit], u1) + (u1 >= 1 ? rayP([hit, out], u2) : "")
    + sfxWord(t, r0 + .75, 1500, 780, "BOING!", { size: 96, d: .9, rot: 8 }) + chip(t, MK("zrefl") - .2, 760, 150, "the light is REFLECTED", 56, "#fff", "#C2410C"); }
// 20: REFLECTED LIGHT: the lamp (small, top left) lights the book; the reflected light goes from the book INTO the eye (red trace), the eye lights
function shotRefLight(t) { const r0 = MK("kwrl") - .1, LX = 200, LY = 560, LK = .62, BX = 620, BY = 1000, BK = 1.2, EX = 1480, EY = 640, EK = 1.3, [bx, by] = bulb(LX, LY, LK), face = [BX + 20, BY - 190 * BK], [ix, iy] = eyeIn(EX, EY, EK), arr = r0 + 1.0;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + TF(LX, LY, LK, lampP(t, { on: 1 })) + TF(BX, BY, BK, bookP(t)) + TF(EX, EY, EK, eyeP(t, { lit: clamp((t - arr) / .3) * (.7 + .3 * Math.sin(t * 4)), ph: .7 }))
    + rayP([[bx + 40, by], [face[0] - 40, face[1] - 20]], 1, { op: .45, w: 9 }) + rayP([face, [ix - 10, iy]], clamp((t - r0) / 1.0))
    + chip(t, MK("zsee") - .2, 1240, 990, "we see the book", 52, "#fff", "#1F8A4C"); }
// 22: ✗ EYES SHINE OUT (card 1, the ✗ at the start of its line) beside ✓ LIGHT ENTERS THE EYES (a ray going into an eye)
function shotInto(t) { const a = LA("z108") - .1, b = MK("into") - .2, EX = 1440, EY = 560, EK = 1.2, [ix, iy] = eyeIn(EX, EY, EK);
  return plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + divider + TF(480, 560, .85, x2fixCard(t, 1)) + chip(t, a, 480, 920, "✗ eyes shine out", 54, "#fff", "#9E1328")
    + TF(EX, EY, EK, eyeP(t, { lit: clamp((t - b - .8) / .3) * .8, ph: 1.3 })) + rayP([[1000, 300], [ix - 10, iy]], clamp((t - b) / .8)) + rayP([[1000, 800], [ix - 10, iy + 20]], clamp((t - b - .15) / .8))
    + chip(t, b, 1360, 920, "✓ light ENTERS the eyes", 54, "#fff", "#1F8A4C") + chip(t, MK("never") - .2, 960, 150, "never out of them", 50); }
// a buddy's reaction close-up: back in the room (the void deck at night, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => nightBG([o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio round the desk, the lamp lit, the book; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the lamp and the book; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the desk, out onto an eye big on a plain backdrop */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["desk"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the lamp and the book",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskBook();
      return zoomThrough(u, lx, ly, deskSrc(t), shotEnters(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 360, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["eye-enters"], scene: "zoom", label: "INSERT: ENTERS OUR EYES: an eye on a plain backdrop, light going in", render: (t) => shotEnters(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["lamp-source"], scene: "zoom", label: "INSERT: SOURCE OF LIGHT: the lamp lit, red-traced (gives out its own light)", render: (t) => shotSource(t) + HUD(t) },
  { t0: gapCut("z103", "z103b", .85), kind: "INS", subj: ["lamp-eye"], scene: "zoom", label: "INSERT: DIRECTLY: a red ray from the lamp straight into the eye", render: (t) => shotDirect(t) + HUD(t) },
  { t0: gapCut("z103b", "z104", .97), kind: "INS", subj: ["book-dark"], scene: "zoom", label: "INSERT: the book alone in the dark: no light of its own", render: (t) => shotBookDark(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["lamp-book"], scene: "zoom", label: "INSERT: REFLECTED: a red ray lamp -> book, bouncing off (BOING!)", render: (t) => shotReflect(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["book-eye"], scene: "zoom", label: "INSERT: REFLECTED LIGHT: the ray book -> eye (red trace), the eye lights", render: (t) => shotRefLight(t) + HUD(t) },
  { t0: gapCut("z106", "z107", .9), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: my eyes don't shine out like torches? (surprised)",
    render: (t) => zoomCU(t, "basil", 1250, 1330, 1150, { flip: true, look: -2, wx: 1300, poses: [[0, "surprised"], [LB("z107") + .2, "thinking"]] }) + say("z107", 620, 240, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["eyes-out-in"], scene: "zoom", label: "INSERT: ✗ EYES SHINE OUT (card 1) beside ✓ LIGHT ENTERS THE EYES", render: (t) => shotInto(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY can I see the Moon at night? (MOON pops)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z109") + .05, "surprised"], [LB("z109") + .9, "sit"]] }) + say("z109", 640, 220, t, { maxW: 680 }) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the Sun (big, at the left edge) and its beam of sunlight across dark space; the trio floating near it, about to hop on
const BEAMY = 640;
function spaceSun(t, o = {}) { return spaceBG(t, o) + `<circle cx="-40" cy="${BEAMY}" r="520" fill="url(#e13Warm)" opacity=".9"/>` + TF(-60, BEAMY, 2.4, sunP(t, 130)); }
function shotSpaceWide(t) { return spaceSun(t) + beamP(t, 200, 1980, BEAMY, 70, { speed: 600 })
  + stageCast("momo", 1180, 1060, 300, t, { poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1460, 1060, 310, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("pip", 1720, 1060, 290, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const beamPt = () => [760, BEAMY];
// the riders on a beam (screen units): the trio stand on its middle line, facing the way the light goes (to the right)
const RID = { momo: -170, basil: 0, pip: 170 };
function beamRiders(t, X, Y, h, poses = {}, o = {}) { let s = "";
  for (const who of o.cast || ["momo", "basil", "pip"]) s += stageCast(who, X + RID[who] * h / 190, Y + h * .04, h, t, { flip: o.left ? who !== "pip" : who === "pip", look: (o.left ? -1 : 1) * (who === "pip" ? -3 : 3), poses: poses[who] || [[0, "sit"]], achieved: (o.ach || {})[who] });
  return s; }
// 24 MED: the trio standing on the beam, the Sun's glare behind them at the left (they face away from it); Pip: never look at the Sun!
function shotOnBeam(t) { return spaceBG(t, { drift: t * 40 }) + `<circle cx="-120" cy="560" r="700" fill="url(#e13Warm)"/>` + beamP(t, -60, 1980, 880, 120, { speed: 800 })
  + beamRiders(t, 1060, 880, 380, { pip: [[0, "worried"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] }); }
// 25 WIDE: the beam flies across dark space, its front racing to the right with the trio small on it (WHOOSH!)
function shotBeamFly(t) { const u = clamp((t - gapCut("r102", "r103")) / 3.6), X = lerp(560, 1500, eio(u));
  return spaceBG(t, { drift: t * 80 }) + beamP(t, -60, X, 560, 60, { speed: 900, head: 1 }) + beamRiders(t, X - 90, 560, 80, {}) + sfxWord(t, LA("r103") + .2, 640, 300, "WHOOSH!", { size: 92, d: 1.1, rot: -6 }); }
// 26 TWO: Basil and Momo at the front of the beam, the stars streaking past (We're going so fast!)
function shotFast(t) { let s = spaceBG(t, { drift: t * 600 });
  for (let i = 0; i < 26; i++) { const y = hash(i, 101) * 1080, x = ((hash(i, 103) * 2600 - t * 2400) % 2600 + 2600) % 2600 - 300; s += `<path d="M${n2(x)} ${n2(y)} h${n2(160 + 200 * hash(i, 105))}" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>`; }
  return s + beamP(t, -60, 1980, 940, 120, { speed: 1600 }) + stageCast("momo", 700, 960, 560, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 1220, 960, 580, t, { look: 3, poses: [[0, "surprised"], [LB("r104") + .1, "cheer"], [LB("r104") + 1.2, "sit"]], achieved: true }) + say("r104", 1500, 200, t, { maxW: 560 }); }
// the Moon from space (screen units), its side facing the Sun (the LEFT) lit, the far side in shadow
const moonSide = (x, y, r) => TF(x, y, 1, moonP(r, { glow: 0 })) + `<clipPath id="mnS${x}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#mnS${x})"><ellipse cx="${n2(x + r * .9)}" cy="${y}" rx="${n2(r * .75)}" ry="${n2(r * 1.2)}" fill="#0B1238" opacity=".62"/></g>`;
// 27 WIDE: the grey Moon ahead (lit on the side facing the Sun), the beam's front and the trio coming in from the left
function shotMoonAhead(t) { const u = clamp((t - gapCut("r104", "r105")) / 3.4), X = lerp(260, 780, u);
  return spaceBG(t) + moonSide(1400, 520, 330) + beamP(t, -60, X, 520, 50, { speed: 900, head: 1 }) + beamRiders(t, X - 80, 520, 70, {})
    + chip(t, MK("rno") - .2, 1400, 950, "no light of its own", 52, "#fff", "#9E1328"); }
// 28 WIDE: the beam hits the Moon and bounces off it, away to the lower left (BOINK!); the trio ride the bounced light (Momo)
const HIT = [610, 420];   // the left (sunlit) edge of the Moon, drawn closer here than in the shot before (a clear change of picture)
function shotBounce(t) { const t0 = gapCut("r105", "r106"), hitT = t0 + .5, u = clamp((t - hitT) / 2.2), out = [lerp(HIT[0], 260, eio(u)), lerp(HIT[1], 940, eio(u))], fx = lerp(-60, HIT[0], clamp((t - t0) / .5));
  let s = spaceBG(t) + `<rect width="1920" height="1080" fill="#3A1F5A" opacity=".35"/>` + moonSide(1000, 330, 400) + beamP(t, -60, fx, HIT[1], 50, { speed: 900, head: t < hitT });
  if (t < hitT) return s + beamRiders(t, fx - 80, HIT[1], 70, {}) + say("r106", 300, 200, t, { maxW: 440 });
  const ang = Math.atan2(out[1] - HIT[1], out[0] - HIT[0]) * 180 / Math.PI, L = Math.hypot(out[0] - HIT[0], out[1] - HIT[1]);
  s += `<g transform="translate(${HIT[0]} ${HIT[1]}) rotate(${n2(ang)})">${beamP(t, 0, L, 0, 44, { speed: 900, head: 1 })}</g>`;
  return s + beamRiders(t, out[0] + 60, out[1] - 10, 84, { momo: [[0, "surprised"], [LB("r106") + .1, "cheer"], [LB("r106") + 1.2, "sit"]] }, { left: true, ach: { momo: true } })
    + sfxWord(t, hitT, 1560, 860, "BOINK!", { size: 96, d: .9, rot: -8 }) + say("r106", 300, 200, t, { maxW: 440 }); }
// 29 WIDE: the bounced light heads down to the Earth (big, lower left); the Moon small at the top right; the trio on the front
function shotToEarth(t) { const t0 = gapCut("r106", "r107"), u = clamp((t - t0) / 3.6), M0 = [1560, 250], E0 = [600, 760], X = lerp(M0[0] - 70, E0[0] + 330, eio(u)), Y = lerp(M0[1] + 40, E0[1] - 170, eio(u));
  const ang = Math.atan2(Y - M0[1], X - M0[0]) * 180 / Math.PI, L = Math.hypot(X - M0[0], Y - M0[1]);
  return spaceBG(t) + TF(E0[0], E0[1], 1, earthP(t, 360)) + moonSide(M0[0], M0[1], 110) + `<g transform="translate(${M0[0]} ${M0[1]}) rotate(${n2(ang)})">${beamP(t, 0, L, 0, 34, { speed: 900, head: 1 })}</g>`
    + beamRiders(t, X + 40, Y - 6, 66, {}, { left: true }) + chip(t, MK("rrefl") - .2, 1360, 930, "the Moon REFLECTS light from the Sun", 50, "#fff", "#1F5FD0") + chip(t, MK("earth") - .2, 600, 300, "down to Earth", 50); }
// the night sky over the blocks (the outdoor void deck, ep13's hook picture, quieter): the Moon at the top left
function nightOut(t) { let s = `<rect width="1920" height="1080" fill="url(#e13Sky)"/>`;
  for (let i = 0; i < 50; i++) s += `<circle cx="${n2(hash(i, 31) * 1920)}" cy="${n2(hash(i, 33) * 520)}" r="${n2(1.5 + 2 * hash(i, 35))}" fill="#fff" opacity="${n2(.3 + .4 * (.5 + .5 * Math.sin(t * 2 + i)))}"/>`;
  [[900, 420, 300], [1240, 380, 320], [1600, 450, 300]].forEach(([x, y, w], b) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${1080 - y}" fill="#1B2350" stroke="#0E1433" stroke-width="6"/>`;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) { const on = hash(b * 50 + r * 5 + c, 41) > .62; s += `<rect x="${x + 22 + c * (w - 40) / 5}" y="${y + 28 + r * 62}" width="${n2((w - 40) / 5 - 16)}" height="34" rx="4" fill="${on ? "#FFD97A" : "#2A3468"}" opacity="${on ? .85 : 1}"/>`; } });
  return s + `<rect x="0" y="900" width="1920" height="180" fill="#3A3A5A"/><path d="M0 900 H1920" stroke="#151530" stroke-width="6"/>`; }
// 30 WIDE: at the void deck at night, a child looks up at the Moon; the light from the Moon goes INTO the child's eye (DING!)
const KID = [760, 960, 1.9], MOON30 = [300, 240, 120];
function shotKid(t) { const t0 = gapCut("r107", "r108"), ex = KID[0] - 20 * KID[2], ey = KID[1] - 248 * KID[2], u = clamp((t - t0) / 1.6), din = t0 + 1.6;
  const v = Math.min(.6, eio(u)), X = lerp(MOON30[0] + 90, ex - 14, v), Y = lerp(MOON30[1] + 70, ey - 6, v) - 30;   // the riders stop short of the child's face (the light goes on into the eye)
  return nightOut(t) + TF(MOON30[0], MOON30[1], 1, moonP(MOON30[2])) + TF(KID[0], KID[1], KID[2], kid14(t))
    + rayP([[MOON30[0] + 90, MOON30[1] + 70], [ex - 14, ey - 6]], u, { w: 10 }) + beamRiders(t, X, Y, 56, {})
    + sfxWord(t, din, 1250, 420, "DING!", { size: 96, d: .9, rot: 6 }) + chip(t, MK("sees") - .2, 1350, 700, "the child sees the Moon", 52, "#fff", "#1F8A4C"); }
// 31 MED: back at the void deck at night: the trio step off the end of the beam (POP! back to size)
function shotLand(t) { const p = MK("pop") + .1, land = gapCut("r108", "r109"), fade = 1 - clamp((t - p) / .5);
  return nightBG([1000, 760], 1.7, [960, 560], { blur: 3 }) + (fade > 0 ? `<g opacity="${n2(fade)}">${beamP(t, -60, 1980, 980, 70, { speed: 300 })}</g>` : "")
    + stageCast("momo", 520, 1050, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1050, 410, t, { poses: [[0, "sit"]] })
    + stageCast("pip", 1400, 1050, 390, t, { flip: true, look: -3, achieved: true, poses: [[0, "sit"], [LB("r109") + .1, "cheer"], [LB("r109") + 1.2, "sit"]], jump: [[land + .1, 16]] })
    + say("r109", 1360, 330, t, { maxW: 520 }) + sfxWord(t, p, 760, 380, "POP!", { size: 100, d: .9 }); }

const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): dark space, the Sun at the left, its beam of sunlight; the trio near it (SUNLIGHT pops) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "sunbeam"], scene: "ride", label: "WIDE: space: the Sun at the side, a beam of sunlight; the trio (Heart: shrink!)", away: 1, render: (t) => shotSpaceWide(t) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the beam */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["sunbeam"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the beam of sunlight",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = beamPt(), t1 = MK("shrinkmove") + .9;
      return zoomThrough(u, lx, ly, shotSpaceWide(t), shotOnBeam(t1)) + sfxWord(t, MK("shrinkmove") + .02, 420, 300, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on the beam, facing away from the Sun (Pip: never look at the Sun!)", away: 1, render: (t) => shotOnBeam(t) + say("r102", 1300, 200, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["beam-fly"], scene: "ride", label: "WIDE: the beam flies across dark space (WHOOSH!)", away: 1, render: (t) => shotBeamFly(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the front of the beam (We're going so fast!)", away: 1, render: (t) => shotFast(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["moon-ahead"], scene: "ride", label: "WIDE: the grey Moon ahead, its lit side facing the Sun", away: 1, render: (t) => shotMoonAhead(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["moon-bounce", "momo"], scene: "ride", label: "WIDE: the beam hits the Moon and bounces off (BOINK!)", away: 1, render: (t) => shotBounce(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["to-earth"], scene: "ride", label: "WIDE: the reflected light heads down to Earth", away: 1, render: (t) => shotToEarth(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["child-eye"], scene: "ride", label: "WIDE: the light from the Moon enters a child's eye at the void deck (DING!)", away: 1, render: (t) => shotKid(t) + HUD(t) },
  { t0: gapCut("r108", "r109"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: the trio step off the beam (POP! back to size)", away: 1, render: (t) => shotLand(t) + HUD(t) },
];
