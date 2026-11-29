// s2.js: P4 EP5 Explained: ZOOM IN! (Dr Binocs style: the see-through child big on a plain backdrop; one system at a time, lit,
// red-traced, labelled with its job: RESPIRATORY, CIRCULATORY, SKELETAL, MUSCULAR, DIGESTIVE) and THE RIDE IN A DROP OF BLOOD (The Magic
// School Bus: the heart pumps the drop away, past the lungs (oxygen hops on), past the digestive system (digested food hops on), to a leg
// muscle (both hop off), back to the heart; the five systems linked; POP! back). Camera moves: the two of the episode (the ZOOM IN! dive,
// the shrink into the drop). Organs are pictures that point to each system (their parts are P5); no part names but the lungs and the heart.
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const circD = (x, y, r) => `M${n2(x + r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 1 1 ${n2(x - r)} ${n2(y)} A${n2(r)} ${n2(r)} 0 1 1 ${n2(x + r)} ${n2(y)}`;
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the body model on the Help Desk (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskBody(t, { blink: blinkE5(t, 1.1) }) + (o.drop ? TF(BDESK[0] + BDESK[2] * 46, BDESK[1] + BDESK[2] * -620, .34, `<circle r="70" fill="#FFF6B0" opacity="${n2(.35 + .2 * Math.sin(t * 5))}"/>` + bloodDrop(1)) : ""), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 120, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
const bloodDrop = (k = 1) => `<g transform="scale(${k})"><path d="M0 -60 Q34 -14 34 14 A34 34 0 0 1 -34 14 Q-34 -14 0 -60Z" fill="#E03A52" opacity=".95" stroke="#7A0F22" stroke-width="5"/><ellipse cx="-12" cy="2" rx="8" ry="14" fill="#fff" opacity=".7"/></g>`;
// the big body on a clean backdrop: feet at (X, Y), scale K; the screen point of a local point
const zpt = (p, z) => [z.X + z.K * p[0], z.Y + z.K * p[1]];
const bigBody = (t, o, z) => TF(z.X, z.Y, z.K, bodyE5(t, o));
const ZB = { X: 760, Y: 1050, K: 1.0 };                                 // the whole child (about 970 px tall)
const ZCH = { X: 700, Y: 2140, K: 2.55 };                               // close on the chest (the lungs and the heart fill the frame)
// 15: a system = different parts working together to do a job (all five faintly lit, one after another, briefly)
function shotSystems(t) { const t0 = LA("z102"), k = (i) => .35 + .5 * Math.max(0, Math.sin(clamp((t - t0 - .4 * i) / 1.6) * Math.PI));
  return plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + bigBody(t, { lit: Object.fromEntries(SYS.map((s, i) => [s, k(i) - .35])), base: .35, flow: .6, blink: blinkE5(t) }, ZB)
    + chip(t, MK("parts") - .2, 1440, 420, "A SYSTEM:", 56) + chip(t, MK("parts") + .2, 1440, 530, "different parts", 46, "#fff") + chip(t, MK("job") - .5, 1440, 640, "working together to do a job", 40, "#fff"); }
// 16: RESPIRATORY SYSTEM (the lungs lit; a red trace round them)
function shotResp(t) { const u = clamp((t - MK("resp") + .3) / 1.2), z = ZCH;
  return plainBackdrop({ c0: "#FFF1F4", c1: "#F4CFD8" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { resp: 1 }, base: .18, breath: 2.6 }) + redTrace(LUNGS_TRACE, u, 12, z.K))
    + LAB(partTag(t, MK("resp") - .1, 1490, 470, "RESPIRATORY SYSTEM", "the lungs help you breathe", "#C4170F", ...zpt([128, -650], z), { size: 54, lsize: 36 })) + kwChip(t, MK("resp") + .4, 1490, 300); }
