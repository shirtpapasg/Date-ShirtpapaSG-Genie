// s1.js: TheOneApp, ADVENTURE S1 EP4 "The Prickly Patient" (the pilot), THE ~30 s TEST CLIP (1 Dec 2026): the hook, the cold open and the
// title slam (0:00-0:43) of the pilot script (vault Plans/videos/Adventure/s1_ep04_prickly_patient_script.md), STAGED SHOTS (../kit/stage.js):
// every shot composed for itself; cuts only in the gaps between voiced lines; no camera moves (the pilot's 2 moves come later); nothing
// frozen (buddies breathe and blink, Spike blinks and talks, GLITCH's antenna pulses); comic sound-words in the air; high-contrast words.
// THE LOOK: plain buddies (noitems.js: the teacher's plain paintings, no coats, no items); GLITCH = the teacher's painted base with the tape
// roll (ep3art.js glitchTape, code screen faces); SPIKE = A CODE STAND-IN (ep4story.js spikeV4, the corner tag "Spike: stand-in until the
// paintings arrive") until the teacher's 6 paintings arrive (Plans/videos/Adventure/spike_painting_brief.md). The set and the props are the
// 28 Nov sample's (../p4ep04/s1.js, the void deck of EP3 with the Help Desk and the PLANT CLINIC banner), re-staged and without costumes.
// The title slam: THE PRICKLY PATIENT! on a clinic clipboard chart, with the TheOneApp, Adventure card (../kit/adventure_card.js).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone
window.SERIES_NAME = "Adventure";                          // the corner logo reads "TheOneApp, Adventure" (lib.js logo)
P.spike = "#2C7FD4"; BNAME.spike = "Spike";
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LOGO = (t) => logo(t);
const TAG = () => standInTag();

