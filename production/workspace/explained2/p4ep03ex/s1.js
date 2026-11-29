// s1.js: P4 EP3 "Parts of a Leaf" (the first new-style TheOneApp, Explained episode), THE HOOK TEST CLIP (0:00-0:23.5): the 5-s hook (the
// backlit leaf, WHOSE LEAF?, Heart's question in the first second), the one GLITCH tape gag, Heart's welcome. STAGED SHOTS (../kit/stage.js):
// every shot composed for itself; cuts only in the gaps between lines; no camera move in this clip (the episode's two: ZOOM IN! and the
// shrink into the drop, both in THE LAB part).
P.lim = "#6FB3DE"; BNAME.lim = "Uncle Lim";
window.PIP_HELMET = false; window.BASIL_HELMET = false;   /* no bike helmets (SERIES_FORMAT 6z): Pip goggles only, Basil his deerstalker (EP3's look) */
const slamV2 = (txt, y, size, col, k) => k <= 0 ? "" : TF(960, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const DK = { x: 980, y: 800, k: 1.13 }, LEAFDESK = [905, 790];
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
const deskLeaf = (k = .44) => TF(LEAFDESK[0], LEAFDESK[1], k, `<g transform="rotate(-6) scale(1 .42) translate(-120 0)">${hibLeaf({ id: "dl" })}</g>`);
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
const TRUNK = [118, 390];                                    // the mango tree's trunk in the void deck's open side (world, vd3)
window.CAP = () => .25;                                     // Basil's deerstalker, worn from the first frame (tipped back)
const glitchAt = (t, x, y, k, o = {}) => TF(x, y, o.right ? k : -k, `<!--FACES:right glitch-->` + glitchTape(t, { mirror: !o.right, ...o }), 0, k);
const LOGO = (t) => logo(t);
// his screen fills in as he reads: GREEN · BIG · MANGO TREE (each as he says it)
const scrRead1 = (t) => { const w = W1("g001"); let s = scrLRS();
  if (t >= w[0].a) s += `<rect x=".12" y=".33" width=".2" height=".14" rx=".03" fill="#4FA23A" stroke="#0E3A3A" stroke-width=".012"/>`;
  if (t >= w[1].a) s += `<rect x=".68" y=".36" width=".22" height=".08" rx=".01" fill="#F2C94C" stroke="#0E3A3A" stroke-width=".01"/>`;
  if (t >= w[2].a) s += scrOwner("MANGO TREE"); return s; };
// the mystery leaf taped onto the mango trunk (world coordinates; on = 0..1 the slap; off = 0..1 the peel)
const tapedOn = (t, on, off) => { if (on <= 0 || off >= 1) return ""; const k = lerp(1.25, 1, eo(on)), dy = 60 * eo(off);
  return OP(1 - off, TF(TRUNK[0] + 10, TRUNK[1] + dy, .62 * k, `<g transform="rotate(-62) translate(-40 0)">${hibLeaf({ id: "tk" })}</g>` + (off < .3 ? tapeX(-4, -20, 1.3, 20) + tapeX(70, -120, 1.1, -14) : ""))); };
const worldW = (t, c, who) => { const at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  if (who.includes("basil")) { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(), c[0], c[1], c[2]);
  if (who.includes("momo")) { const [x, y] = at(MOM); s += stageCast("momo", x, y, MOM[2] * c[0], t, { poses: [[0, "sit"]], look: 6 }); }
  if (who.includes("pip")) { const [x, y] = at(PIP); s += stageCast("pip", x, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"]], look: -6 }); }
  return s; };
// the hook's labels on the three plants, popping as Heart asks "Which plant"
const plantTag = (t, t0, x, y, txt) => `<g data-lab="1">${TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, 40, "#fff", P.ink, { w: 700 }))}</g>`;

const SH = () => [
  /* 1 INSERT, THE HOOK (0:00): the mystery leaf huge and lit from behind, every vein glowing, on a deep teal field; WHOSE LEAF? slams in.
     Heart's question starts in the first second */
  { t0: 0, kind: "INS", subj: ["hook-leaf"], scene: "hook", label: "INSERT: the hook: the backlit leaf, WHOSE LEAF?",
    render: (t) => `<defs><radialGradient id="hkG" cx=".5" cy=".55" r=".7"><stop offset="0" stop-color="#2E8A7A"/><stop offset=".55" stop-color="#16413F"/><stop offset="1" stop-color="#0B1E22"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#hkG)"/>`
      + `<ellipse cx="960" cy="640" rx="${n2(640 + 30 * Math.sin(t * 2))}" ry="330" fill="#FFF6B0" opacity=".16" filter="url(#b60)"/>`
      + TF(960, 660, 3.1 * (1 + .012 * t), `<g transform="rotate(-18) translate(-140 0)">${hibLeaf({ id: "hk", glow: 1 })}</g>`)
      + slamV2("WHOSE LEAF?", 170, 140, P.sun, clamp((t - .05) / .2)) + say("h001", 1500, 900, t) + LOGO(t) },
  /* 2 WIDE: the void deck: the leaf on the Help Desk, the trio, and the three plants it might have come from (labels pop on "Which plant") */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck, the leaf on the desk, three plants",
    render: (t) => { const a = WA2("h002"); return worldW(t, [1, 960, 540], ["basil", "momo", "pip"]) + plantTag(t, a + .1, 250, 640, "pandan") + plantTag(t, a + .35, 330, 300, "mango tree") + plantTag(t, a + .6, 1700, 560, "hibiscus")
      + say("h002", 960, 300, t) + LOGO(t); } },
  /* 3 TWO-SHOT, cut on the action: GLITCH rolls in from the left with his tape roll (SKRRRITCH!); Momo turns (60+ px apart) */
  { t0: MK("skr") - .05, kind: "TWO", subj: ["glitch", "momo"], scene: "hook", label: "TWO-SHOT: GLITCH rolls in (SKRRRITCH!), Momo turns",
    render: (t) => { const u = clamp((t - MK("skr")) / .95), gx = lerp(-420, 560, eo(u));
      return stageBG("vd3", [420, 760], 1.7, [960, 540], { blur: 2 }) + stageCast("momo", 1430, 1240, 720, t, { flip: true, poses: [[0, "surprised"]], look: -4 })
        + glitchAt(t, gx, 1200, .74, { right: true, face: "smug", roll: (gx + 420) / .74, scr: scrLRS() }) + sfxWord(t, MK("skr") + .05, 760, 330, "SKRRRITCH!", { size: 76, d: .95, rot: -6 }) + LOGO(t); } },
  /* 4 CLOSE-UP: GLITCH reads the leaf by colour and size only; his screen fills in as he speaks */
  { t0: LA("g001") - .2, kind: "CU", subj: ["glitch"], scene: "hook", label: "CLOSE-UP: GLITCH: Green. Big. Mango tree.",
    render: (t) => stageBG("vd3", [300, 680], 2.2, [960, 540], { blur: 4 }) + glitchAt(t, 620, 1250, 1.3, { right: true, face: "smug", scr: scrRead1(t) }) + say("g001", 1400, 330, t) + LOGO(t) },
  /* 5 INSERT: the leaf slapped onto the mango tree's trunk with sticky tape: SKRITCH! */
  { t0: gapCut("g001", "g002", .15), kind: "INS", subj: ["trunk"], scene: "hook", label: "INSERT: the leaf taped onto the mango tree (SKRITCH!)",
    render: (t) => stageBG("vd3", [150, 330], 2.4, [900, 600], { world: () => tapedOn(t, clamp((t - MK("tape") - .15) / .18), 0) })
      + sfxWord(t, MK("tape") + .3, 1400, 330, "SKRITCH!", { size: 92, d: .85, rot: 7 }) + LOGO(t) },
  /* 6 CLOSE-UP: Pip, careful and polite */
  { t0: gapCut("g001", "g002", .9), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: you can't just tape it on!",
    render: (t) => stageBG("vd3", [1500, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("pip", 900, 1340, 1220, t, { flip: true, poses: [[0, "sit"]], look: -2 }) + say("g002", 1450, 300, t) + LOGO(t) },
  /* 7 CLOSE-UP: Basil, deadpan, in his deerstalker (the hat wholly in the frame) */
  { t0: gapCut("g002", "g003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: not even a mango leaf (deadpan)",
    render: (t) => stageBG("vd3", [1170, 720], 2.0, [960, 540], { blur: 4 }) + stageCast("basil", 1000, 1530, 1150, t, { flip: true, poses: [[0, "sit"]], look: -2 }) + say("g003", 520, 300, t) + LOGO(t) },
  /* 8 MEDIUM: GLITCH at the trunk: "...Removing tape." He peels the leaf off (SKRITCH!) and rolls away, facing the way he goes */
  { t0: gapCut("g003", "g004"), kind: "MED", subj: ["glitch"], scene: "hook", label: "MEDIUM: GLITCH peels the tape off and rolls away",
    render: (t) => { const pe = clamp((t - MK("peel") - .1) / .45), go = clamp((t - MK("peel") - .55) / .7), gx = lerp(820, 1500, ei(go));
      return stageBG("vd3", [200, 520], 1.6, [760, 560], { world: () => tapedOn(t, 1, pe) }) + glitchAt(t, gx, 1230, .82, { right: true, face: t < LB("g004") + .1 ? "grumpy" : "plain", roll: (gx - 820) / .82, scr: scrLRS() })
        + sfxWord(t, MK("peel") + .1, 520, 250, "SKRITCH!", { size: 84, d: .8, rot: -6 }) + say("g004", 1300, 300, t) + LOGO(t); } },
  /* 9 WIDE (the welcome opens on its wide): the trio at the Help Desk, the leaf back on the desk */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + welcomeCast(t) + LOGO(t) },
];
const WA2 = (id) => W1(id)[0].a;
function welcomeCast(t) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = "";
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "waving"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(.5), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "waving"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "waving"]], look: -4 }); }
  return s; }
stageShots(SH());
SC.hook = (t) => stageRender(t);
SC.welcome = (t) => stageRender(t);