// 17: OXYGEN IN, CARBON DIOXIDE OUT (WHOOSH!): air bubbles flow in through the mouth to the lungs, grey puffs flow out
function shotAir(t) { const z = { X: 700, Y: 1900, K: 1.9 }, m = zpt([0, -830], z), l = zpt([-60, -640], z), ox = MK("oxy") - .2, co = MK("co2") - .2;
  let s = plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { resp: .85 }, base: .15, breath: 2.4 }));
  if (t >= ox) for (let i = 0; i < 6; i++) { const u = ((t - ox) * .7 + i / 6) % 1, p = u < .5 ? [lerp(m[0] - 380, m[0], u * 2), lerp(m[1] - 60, m[1], u * 2)] : [lerp(m[0], l[0] + (i % 2 ? 150 : 0), (u - .5) * 2), lerp(m[1], l[1] + 40 * (i % 3), (u - .5) * 2)]; s += oxBubble(p[0], p[1], 1.25); }
  if (t >= co) for (let i = 0; i < 5; i++) { const u = ((t - co) * .6 + i / 5) % 1, p = [lerp(m[0] + 20, m[0] + 440, u), lerp(m[1] + 10, m[1] - 120 - 40 * (i % 2), u)]; s += `<circle cx="${n2(p[0])}" cy="${n2(p[1])}" r="${n2(22 + 10 * u)}" fill="#B9B4C6" stroke="#6E6890" stroke-width="4" opacity="${n2(1 - u * .6)}"/>`; }
  return s + chip(t, ox, 1500, 300, "OXYGEN: IN", 52, "#D9F1FF", "#1D5E93") + chip(t, co, 1500, 430, "CARBON DIOXIDE: OUT", 48, "#ECEAF2", INK5) + sfxWord(t, ox + .2, 1420, 660, "WHOOSH!", { size: 88, d: .85, rot: -6, col: "#9FD8FF" }); }
// 19: CIRCULATORY SYSTEM (the heart lit; a red trace round it); before the word, the lungs still breathing
function shotCirc(t) { const g = clamp((t - MK("circ") + .3) / .5), u = clamp((t - MK("circ") + .1) / 1.0), z = ZCH;
  return plainBackdrop({ c0: "#FFF0F0", c1: "#F2C9C9" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { resp: .5 * (1 - g), circ: g }, base: .2, beat: .8 }) + redTrace(HEART_TRACE, u, 12, z.K))
    + LAB(partTag(t, MK("circ") - .1, 1480, 520, "CIRCULATORY SYSTEM", "the heart pumps blood", "#C4170F", ...zpt([90, -622], z), { size: 54, lsize: 36 })) + kwChip(t, MK("circ") + .4, 1480, 350); }
// 20: blood flows out to the hands and feet and back (THUMP-THUMP!)
function shotFlow(t) { const z = { X: 760, Y: 1050, K: 1.0 };
  return plainBackdrop({ c0: "#FFF6F2", c1: "#EED3CC" }) + bigBody(t, { lit: { circ: 1 }, base: .15, flow: 1, beat: .75, blink: blinkE5(t) }, z)
    + sfxWord(t, LA("z107") + .15, 1260, 400, "THUMP-THUMP!", { size: 56, d: .9, rot: -6, col: "#FF6B6B" }) + chip(t, MK("pumps") - .1, 1440, 520, "the heart pumps blood", 46, "#fff") + chip(t, MK("allparts") - .1, 1440, 640, "to all parts of the body", 46); }
// 22: side by side: HEART pumps blood vs LUNGS help you breathe
function shotHeartLungs(t) { const hk = MK("hpb") - .2, lk = MK("lungs") - .2;
  return plainBackdrop({ c0: "#FFF6EE", c1: "#EEDCCB" }) + divider + TF(480, 560, 1, sysIcon(t, 1.45, "circ")) + TF(1440, 560, 1, sysIcon(t, 1.55, "resp"))
    + LAB(TF(480, 200, 1, tpill(0, 0, "THE HEART", 56, "#fff", "#C4170F", { w: 700 }))) + LAB(TF(1440, 200, 1, tpill(0, 0, "THE LUNGS", 56, "#fff", "#C4170F", { w: 700 })))
    + chip(t, hk, 480, 900, "pumps blood", 50) + chip(t, lk, 1440, 900, "help you breathe", 50); }