/* ---------------------------------------------------------------- the set (world coordinates; camera [1, 960, 540] = the plain frame) ---------------------------------------------------------------- */
// The void deck of EP3 (ep3art.js BG.vd3: one 214 on the middle pillar), the Science Help Desk turned round (the bell at its LEFT end, by
// Spike: he bumps it), the PLANT CLINIC banner taped above it; Spike on the desk by the bell; Basil BEHIND the desk, Momo at its left end,
// Pip at its right end, GLITCH at the right (>= 60 px clear of Pip, his tape roll included); the pigeon on the notice board.
const DK = { x: 860, y: 800, k: 1.13 }, SPK = [720, 802, .62], BANNER = [860, 420, 1];
const BAS = [1010, 962, 380], MOM = [330, 1010, 380], PIP = [1340, 1012, 370], GX = 1730, GK = .43, GY = 1042, PIG = [1470, 498, .75];
// o.sign false: the close and two-shots leave the desk's front sign out (it would be cut by the frame's edge); the wide and medium show it
const desk = (t, o = {}) => TF(DK.x, DK.y, DK.k, `<g transform="scale(-1 1)">${deskV3(t, { noSign: 1, ding: pulse(t, MK("ding") - .05, .02, .12) })}</g>` + (o.sign === false ? "" : `<g transform="translate(0 112) scale(.92)">${helpSign({ cross: 1, proper: 1 })}</g>`));
// Spike's mood: fed up through his complaint, surprised from the turn, dry at the cucumber, indignant + a hop at c110
const spikeMood = (t) => t < MK("turn") ? "fed" : t < LA("c109") - .1 ? "surprised" : t < LA("c110") - .1 ? "dry" : "indignant";
const spikeO = (t) => ({ mood: spikeMood(t), lean: 9, hop: clamp((t - MK("hop") + .15) / .55), flap: .5 + .5 * Math.sin(t * 9), look: t >= MK("turn") && t < LA("c109") - .1 ? 1 : 0 });
const spikeAt = (t, o = {}) => TF(SPK[0], SPK[1], SPK[2], `<!--FACES:front spike-->` + spikeV4(t, { ...spikeO(t), ...o }));
const gFaceAt = (t) => t < LA("c106") - .05 ? "smug" : t < LB("c106") + .1 ? "narrow" : t < LA("c108b") - .1 ? "smug" : t < LB("c108c") ? "happy" : "smug";   // "...Not me." eyes sideways; proud at "No leaves, no food."
const gScrAt = (t) => t < LA("c108a") ? scrLRS() : "";   // LEAF RETURN SERVICE on his screen's header row (never over his eyes)
// GLITCH's small life (never frozen): a soft hover bob on his wheels' springs and a tiny sway (local units of his painting, at the ground)
const gLife = (t, inner) => `<g transform="translate(0 ${n2(-7 * (.5 + .5 * Math.sin(t * 2.6)))}) rotate(${n2(1.1 * Math.sin(t * 1.7 + .6))})">${inner}</g>`;
const glitchW = (t, o = {}) => TF(GX, GY, -GK, `<!--FACES:right glitch-->` + gLife(t, glitchTape(t, { mirror: true, face: o.face || gFaceAt(t), scr: o.scr === undefined ? gScrAt(t) : o.scr, strip: o.strip || 0 })), 0, GK);
const pigeonW = (t) => TF(PIG[0], PIG[1], t >= MK("koo") - .05 ? PIG[2] : -PIG[2], `<!--FACES:right pigeon-->` + pigeonV2(t, { ph: 3 }), 0, PIG[2]);
// the trio's poses (plain paintings only; "laugh/cheer" = Pip's cheer with a giggle shake: he has no laughing painting)
const turned = (t) => t >= MK("turn") && t < LA("c109") - .1;   // all three look at GLITCH (at the right) from the turn to the cucumber line
const momoPoses = () => [[0, "sit"], [MK("turn") + .1, "surprised"], [LA("c107") - .3, "pointing"], [LB("c107") + .3, "sit"], [LA("c108a") + 1.5, "thinking"], [LA("c109"), "sit"]];
const pipPoses = () => [[0, "sit"], [LA("c103"), "thinking"], [LA("c104a"), "sit"], [MK("turn") + .1, "surprised"], [LA("c107"), "thinking"], [LA("c109"), "sit"], [MK("rim") - .05, "laugh/cheer"], [MK("rim") + 1.15, "sit"]];
const basilPoses = () => [[0, "sit"], [LB("c102") + .1, "arms_crossed"], [LA("c104a"), "sit"], [MK("turn") + .1, "surprised"], [LA("c107"), "sit"], [LB("c109") + .05, "arms_crossed"], [LA("c110") + .2, "sit"]];
// the camera of a shot (STILL for the whole shot): world point wp at screen point sp, zoom z (kept inside the baked set)
const view = (wp, z, sp = [960, 540]) => stageCam(wp, z, sp);
const bud = (c, who, x, y, h, t, o = {}) => { const [X, Y] = camPt(c, [x, y]); return stageCast(who, X, Y, h * c[0], t, o); };
// the background layer of a shot through camera c: the void deck, the banner, the pigeon (o.blur: depth of field for the close shots)
const backL = (t, c, blur) => `<g data-layer="bg"${blur ? ` filter="url(#stB${blur})"` : ""}>${CAM(bg("vd3") + TF(BANNER[0], BANNER[1], BANNER[2], clinicBanner()) + pigeonW(t), c[0], c[1], c[2])}</g>`;
// the world through camera c: only the listed characters (no slivers of a neighbour at the frame's edge)
function world(t, c, only, o = {}) { const on = (w) => !only || only.includes(w);
  let s = backL(t, o.bc || c, o.blur);   // o.bc: the background's own still camera (a little lower on the set: depth of field, no half-cut banner words behind a close shot)
  if (on("basil")) s += bud(c, "basil", ...BAS, t, { in: -1, flip: !turned(t), poses: basilPoses(), look: 4 });
  s += CAM(desk(t, o) + (on("spike") ? spikeAt(t) : ""), c[0], c[1], c[2]);
  if (on("momo")) s += bud(c, "momo", ...MOM, t, { in: -1, poses: momoPoses(), look: 6 });
  if (on("pip")) s += bud(c, "pip", ...PIP, t, { in: -1, flip: !turned(t), poses: pipPoses(), look: -6 });
  if (on("glitch")) s += CAM(glitchW(t), c[0], c[1], c[2]);
  return s; }