// 23: SKELETAL SYSTEM (the skeleton lit; a red trace along it)
function shotSkel(t) { const u = clamp((t - MK("skel") + .3) / 1.6), z = { X: 700, Y: 1050, K: 1.0 };
  return plainBackdrop({ c0: "#D6E4F2", c1: "#7F9CBC" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { skel: 1 }, base: .15, blink: blinkE5(t, .5) }) + redTrace(SKEL_TRACE, u, 10, z.K))
    + LAB(partTag(t, MK("skel") - .1, 1440, 400, "SKELETAL SYSTEM", "supports the body", "#C4170F", ...zpt([200, -640], z), { size: 54, lsize: 38 })) + kwChip(t, MK("skel") + .4, 1440, 240)
    + chip(t, MK("shape") - .3, 1440, 620, "gives the body its shape", 44, "#fff"); }
// 24: the bones round the chest glow over the heart and lungs (PROTECTS THE ORGANS)
function shotProtect(t) { const z = { X: 960, Y: 2080, K: 2.4 }, g = .85 + .15 * Math.sin(t * 3);
  return plainBackdrop({ c0: "#F7F4EC", c1: "#DCD6C6" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { skel: g, resp: .55, circ: .55 }, base: .2 }))
    + chip(t, MK("protects") - .2, 960, 960, "THE SKELETAL SYSTEM PROTECTS THE ORGANS", 46) + chip(t, LA("z111") + 2.0, 1560, 250, "the heart and the lungs", 38, "#fff"); }
// 25: MUSCULAR SYSTEM (the muscles lit; the arm bends: the muscles work with the bones)
function shotMusc(t) { const z = { X: 760, Y: 1050, K: 1.0 }, b = clamp((t - MK("mmove") + .2) / .7) * (.6 + .4 * Math.sin((t - MK("mmove")) * 2.4) ** 2), u = clamp((t - MK("musc") + .3) / 1.0);
  const A = bdArm(1, { bendL: b }), mid = [lerp(A.S[0], A.E[0], .55) + 30, lerp(A.S[1], A.E[1], .55)];
  return plainBackdrop({ c0: "#FFF2EE", c1: "#F2D2C8" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { musc: 1, skel: .2 }, base: .15, bendL: b, blink: blinkE5(t) }) + redTrace(circD(mid[0], mid[1], 90), u, 10, z.K))
    + LAB(partTag(t, MK("musc") - .1, 1500, 420, "MUSCULAR SYSTEM", "works with the skeletal system", "#C4170F", ...zpt([mid[0] + 90, mid[1]], z), { size: 54, lsize: 34 })) + kwChip(t, MK("musc") + .4, 1500, 250)
    + chip(t, MK("mmove") - .2, 1500, 640, "to move the body", 46, "#fff"); }
// 27: the body sits up, blinks, turns its head (BLINK!)
function shotBlink(t) { const z = { X: 960, Y: 1760, K: 1.75 }, up = clamp((t - MK("holdup") + .1) / .4), bl = MK("blink"), bk = t >= bl && t < bl + .5 ? Math.sin((t - bl) / .25 * Math.PI) ** 2 : 0, tu = MK("turn"), lk = t >= tu ? Math.sin(clamp((t - tu) / 1.2) * Math.PI) : 0;
  return plainBackdrop({ c0: "#FFF6EE", c1: "#EEDBC8" }) + TF(z.X, z.Y - 18 * up, z.K, bodyE5(t, { lit: { musc: .8 }, base: .2, blink: Math.abs(bk) > .3 ? 1 : 0, look: lk, headX: 10 * lk }))
    + chip(t, MK("holdup") - .1, 330, 330, "hold you up", 46, "#fff") + chip(t, bl - .1, 330, 460, "blink", 46, "#fff") + chip(t, tu - .1, 330, 590, "turn your head", 46, "#fff")
    + sfxWord(t, bl, 1430, 260, "BLINK!", { size: 86, d: .8, rot: 6, col: "#9FD8FF" }); }