// a buddy's close-up: the void deck behind, blurred (depth of field), the painting drawn at close-up scale (whole head and ears in frame)
const cuBack = (t, wp, z = 2.0, sp = [960, 560], blur = 6) => backL(t, view(wp, z, sp), blur) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".08"/>`;

/* ---------------------------------------------------------------- the hook words (frame 0) ---------------------------------------------------------------- */
const hookBig = (t) => slamV2("WHO TAPED", 116, 104, "#fff", clamp((t + .25) / .3), 1390) + slamV2("THESE ON?", 250, 118, P.sun, clamp((t + .15) / .3), 1390);
const hookSmall = () => T(1380, 78, "WHO TAPED THESE ON?", 50, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });

/* ---------------------------------------------------------------- the shot list ---------------------------------------------------------------- */
const C_HOOK = () => view([700, 690], 2.7, [600, 660]);            // Spike big at the left of the frame, the bell beside him, the words at the right
const C_WIDE = () => [1, 960, 540];                                   // the Plant Clinic: the banner, the desk, the trio, Spike, GLITCH, the pigeon
const C_MOMSPK = () => view([560, 770], 2.05, [880, 600]);          // Momo + Spike (the left end of the desk)
const C_LEAVES = () => view([735, 660], 3.6, [960, 500]);           // the taped plastic leaves, close
const C_TURN = () => view([1200, 700], 1.25, [960, 560]);           // the desk's right half + GLITCH + the pigeon: everyone turns
const C_GLITCH = () => view([1720, 850], 2.15, [980, 540]);         // GLITCH alone (the antenna to the wheels in frame)
const C_GLITCH2 = () => view([1720, 830], 1.9, [1240, 540]);        // GLITCH, proud: a different size and place
const C_BASSPK = () => view([870, 740], 2.2, [960, 560]);           // Basil + Spike (two-shot)
const C_SPIKE2 = () => view([720, 690], 2.8, [1180, 660]);          // Spike at the right of the frame (indignant hop)
const SH_COLD = () => [
  /* 1 INSERT, THE HOOK (0:00): Spike on the desk, leaning, three plastic leaves taped on, a tape end flapping; DING! (the bell) and WHO TAPED
       THESE ON? in the first frame; his voice in the first second */
  { t0: 0, kind: "INS", subj: ["spike"], scene: "cold", label: "INSERT (the hook, 0:00): Spike on the Help Desk, three plastic leaves taped on; WHO TAPED THESE ON?, DING!",
    render: (t) => { const c = C_HOOK(); return world(t, c, ["spike"], { blur: 8, sign: false, bc: view([700, 830], 2.7, [600, 660]) }) + hookBig(t) + sfxWord(t, -.05, ...camPt(c, [575, 712]), "DING!", { size: 92, d: 1.25, rot: 8 })
      + say("c101", 1380, 520, t, { maxW: 600 }) + TAG() + LOGO(t); } },
  /* 2 CLOSE-UP: Basil behind the desk, chest out */
  { t0: gapCut("c101", "c102"), kind: "CU", subj: ["basil"], scene: "cold", label: "CLOSE-UP: Basil: Doctor Basil is in. I'm an expert at plants.",
    render: (t) => cuBack(t, [1050, 820], 2.1, [960, 560], 6) + stageCast("basil", 1220, 1440, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("c102") + .1, "arms_crossed"]] })
      + say("c102", 560, 380, t, { maxW: 640 }) + TAG() + LOGO(t) },
  /* 3 WIDE (establishing): the Plant Clinic; Heart's dry aside; Basil a slow look to the camera */
  { t0: gapCut("c102", "c103"), kind: "WIDE", subj: ["basil", "momo", "pip", "spike", "glitch"], scene: "cold", label: "WIDE: the Plant Clinic (Heart: Basil has been a doctor for five minutes.)",
    render: (t) => world(t, C_WIDE()) + TAG() + LOGO(t) },
  /* 4 TWO-SHOT: Momo + Spike; his complaint; two insets pop beside him as they are named */
  { t0: gapCut("c103", "c104a"), kind: "TWO", subj: ["momo", "spike"], scene: "cold", label: "TWO-SHOT: Momo + Spike: They water me every day. They keep me in the dark bathroom.",
    render: (t) => { const c = C_MOMSPK(); return world(t, c, ["momo", "spike"], { blur: 4, sign: false })
      + inset3(t, MK("inWater") - .1, LB("c104a") + .1, 1640, 300, "watered EVERY DAY", picEveryDay(t, MK("inWater")), P.spike, 420, 300)
      + inset3(t, MK("inDark") - .1, LB("c104a") + .1, 1640, 700, "the dark bathroom", picDarkBath(), INK4, 420, 300)
      + say("c104a", 900, 150, t, { maxW: 620 }) + TAG() + LOGO(t); } },
  /* 5 INSERT: the taped plastic leaves, close (the tape end flapping) */
  { t0: gapCut("c104a", "c104b"), kind: "INS", subj: ["spike"], scene: "cold", label: "INSERT: Spike's taped plastic leaves, close: And someone taped plastic leaves on me!",
    render: (t) => world(t, C_LEAVES(), ["spike"], { blur: 6, sign: false }) + say("c104b", 1460, 300, t, { maxW: 560 }) + TAG() + LOGO(t) },
  /* 6 MEDIUM: everyone turns to GLITCH (the tape roll in his arms, LEAF RETURN SERVICE); the pigeon: KOO! */
  { t0: MK("turn"), kind: "MED", subj: ["basil", "pip", "spike", "glitch"], scene: "cold", label: "MEDIUM: all three turn to GLITCH and his tape roll; the pigeon: KOO!",
    render: (t) => { const c = C_TURN(); return world(t, c, ["basil", "pip", "spike", "glitch"]) + sfxWord(t, MK("koo") + .05, ...camPt(c, [PIG[0] - 150, PIG[1] - 40]), "KOO!", { size: 92, d: .9, rot: -6 }) + TAG() + LOGO(t); } },
  /* 7 CLOSE-UP: GLITCH: "...Not me." (eyes sideways), BEEP-BOOP! */
  { t0: gapCut("c104b", "c106", .82), kind: "CU", subj: ["glitch"], scene: "cold", label: "CLOSE-UP: GLITCH: ...Not me.",
    render: (t) => world(t, C_GLITCH(), ["glitch"], { blur: 6 }) + say("c106", 520, 330, t, { maxW: 480 }) + sfxWord(t, LB("c106") + .05, 520, 640, "BEEP-BOOP!", { size: 64, d: .8, rot: -8 }) + LOGO(t) },
  /* 8 CLOSE-UP: Momo, curious, pointing at the roll */
  { t0: gapCut("c106", "c107"), kind: "CU", subj: ["momo"], scene: "cold", label: "CLOSE-UP: Momo: But WHY are you holding the tape?",
    render: (t) => cuBack(t, [420, 830], 2.0, [960, 560], 6) + stageCast("momo", 700, 1440, 1180, t, { look: 3, poses: [[0, "surprised"], [LA("c107") - .3, "pointing"], [LB("c107") + .35, "thinking"]] })
      + say("c107", 1380, 360, t, { maxW: 600 }) + LOGO(t) },
  /* 9 INSERT (full frame): his chest panel, USING LOG · ENTRY 2: the parts check on Spike (he reads plants by their parts now) */
  { t0: gapCut("c107", "c108a"), kind: "INS", subj: ["panel"], scene: "cold", label: "INSERT: GLITCH's chest panel: USING LOG · ENTRY 2 (LEAF BLADE: NOT FOUND, LEAF STALK: NOT FOUND)",
    render: (t) => `<g filter="url(#b14)">${world(t, view([1500, 760], 1.6), ["pip", "glitch"])}</g><rect width="1920" height="1080" fill="#0E3A3A" opacity=".35"/>`
      + TF(960, 560, 1.72, chestPanel(t, 1, panelEntry2(t, MK("blade"), MK("stalk"), 1e9, 1e9))) + TAG() + LOGO(t) },
  /* 10 MEDIUM: GLITCH, proud: "No leaves, no food." */
  { t0: gapCut("c108a", "c108b"), kind: "MED", subj: ["glitch"], scene: "cold", label: "MEDIUM: GLITCH, proud: No leaves, no food.",
    render: (t) => world(t, C_GLITCH2(), ["glitch"], { blur: 4 }) + say("c108b", 560, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 11 INSERT (full frame, 2 s): the flashback, the lift lobby this morning: he peels a leaf off the plastic plant (SKRITCH!) */
  { t0: gapCut("c108b", "c108c"), kind: "INS", subj: ["flashback"], scene: "cold", label: "INSERT: flashback, the lift lobby this morning: GLITCH peels a leaf off the plastic plant (SKRITCH!)",
    render: (t, sh) => { const t0 = sh.t0; return `<g filter="url(#sepiaF)">${liftLobby(t, t0)}${TF(410, 1000, .62, `<!--FACES:right glitch-->` + gLife(t, glitchTape(t, { face: "happy", strip: clamp((t - t0) / .3) })), 0, .62)}</g>`
      + `<rect x="0" y="0" width="1920" height="70" fill="${P.ink}"/><rect x="0" y="1010" width="1920" height="70" fill="${P.ink}"/>` + [...Array(24)].map((_, k) => `<rect x="${20 + k * 80}" y="20" width="40" height="30" rx="6" fill="#FFF8EA" opacity=".8"/><rect x="${20 + k * 80}" y="1030" width="40" height="30" rx="6" fill="#FFF8EA" opacity=".8"/>`).join("")
      + tpill(700, 160, "THIS MORNING", 44, "#FFF8EA", INK4, { w: 700 }) + sfxWord(t, t0 + .04, 470, 380, "SKRITCH!", { size: 84, d: .9, rot: -6 }); } },
  /* 12 TWO-SHOT: Basil + Spike: the cucumber */
  { t0: gapCut("c108c", "c109"), kind: "TWO", subj: ["basil", "spike"], scene: "cold", label: "TWO-SHOT: Basil + Spike: You look like a cucumber with opinions.",
    render: (t) => world(t, C_BASSPK(), ["basil", "spike"], { blur: 4, sign: false }) + say("c109", 1460, 260, t, { maxW: 560 }) + TAG() + LOGO(t) },
  /* 13 REACTION: Pip laughing (the rimshot: BA-DUM TSS!) */
  { t0: MK("rim") - .05, kind: "REACT", subj: ["pip"], scene: "cold", label: "REACTION: Pip laughing (rimshot: BA-DUM TSS!)",
    render: (t) => cuBack(t, [1390, 830], 2.0, [960, 560], 6) + stageCast("pip", 1200, 1430, 1140, t, { flip: true, look: -2, poses: [[0, "sit"], [MK("rim") + .05, "laugh/cheer"], [MK("rim") + 1.15, "sit"]] })
      + sfxWord(t, MK("rim") + .02, 520, 420, "BA-DUM TSS!", { size: 76, d: 1.0, rot: -6 }) + LOGO(t) },
  /* 14 CLOSE-UP: Spike, indignant, a little hop: "I AM a plant, thank you!" */
  { t0: gapCut("c109", "c110", .86), kind: "CU", subj: ["spike"], scene: "cold", label: "CLOSE-UP: Spike, indignant, a hop: I AM a plant, thank you!",
    render: (t) => { const c = C_SPIKE2(); return world(t, c, ["spike"], { blur: 6, sign: false, bc: view([720, 830], 2.8, [1180, 660]) }) + say("c110", 520, 330, t, { maxW: 560 }) + sfxWord(t, MK("hop") + .25, ...camPt(c, [560, 760]), "HOP!", { size: 80, d: .7, rot: -10 }) + TAG() + LOGO(t); } },
  /* 15 CARD: THE TITLE SLAM */
  { t0: MK("title"), kind: "CARD", subj: ["title"], scene: "title", label: "CARD: the title slam: THE PRICKLY PATIENT! on a clinic clipboard, the TheOneApp, Adventure card", render: (t) => titleCard(t) },
];
// the flashback's sepia tint and the panel's soft blur
window.XDEFSE4B = ((prev) => () => (prev ? prev() : "") + `<filter id="sepiaF"><feColorMatrix type="matrix" values=".62 .38 .1 0 .02  .5 .46 .1 0 .02  .36 .32 .22 0 0  0 0 0 1 0"/></filter>`)(window.XDEFSE4B);

/* ================================================================ TITLE · the clinic clipboard chart and the TheOneApp, Adventure card ================================================================ */
function titleCard(t) { const t0 = MK("title"), u = t - t0, k1 = clamp(u / .16), k2 = clamp((u - .35) / .16), ic = (i, x, y, inner) => TF(x, y, spring(t, t0 + .75 + i * .12, .4), inner);
  const chart = TF(960, 610, .86 * spring(t, t0 - .05, .4), `<g transform="rotate(-2)">${clipChart()}</g>`);
  return `<g filter="url(#b10)">${world(t, C_WIDE())}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".5"/>` + chart
    + ic(0, 560, 850, TF(0, 90, .36, spikeV4(t, { mood: "dry", talk: false })))
    + ic(1, 960, 830, `<g transform="rotate(-8)"><circle r="54" fill="${P.sun}" stroke="${INK4}" stroke-width="8"/>${[...Array(8)].map((_, i) => `<path d="M0 -72 V-96" stroke="${INK4}" stroke-width="9" stroke-linecap="round" transform="rotate(${i * 45})"/>`).join("")}</g>`)
    + ic(2, 1360, 840, TF(0, 0, .7, canV3(t, { tilt: -10 })))
    + slamV2("THE PRICKLY", 535, 116, "#fff", k1) + slamV2("PATIENT!", 690, 142, P.sun, k2)
    + advCard(t, t0 + .7, 960, 150, .92, { ep: 4 }) + TAG() + LOGO(t); }

/* ---------------------------------------------------------------- the whole clip ---------------------------------------------------------------- */
{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
stageShots([...SH_COLD()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
window.THUMB = () => {};