// 28: DIGESTIVE SYSTEM (the food tube lit; a red trace from the mouth to the end; a crumb travels down)
function shotDig(t) { const u = clamp((t - MK("dig") + .3) / 1.8), z = { X: 700, Y: 1620, K: 1.75 };
  return plainBackdrop({ c0: "#FFF6EA", c1: "#F2DDBF" }) + TF(z.X, z.Y, z.K, bodyE5(t, { lit: { dig: 1 }, base: .15, food: 1 }) + redTrace(FOOD_D, u, 10, z.K))
    + LAB(partTag(t, MK("dig") - .1, 1440, 400, "DIGESTIVE SYSTEM", "breaks down food", "#C4170F", ...zpt([112, -540], z), { size: 54, lsize: 38 })) + kwChip(t, MK("dig") + .4, 1440, 240)
    + chip(t, MK("breaks") + .2, 1440, 640, "into simpler substances", 44, "#fff"); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio round the body model on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the see-through body; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the chest */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["body"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the body",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = camPt(ZC, [BDESK[0], BDESK[1] - BDESK[2] * 640]);
      return zoomThrough(u, lx, ly, deskSrc(t), shotSystems(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["systems"], scene: "zoom", label: "INSERT: the body on a plain backdrop, five systems faintly lit (a system)", render: (t) => shotSystems(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["resp"], scene: "zoom", label: "INSERT: RESPIRATORY SYSTEM (the lungs lit, red trace)", render: (t) => shotResp(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["air"], scene: "zoom", label: "INSERT: OXYGEN IN, CARBON DIOXIDE OUT (WHOOSH!)", render: (t) => shotAir(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: even when I'm asleep?", render: (t) => zoomCU(t, "pip", 1300, 1350, 1200, { flip: true, look: -5, poses: [[0, "sit"], [LB("z105") + .05, "thinking"]] }) + say("z105", 640, 220, t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["circ"], scene: "zoom", label: "INSERT: CIRCULATORY SYSTEM (the heart lit, red trace)", render: (t) => shotCirc(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["flow"], scene: "zoom", label: "INSERT: blood flows out to the hands and feet and back (THUMP-THUMP!)", render: (t) => shotFlow(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: not the lungs? (thinking)", render: (t) => zoomCU(t, "basil", 1300, 1320, 1150, { flip: true, look: -2, poses: [[0, "sit"], [LB("z108") + .05, "thinking"]] }) + say("z108", 640, 220, t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["heart-vs-lungs"], scene: "zoom", label: "INSERT: side by side: THE HEART pumps blood vs THE LUNGS help you breathe", render: (t) => shotHeartLungs(t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["skel"], scene: "zoom", label: "INSERT: SKELETAL SYSTEM (the skeleton lit, red trace)", render: (t) => shotSkel(t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "INS", subj: ["protect"], scene: "zoom", label: "INSERT: the bones round the chest glow over the heart and lungs", render: (t) => shotProtect(t) + HUD(t) },
  { t0: gapCut("z111", "z112"), kind: "INS", subj: ["musc"], scene: "zoom", label: "INSERT: MUSCULAR SYSTEM (the muscles lit; the arm bends)", render: (t) => shotMusc(t) + HUD(t) },
  { t0: gapCut("z112", "z113"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY, when I'm sitting still?", render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "sit"], [LB("z113") + .05, "thinking"]] }) + say("z113", 1300, 200, t) + HUD(t) },
  { t0: gapCut("z113", "z114"), kind: "INS", subj: ["blink"], scene: "zoom", label: "INSERT: the body sits up, blinks, turns its head (BLINK!)", render: (t) => shotBlink(t) + HUD(t) },
  { t0: gapCut("z114", "z115"), kind: "INS", subj: ["dig"], scene: "zoom", label: "INSERT: DIGESTIVE SYSTEM (the food tube lit, red trace)", render: (t) => shotDig(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
const rideInDrop = (t, o = {}) => `<g filter="url(#stB6)">${flowSet(t, { speed: 120 })}</g>` + dropE5(t, 860, 600, 420, ["momo", "basil", "pip"], 1, { poses: o.poses || { pip: [[0, "surprised"]], momo: [[0, "surprised"]] }, cargo: o.cargo });
// 38: the view rises: the whole body, the drop's path glowing (heart -> lungs -> the digestive system -> a leg muscle -> back to the heart)
const PATH_PTS = [[46, -630], [-10, -700], [-80, -690], [-100, -610], [-60, -540], [10, -500], [30, -450], [-50, -420], [-82, -320], [-84, -200], [-76, -110], [-56, -200], [-52, -330], [-30, -440], [10, -560], [46, -630]];
function shotPath(t) { const z = { X: 960, Y: 1060, K: 1.0 }, t0 = LA("r110") - .2, u = clamp((t - t0) / 3.6); let d;
  let s = plainBackdrop({ c0: "#3A1A2E", c1: "#1A0B16" }) + bigBody(t, { lit: { circ: .35, resp: .55, dig: .55, musc: .35 }, base: .2, blink: blinkE5(t) }, z);
  const da = u >= 1 ? "" : ` pathLength="1" stroke-dasharray="${n2(u)} 2"`; d = smoothD(PATH_PTS.map((p) => zpt(p, z)));
  s += `<path d="${d}"${da} stroke="#FFE36E" stroke-width="34" fill="none" opacity=".55" filter="url(#bdGlow)" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}"${da} stroke="#FFF3B0" stroke-width="12" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (u > 0) { const k = (u * 4) % 1, i = Math.min(PATH_PTS.length - 2, Math.floor(k * (PATH_PTS.length - 1))), f = k * (PATH_PTS.length - 1) - i, p = zpt([lerp(PATH_PTS[i][0], PATH_PTS[i + 1][0], f), lerp(PATH_PTS[i][1], PATH_PTS[i + 1][1], f)], z); s += TF(p[0], p[1] + 20, .55, bloodDrop(1)); }
  return s + chip(t, MK("carries") - .1, 1500, 330, "carries digested food", 44, "#fff") + chip(t, MK("carries") + .9, 1500, 440, "and oxygen", 44, "#fff") + chip(t, MK("allp") - .2, 1500, 550, "to all parts of the body", 44)
    + chip(t, MK("wasteaway") - .2, 1500, 690, "and carries waste away", 44, "#ECEAF2", INK5); }
// v2 (30 Nov 2026; the teacher: "during 2:18, you did not include bringing the waste away from the body"): at the leg muscle, carbon dioxide
// (waste) hops on; the drop carries it away; past the lungs it WHOOSH!es out (the lungs breathe it out: ZOOM IN!'s CARBON DIOXIDE: OUT)
const CO2_AT = [[330, 470], [470, 430], [610, 480], [750, 440]];             // the four puffs waiting by the muscle
const LUNG_AT = [1480, 420];                                                   // the lungs beyond the wall (right)
function wasteBeyond(t) {   // the view beyond the stream's wall: the leg muscle on the left, the lungs on the right
  let m = `<rect x="0" y="0" width="1100" height="620" fill="url(#bdMus)"/>`; for (let i = 0; i < 16; i++) { const y = 20 + i * 38; m += `<path d="M-40 ${y} Q540 ${y + 40 * Math.sin(i)} 1120 ${y}" stroke="${i % 2 ? "#C95443" : "#FFB3A6"}" stroke-width="${i % 2 ? 8 : 5}" fill="none" opacity=".8"/>`; }
  const fade = `<linearGradient id="wbFade" x1="0" x2="1"><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="wbMask"><rect width="1100" height="640" fill="url(#wbFade)"/></mask>`;
  return `<defs>${fade}</defs><g mask="url(#wbMask)">${m}</g>` + TF(LUNG_AT[0], LUNG_AT[1], .78, `<g transform="scale(2.6) translate(0 650)">${bdLungs(t, {})}</g>`); }
function shotWaste(t) { const ta = MK("takeaway") - .35, x = lerp(560, 1360, eio(clamp((t - ta) / 1.5))), y = 820, on = MK("co2on") - .2, out = MK("blungs") - .15;
  let s = flowSet(t, { view: "waste" }).replace(/^(<rect[^>]*\/>)/, "$1" + wasteBeyond(t));
  let n = 0; for (let i = 0; i < 4; i++) { const [px, py] = CO2_AT[i], u = clamp((t - on - .15 * i) / .7), v = clamp((t - out - .12 * i) / .9);
    if (u <= 0) s += co2Bubble(px, py + 8 * Math.sin(t * 3 + i), 1.5);
    else if (u < 1) s += co2Bubble(lerp(px, x, eio(u)), lerp(py, y + 80, eio(u)) - 140 * Math.sin(u * Math.PI), 1.5);
    else if (v <= 0) n++;
    else if (v < 1) s += co2Bubble(lerp(x - 70 + 46 * i, LUNG_AT[0] - 90 + 60 * i, eio(v)), lerp(y + 80, LUNG_AT[1] + 40 - 30 * (i % 2), eio(v)) - 200 * Math.sin(v * Math.PI * .5), 1.5, 1 - .5 * v);
    else { const w = clamp((t - out - .12 * i - .9) / 1.2); if (w < 1) s += co2Bubble(LUNG_AT[0] - 90 + 60 * i + 120 * w, LUNG_AT[1] + 40 - 30 * (i % 2) - 300 * w, 1.5 + .6 * w, .5 * (1 - w)); } }
  return s + dropE5(t, x, y, 170, ["momo", "basil", "pip"], 1, { cargo: { co2: n } })
    + signE5(t, LA("r108c") + .2, 440, 160, "LEG MUSCLE", "carbon dioxide hops on") + signE5(t, MK("blungs") - .5, 1480, 160, "LUNGS", "carbon dioxide out")
    + chip(t, on - .1, 560, 590, "CARBON DIOXIDE", 40, "#ECEAF2", INK5) + chip(t, MK("waste") + .15, 560, 330, "WASTE", 44, "#fff", INK5)
    + chip(t, out + .2, 1480, 590, "CARBON DIOXIDE: OUT", 40, "#ECEAF2", INK5) + sfxWord(t, out + .3, 1010, 400, "WHOOSH!", { size: 84, d: .85, rot: -6, col: "#9FD8FF" }); }
const SH_RIDE = () => [
  /* 29 WIDE (the ride opens on its wide): the body model on the desk, a glowing drop by its heart */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the see-through body, a glowing drop by the heart", render: (t) => deskSrc(t, { drop: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! into the drop */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["drop"], scene: "ride", label: "MOVE 2/2: SHRINK! into the drop of blood",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = camPt(ZC, [BDESK[0] + BDESK[2] * 46, BDESK[1] - BDESK[2] * 640]);
      return zoomThrough(u, lx, ly, deskSrc(t, { drop: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), rideInDrop(MK("shrinkmove") + .9)) + sfxWord(t, MK("shrinkmove") + .02, 1420, 300, "BLOOP!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: inside the drop (Pip: bumpy?)", render: (t) => rideInDrop(t) + say("r102", 1080, 200, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["drop-heart"], scene: "ride", label: "WIDE: the heart squeezes, the drop shoots out (THUMP!)",
    render: (t) => { const ta = MK("away") - .3, u = clamp((t - ta) / 1.0), x = lerp(900, 2200, ei(u)), y = lerp(620, 640, u); return heartRoom(t) + dropE5(t, x + 6 * Math.sin(t * 9) * (1 - u), y, 170) + sfxWord(t, MK("squeeze") - .05, 560, 220, "THUMP!", { size: 96, d: .8, rot: -6, col: "#FF6B6B" }) + signE5(t, LA("r103") + .4, 1420, 200, "HEART", "it pumps blood") + HUD(t); } },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the front of the drop (WHEEE!)",
    render: (t) => flowSet(t, { speed: 900 }) + `<g opacity=".55">${[0, 1, 2, 3, 4].map((i) => `<path d="M${n2(((i * 430 - t * 900) % 2200 + 2200) % 2200 - 200)} ${300 + i * 110} h160" stroke="#fff" stroke-width="10" stroke-linecap="round"/>`).join("")}</g>`
      + dropE5(t, 900, 640, 560, ["momo", "basil"], 1, { poses: { momo: [[0, "surprised"]], basil: [[0, "sit"], [LB("r104") + .05, "cheer"], [LB("r104") + 1.4, "sit"]] } }) + sfxWord(t, LA("r104") - .1, 470, 270, "WHEEE!", { size: 96, d: .8, rot: -8 }) + say("r104", 1480, 230, t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["drop-lungs"], scene: "ride", label: "WIDE: past the lungs: OXYGEN hops on (station sign LUNGS)",
    render: (t) => { const x = lerp(250, 1100, eio(clamp((t - LA("r105") + .5) / 2.6))), y = 820, on = MK("oxon") - .1;
      let s = flowSet(t, { view: "lungs" }); for (let i = 0; i < 4; i++) { const u = clamp((t - on - .15 * i) / .7); if (u <= 0) s += oxBubble(1300 + 90 * i, 540 - 40 * (i % 2) + 8 * Math.sin(t * 3 + i), 1.6); else if (u < 1) s += oxBubble(lerp(1300 + 90 * i, x, eio(u)), lerp(540, y + 80, eio(u)) - 160 * Math.sin(u * Math.PI), 1.6); }
      const n = [0, 1, 2, 3].filter((i) => t >= on + .15 * i + .7).length;
      return s + dropE5(t, x, y, 170, ["momo", "basil", "pip"], 1, { cargo: { ox: n } }) + signE5(t, LA("r105") + .3, 470, 170, "LUNGS", "oxygen hops on") + chip(t, on - .3, 1420, 380, "OXYGEN", 44, "#D9F1FF", "#1D5E93") + HUD(t); } },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["drop-gut"], scene: "ride", label: "WIDE: past the digestive system: DIGESTED FOOD hops on",
    render: (t) => { const x = lerp(1650, 820, eio(clamp((t - LA("r106") + .5) / 2.6))), y = 820, on = MK("foodon") - .1;
      let s = flowSet(t, { view: "gut", speed: -260 }); for (let i = 0; i < 3; i++) { const u = clamp((t - on - .15 * i) / .7); if (u <= 0) s += foodCrumb(500 + 110 * i, 600 + 8 * Math.sin(t * 3 + i), 1.6); else if (u < 1) s += foodCrumb(lerp(500 + 110 * i, x, eio(u)), lerp(600, y + 80, eio(u)) - 160 * Math.sin(u * Math.PI), 1.6); }
      const n = [0, 1, 2].filter((i) => t >= on + .15 * i + .7).length;
      return s + dropE5(t, x, y, 170, ["momo", "basil", "pip"], -1, { cargo: { ox: 4, food: n } }) + signE5(t, LA("r106") + .3, 1400, 170, "DIGESTIVE SYSTEM", "digested food hops on") + chip(t, on - .3, 560, 470, "DIGESTED FOOD", 44, "#FFF1C4", "#7A4A10") + HUD(t); } },
  { t0: gapCut("r106", "r107"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo in the drop with the cargo: where are we taking it?",
    render: (t) => `<g filter="url(#stB6)">${flowSet(t, { view: "gut", speed: -200 })}</g><rect width="1920" height="1080" fill="#3A0610" opacity=".25"/>` + dropE5(t, 760, 700, 360, ["momo"], 1, { look: -6, poses: { momo: [[0, "sit"], [LB("r107") + .05, "thinking"]] }, cargo: { ox: 4, food: 3 } }) + say("r107", 1400, 520, t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["drop-muscle"], scene: "ride", label: "WIDE: a leg muscle: the oxygen and food hop off (DING!)",
    render: (t) => { const x = lerp(260, 900, eio(clamp((t - LA("r108") + .5) / 1.6))), y = 820, off = MK("ding") + .1;
      let s = flowSet(t, { view: "muscle" }); const gone = (i) => clamp((t - off - .12 * i) / .7);
      let ox = 0, fd = 0; for (let i = 0; i < 4; i++) { const u = gone(i); if (u <= 0) ox++; else if (u < 1) s += oxBubble(lerp(x, 1200 + 120 * i, eio(u)), lerp(y + 80, 300 + 50 * (i % 2), eio(u)) - 120 * Math.sin(u * Math.PI), 1.6); }
      for (let i = 0; i < 3; i++) { const u = gone(i + 4); if (u <= 0) fd++; else if (u < 1) s += foodCrumb(lerp(x, 1250 + 140 * i, eio(u)), lerp(y + 80, 420, eio(u)) - 120 * Math.sin(u * Math.PI), 1.6); }
      return s + dropE5(t, x, y, 170, ["momo", "basil", "pip"], 1, { cargo: { ox, food: fd } }) + signE5(t, LA("r108") + .2, 1420, 160, "LEG MUSCLE", "food and oxygen hop off") + sfxWord(t, off, 660, 400, "DING!", { size: 92, d: .8, rot: 6 })
        + chip(t, MK("needs") - .2, 1300, 610, "every part needs food and oxygen", 40, "#fff") + HUD(t); } },
  /* v2: Momo asks what they carry back (close, at the muscle); carbon dioxide hops on, is carried away and WHOOSH!es out at the lungs */
  { t0: gapCut("r108", "r108b"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo in the drop at the muscle: what do we carry back? (v2)",
    render: (t) => `<g filter="url(#stB6)">${flowSet(t, { view: "muscle", speed: 120 })}</g><rect width="1920" height="1080" fill="#3A0610" opacity=".25"/>` + [0, 1, 2].map((i) => co2Bubble(1500 + 130 * i, 300 + 60 * (i % 2) + 10 * Math.sin(t * 2.6 + i), 1.6, .9)).join("")
      + dropE5(t, 1160, 700, 360, ["momo"], -1, { look: -6, poses: { momo: [[0, "sit"], [LB("r108b") + .05, "thinking"]] } }) + say("r108b", 520, 420, t) + HUD(t) },
  { t0: gapCut("r108b", "r108c"), kind: "WIDE", subj: ["drop-waste"], scene: "ride", label: "WIDE: carbon dioxide hops on at the muscle; past the lungs it goes out (WHOOSH!) (v2)", render: (t) => shotWaste(t) + HUD(t) },
  { t0: gapCut("r108c", "r109"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: inside the drop (Pip points the way home)",
    render: (t) => rideInDrop(t, { poses: { pip: [[0, "sit"], [LB("r109") + .05, "pointing"]] } }) + say("r109", 1520, 200, t) + HUD(t) },
  { t0: gapCut("r109", "r110"), kind: "WIDE", subj: ["path"], scene: "ride", label: "WIDE: the view rises: the whole body, the drop's path glowing", render: (t) => shotPath(t) + HUD(t) },
  { t0: gapCut("r110", "r111"), kind: "INS", subj: ["loop"], scene: "ride", label: "INSERT: the five systems linked by one glowing loop",
    render: (t) => plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + loopE5(t, gapCut("r110", "r111") + .1) + chip(t, MK("together") - .3, 960, 610, "WORK TOGETHER", 46) + HUD(t) },
  /* POP! back to full size at the desk (on Heart's "POP!") */
  { t0: gapCut("r111", "r112", .75), kind: "MED", subj: ["basil", "momo", "pip"], scene: "ride", label: "MEDIUM: POP! back to full size at the desk",
    render: (t) => { const p = LA("r112"); return stageBG("vd3", [980, 760], 1.6, [960, 560], { blur: 2 }) + stageCast("momo", 420, 1240, 700, t, { in: p, poses: [[0, "surprised"]] }) + stageCast("basil", 960, 1240, 640, t, { in: p + .1, poses: [[0, "surprised"]] }) + stageCast("pip", 1500, 1240, 680, t, { in: p + .2, flip: true, poses: [[0, "surprised"]] }) + sfxWord(t, p + .02, 960, 250, "POP!", { size: 110, d: .85 }) + HUD(t); } },
];
