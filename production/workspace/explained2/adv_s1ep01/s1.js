// s1.js: TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort" (1 Dec 2026, the full episode): THE HELPERS, THE COLD OPEN, THE TITLE
// SLAM and ACT 1 "It Moves, So It's Alive?" (9:00 A.M.), built line for line from the full script v1 (vault
// Plans/videos/Adventure/s1_ep01_void_deck_sort_script.md). STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only
// in the gaps between voiced lines; at most 2 camera moves (this episode uses none: every change of view is a cut); nothing frozen (the
// buddies breathe and blink, GLITCH v0.3 bobs on his wheel, Uncle Lim sways); comic sound-words in the air.
// THE LOOK: plain buddies (noitems.js: the teacher's plain paintings, no items, no costumes); GLITCH v0.3 = a CODE STAND-IN (glitch3.js;
// the corner tag "GLITCH v0.3: stand-in until the paintings arrive" on every frame he is in); Uncle Lim = the teacher's painted Lim
// (limv2.js). Crouch and carry poses are not painted yet: the trio use their sitting / thinking paintings, and a box is drawn in code
// between the paws (lib.js buddy0 o.held). The sets: the void deck (bg vdp4), the estate garden (bg gardenv2), the game stage (bg stage),
// the dark storeroom (adv1art.js), plain backdrops for the inserts.
window.PIP_HELMET = false; window.BASIL_HELMET = false; window.CAP = () => null;
window.SERIES_NAME = "Adventure";
// the score bar (../kit/score4.js, unchanged) with a gentler +1 bump in this episode: the kit's 1.35x badge bump covered 14 % of the buddy's
// chip face for one frame (qa/face_cover_scan.js); 1.12x keeps it clear
scoreboard4 = function (t, x = 1888, y = 66, s = 1, o = {}) { const sc = score4At(t), v = o.v || sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0);
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, bump(0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, s, g); };                          // the corner logo reads "TheOneApp, Adventure"
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
// the cut just before line id (in the gap after the line before it): f = where in the gap
const CB = (id, f = .5) => { const i = TL.order.indexOf(id); if (i <= 0) return LA(id) - .08; const g = LA(id) - LB(TL.order[i - 1]); return LA(id) - Math.min(.35, g * f); };   // shortly before the line, inside its gap (never in a mark-only beat before it)
// a cut after the line id, f s after its last word (still inside the gap before the next line)
const CA = (id, d = .25) => LB(id) + d;
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
// a comic sound-word in the air, kept wholly inside the frame even at its pop-in overshoot (its half width estimated from the text)
const SFX = (t, t0, x, y, txt, o = {}) => { const z = o.size || 88, w0 = tw(txt, z, 700), hw = 1.3 * w0 + 140, hh = Math.max(z * 1.2, .6 * w0 + 74); return sfxWord(t, t0, clamp(x, hw, 1920 - hw), clamp(y, hh, 1080 - hh), txt, { size: z, d: .9, rot: -6, ...o }); };
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const cheerOnce = (t0, d = 1.4) => [[t0, "cheer"], [t0 + d, "sit"]];

/* ================================================================ THE SETS ================================================================ */
// a set behind a shot: name (vd: the void deck vdp4, gd: the garden gardenv2), camera [wp, z, sp], o.blur, o.props(c) world props
const SETBG = { vd: "vdp4", gd: "gardenv2", st: "stage", ds: "daystage" };
const cam = (wp, z, sp = [960, 540]) => stageCam(wp, z, sp);
function setBG(t, set, c, o = {}) { const inner = bg(SETBG[set]) + (o.props ? o.props(c) : "");
  return `<g data-layer="bg"${o.blur ? ` filter="url(#stB${o.blur})"` : ""}>${CAM(inner, c[0], c[1], c[2])}</g>` + (o.dim ? `<rect width="1920" height="1080" fill="#1A1440" opacity="${o.dim}"/>` : ""); }
// world things through camera c (in front of the background, sharp)
const W_ = (c, inner) => CAM(inner, c[0], c[1], c[2]);
// a buddy in the world through camera c: feet at world (x, y), body height h (world units)
const budW = (c, who, x, y, h, t, o = {}) => { const [X, Y] = camPt(c, [x, y]); return stageCast(who, X, Y, h * c[0], t, o); };
const g3W = (c, x, y, h, t, o = {}) => { const [X, Y] = camPt(c, [x, y]); return g3(t, X, Y, h * c[0], o); };
// Uncle Lim (the teacher's painting) standing, feet at screen (x, y), k = scale (1 = 650 px tall); a slow sway so he is never frozen
const limAt = (t, x, y, k, o = {}) => TF(x, y, k, `<g transform="scale(${o.flip ? -1 : 1} 1) rotate(${n2(1.2 * Math.sin(t * 1.5))}) translate(0 ${n2(-4 * (.5 + .5 * Math.sin(t * 2.2)))})">${limStand(t, o)}</g>`);

/* ---------------- THE VOID DECK (vdp4): the Clean-Up Day sort ---------------- */
// world: the tiles y 752-902, the grass from y 952; the boxes and signs stand on the tiles (y 900), the cast on the grass (y 1040)
const VDP = { M: 660, P: 950, B: 1240, G: 1610, Y: 1040, H: 360, GH: 230 };
// the void deck's state through the episode
const vdBoxed = (t) => t < MK("mont1") + .4;                  // the plants taped in the boxes (until the MUSIC ONLY re-sort montage)
const vdStick = (t) => t < MK("mont1") + 6.0;                // the fan and the toy dog wear LIVING stickers (until the trio peel the fan's off)
const vdLost = (t) => t < MK("mont4") + 4.6;                 // v2: one taped box is missed in the re-sort; Uncle Lim's money plant is inside (found in the last montage)
function vdProps(t, o = {}) { let s = "";
  s += TF(760, 170, .8, cleanBanner());
  s += TF(330, 900, .78, signBoard([["LIVING:", 54], ["CARE FOR IT", 46]], "#2FA84F"));
  s += TF(1600, 900, .78, signBoard([["NON-LIVING:", 50], ["TO THE RECYCLING TRUCK", 40]], "#E36A12", { w: 480 }));
  if (vdBoxed(t)) {   // GLITCH's sort: the plants boxed for the truck, the toys and the fan with LIVING stickers and water bowls
    s += TF(1830, 905, .78, boxC(t, { label: "NON-LIVING", tape: 1, plant: "money" })) + TF(2040, 905, .78, boxC(t, { label: "NON-LIVING", tape: 1, plant: "fern" }))
      + TF(1935, 772, .74, boxC(t, { label: "NON-LIVING", tape: 1, plant: "mush" })) + TF(1350, 905, .7, boxC(t, { label: "NON-LIVING", tape: 1, plant: "mimosa" }));
    s += TF(40, 900, .62, fanP(t, { on: 1, sticker: "LIVING" })) + TF(140, 905, .45, bowlA1()) + TF(500, 905, .62, toyDog(t, { sticker: "LIVING" })) + TF(610, 905, .45, bowlA1()) + TF(200, 900, .5, ballP(0, 50));
  } else {   // re-sorted: the plants out by LIVING; the boxes open; the fan to recycling (from the peel)
    s += TF(1830, 905, .78, boxC(t, { label: "RECYCLING", open: 1 })) + (vdLost(t) ? TF(2040, 905, .78, boxC(t, { label: "NON-LIVING", tape: 1 })) : TF(2040, 905, .78, boxC(t, { label: "RECYCLING", open: 1 })));
    s += (vdLost(t) ? "" : TF(60, 900, .6, moneyP(t, o.lean || 0))) + TF(170, 905, .55, mushLog()) + TF(420, 900, .6, mimosaP(t, o.fold || 0)) + TF(540, 900, .55, fernP(t));
    s += vdStick(t) ? TF(1380, 900, .62, fanP(t, { broken: 1, sticker: "LIVING" })) : TF(1380, 900, .62, fanP(t, { broken: 1, sticker: false }));
    s += TF(1240, 905, .55, toyDog(t, { sticker: false })) + TF(1480, 900, .5, ballP(0, 50)); }
  if (o.sun) s += TF(1400, 902, .5, sunflowerP(t, 0)) + TF(1500, 902, .46, sunflowerP(t + 1.3, 0));   // v2: Momo's sunflowers back for the show, standing tall
  return s; }
// the void deck through camera c with the listed cast: o.only (who), o.poses {who: [...]}, o.look, o.flip, o.g (GLITCH options)
function vdWorld(t, c, o = {}) { const on = (w) => !o.only || o.only.includes(w), P_ = o.poses || {}, F = o.flip || {};
  let s = setBG(t, "vd", c, { blur: o.blur, props: (cc) => vdProps(t, o) });
  if (on("momo")) s += budW(c, "momo", o.mx || VDP.M, VDP.Y, VDP.H, t, { poses: P_.momo || [[0, "sit"]], flip: F.momo, look: 3, ...(o.mo || {}) });
  if (on("pip")) s += budW(c, "pip", o.px || VDP.P, VDP.Y + 4, VDP.H * .97, t, { poses: P_.pip || [[0, "sit"]], flip: F.pip, ...(o.po || {}) });
  if (on("basil")) s += budW(c, "basil", o.bx || VDP.B, VDP.Y, VDP.H, t, { poses: P_.basil || [[0, "sit"]], flip: F.basil === undefined ? true : F.basil, look: -3, ...(o.bo || {}) });
  if (on("glitch")) s += g3W(c, o.gx || VDP.G, VDP.Y, VDP.GH, t, { flip: true, ...(o.g || {}) });
  return s; }
const VD_WIDE = () => [1, 960, 540];
// the void deck, blurred, behind a close-up (depth of field): centred on world (wx, wy)
const vdCU = (t, wx, wy = 700, z = 2.0, blur = 6, o = {}) => setBG(t, "vd", cam([wx, wy], z, [960, 560]), { blur, props: () => vdProps(t, o) }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".08"/>`;
/* ---------------- THE GARDEN (gardenv2): the plants in the sun ---------------- */
function gdProps(t, o = {}) { let s = "";
  if (o.plants !== false) s += TF(300, 960, .62, sunflowerP(t, o.droop || 0)) + TF(560, 960, .55, beanP(t, "healthy")) + TF(700, 960, .55, beanP(t, "healthy", { ph: 1 })) + TF(1500, 960, .6, mimosaP(t, 0)) + TF(1700, 965, .5, mushLog());
  return s; }
const gdCU = (t, wx, wy = 700, z = 2.0, blur = 6, o = {}) => setBG(t, "gd", cam([wx, wy], z, [960, 560]), { blur, props: () => gdProps(t, o) }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".06"/>`;

/* ================================================================ SHOT BUILDERS ================================================================ */
// a CLOSE-UP of a buddy: the set blurred behind, the painting drawn big (the whole head and ears in the frame); o.side "L" | "R" (where the
// buddy stands), o.set vd | gd | st | fn(t), o.poses, o.look, o.flip, o.h, o.held, o.extra (svg on top)
function buCU(t, who, o = {}) { const side = o.side || "L", x = o.x || (side === "L" ? 640 : 1280), h = o.h || 1150;
  const back = typeof o.set === "function" ? o.set(t) : o.set === "gd" ? gdCU(t, o.wx || x, 700, 2.0, 6, o.so || {}) : o.set === "st" ? bg("stage") : vdCU(t, o.wx || (side === "L" ? 700 : 1100), 700, 2.0, 6, o.so || {});
  return back + (o.under || "") + stageCast(who, x, o.y || 1430, h, t, { flip: o.flip === undefined ? side === "R" : o.flip, look: o.look || 0, poses: o.poses || [[0, "sit"]], ...(o.co || {}) }) + (o.extra || ""); }
// a CLOSE-UP of GLITCH v0.3: the set blurred behind, him big (o.h 760 px); o.side, o.pose(s), o.face(s), o.head, o.sign [t0, text, opts]
function gCU(t, o = {}) { const side = o.side || "R", x = o.x || (side === "L" ? 660 : 1260), h = o.h || 720, y = o.y || 1050;
  const back = typeof o.set === "function" ? o.set(t) : o.set === "gd" ? gdCU(t, o.wx || 1300, 720, 2.0, 6) : o.set === "st" ? storeroom(t, { door: 1 }) : vdCU(t, o.wx || (side === "L" ? 1300 : 1500), 720, 2.0, 6, o.so || {});
  return back + (o.under || "") + g3(t, x, y, h, { flip: side === "R", noq: !!o.sign, ...(o.g || {}) }) + (o.sign ? g3Sign(t, o.sign[0], x, y - h * 1.18 - 60, o.sign[1], o.sign[2] || {}) : "") + (o.extra || ""); }
// an INSERT on a plain backdrop (Dr Binocs style): inner svg, o.c0 o.c1 backdrop colours
const insP = (t, inner, o = {}) => plainBackdrop({ c0: o.c0 || "#FFFBEF", c1: o.c1 || "#F3E3C2" }) + inner;

/* ================================================================ THE COLD OPEN ================================================================ */
// frame 0: the robot dog toy with a green LIVING sticker, a bowl of water in front of it; IS IT ALIVE? and BOING! in the first frame
const hookWords = (t) => slamV2("IS IT", 140, 110, "#fff", clamp((t + .3) / .3), 1380) + slamV2("ALIVE?", 280, 140, P.sun, clamp((t + .2) / .3), 1380);
const SH_COLD = () => [
  { t0: 0, kind: "INS", subj: ["toydog"], scene: "cold", label: "INSERT (0:00, the hook): the robot dog toy with a green LIVING sticker, a bowl of water in front of it; IS IT ALIVE? and BOING! in frame 0",
    render: (t) => vdCU(t, 380, 820, 2.4, 6) + TF(640, 1000, 2.2, toyDog(t, { sticker: "LIVING", wag: 1 })) + TF(1060, 1010, 1.8, bowlA1()) + hookWords(t) + SFX(t, -.1, 1180, 640, "BOING!", { size: 96, d: 1.2, rot: 8 }) },
  { t0: CB("c01"), kind: "TWO", subj: ["momo", "pip"], scene: "cold", label: "TWO-SHOT: Momo and Pip lean in: Why is the toy dog having lunch?",
    render: (t) => vdCU(t, 500, 760, 1.6, 4) + `<g data-lab="1">${T(960, 84, "IS IT ALIVE?", 56, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>` + TF(960, 1060, .9, toyDog(t, { sticker: "LIVING" })) + TF(1210, 1060, .75, bowlA1()) + stageCast("momo", 420, 1210, 760, t, { look: 5, poses: [[0, "sit"]] }) + stageCast("pip", 1560, 1210, 740, t, { flip: true, look: -5, poses: [[0, "thinking"]] }) },
  { t0: CB("c02"), kind: "INS", subj: ["fan"], scene: "cold", label: "INSERT: the standing fan with a LIVING sticker, and a water bowl too (Pip)",
    render: (t) => vdCU(t, 200, 720, 2.2, 6) + TF(760, 1040, 1.9, fanP(t, { on: 1, sticker: "LIVING" })) + TF(1180, 1040, 1.6, bowlA1()) + stageCast("pip", 1560, 1260, 820, t, { flip: true, look: -4, poses: [[0, "surprised"]] }) },
  { t0: CB("c03"), kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "cold", label: "WIDE: the void deck on Clean-Up Day: banners, boxes, the two signs (Heart: Good morning!)",
    render: (t) => vdWorld(t, VD_WIDE(), { only: ["momo", "pip", "basil"], poses: { momo: waveOnce(LA("c03") + .3), basil: waveOnce(LA("c03") + .7) } }) },
  { t0: CB("c04"), kind: "MED", subj: ["glitch", "box"], scene: "cold", label: "MEDIUM: GLITCH v0.3 pops up from behind a box (BLIP!)",
    render: (t) => { const c = cam([1500, 820], 2.0, [960, 600]), up = clamp((t - MK("gpop") + .15) / .35);
      return setBG(t, "vd", c, { blur: 3, props: () => vdProps(t) }) + (up > 0 ? g3(t, 1000, 1000 + 260 * (1 - eo(up)), 480, { faces: [[0, "surprised"], [MK("gpop") + .5, "happy"]], hop: [MK("gpop") + .3] }) : "")
        + TF(1000, 1100, 1.7, boxC(t, { label: "NON-LIVING", tape: 1 })) + SFX(t, MK("gpop") - .05, 1460, 420, "BLIP!", { size: 92 }); } },
  { t0: CB("c05"), kind: "CU", subj: ["glitch"], scene: "cold", label: "CLOSE-UP: GLITCH: Hello! I am GLITCH, version zero point three. I love helping! (a tiny hop)",
    render: (t) => gCU(t, { side: "R", g: { faces: [[0, "happy"]], hop: [MK("ghop") + .1] } }) },
  { t0: CB("c06"), kind: "MED", subj: ["glitch", "signs"], scene: "cold", label: "MEDIUM: GLITCH waves at the two signs: LIVING: CARE FOR IT / NON-LIVING: TO THE RECYCLING TRUCK",
    render: (t) => { const c = cam([960, 760], 1.15, [960, 560]);
      return setBG(t, "vd", c, { props: () => vdProps(t) }) + g3W(c, 960, 1040, 320, t, { poses: [[0, "point"], [MK("sgnN") - .1, "idle"]], flip: t >= MK("sgnN") - .1, faces: [[0, "proud"]] })
        + TF(...camPt(c, [240, 640]), spring(t, MK("sgnL") - .05, .3) * .9 + .1, "") ; } },
  { t0: CB("c07"), kind: "CU", subj: ["momo"], scene: "cold", label: "CLOSE-UP: Momo looks round, worried: Wait. Where are my sunflowers? For the kindergarten's show at five!",
    render: (t) => buCU(t, "momo", { side: "L", poses: [[0, "surprised"], [MK("show") - .3, "thinking"]], look: Math.sin((t - LA("c07")) * 2.2) > 0 ? 5 : -5 }) },
  { t0: CB("c08"), kind: "INS", subj: ["box-sunflowers", "pip"], scene: "cold", label: "INSERT: a taped box marked NON-LIVING; sunflower heads poke out (Pip: Um... Momo?)",
    render: (t) => vdCU(t, 1350, 800, 2.4, 6) + TF(820, 1060, 2.0, boxC(t, { label: "NON-LIVING", tape: 1, plant: "sun" })) + stageCast("pip", 1560, 1280, 820, t, { flip: true, look: -4, poses: [[0, "thinking"]] }) },
  { t0: MK("reveal") - .05, kind: "WIDE", subj: ["momo", "pip", "basil", "glitch", "boxes"], scene: "cold", label: "WIDE (the reveal, WHOOSH): every plant taped into boxes; the toys and the fan wear LIVING stickers; CLEAN-UP DAY · RECYCLING TRUCK 5:00 P.M.",
    render: (t) => vdWorld(t, VD_WIDE(), { poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] }, g: { faces: [[0, "proud"]], poses: [[0, "proud"]] } }) + SFX(t, MK("reveal"), 960, 560, "WHOOSH!", { size: 100, d: 1.2, rot: -4 }) },
  { t0: CB("c09"), kind: "MED", subj: ["glitch", "boxes"], scene: "cold", label: "MEDIUM: GLITCH beams beside the box tower; his header RULE 2 · IT IS STILL = NON-LIVING: Plants never move. So they are non-living!",
    render: (t) => { const c = cam([1800, 820], 1.9, [1100, 600]); return setBG(t, "vd", c, { blur: 2, props: () => vdProps(t) }) + g3(t, 640, 1040, 520, { poses: [[0, "point"], [LA("c09") + 1.5, "proud"]], faces: [[0, "proud"]] }) + g3Sign(t, LA("c09") + .4, 760, 330, "RULE 2 · IT IS STILL = NON-LIVING", { k: .85 }); } },
  // ---- v3: the COUNTER-EXAMPLE at once (Pip's grandpa), then the NEW IDEA (Momo); the orange ? on GLITCH's rule from Pip's example
  { t0: CB("c09a"), kind: "TWO", subj: ["pip", "glitch", "grandpa-inset"], scene: "cold", label: "TWO-SHOT (v3 COUNTER-EXAMPLE): Pip turns to GLITCH at once (HUH?!); an inset: Grandpa Chinchilla snoozing in his armchair, ZZZ, a green tag LIVING: Wait! My grandpa doesn't move when he's asleep. But he's still living!",
    render: (t) => vdCU(t, 1500, 760, 1.6, 4) + stageCast("pip", 470, 1200, 760, t, { look: 5, poses: [[0, "surprised"], [LA("c09a") + 1.2, "pointing"]] }) + g3(t, 1600, 1100, 470, { flip: true, poses: [[0, "proud"], [RQ("c09a"), "out"]], faces: [[0, "proud"], [RQ("c09a"), "surprised"]] })
      + inset(t, LA("c09a") + .5, 1010, 330, 1.0, TF(-20, 230, .88, grandpaChair(t)) + `<rect x="-300" y="150" width="600" height="50" fill="#E9D6B8"/>`, "#F6E7CF") + chipIn(t, LA("c09a") + 2.6, 1010, 560, "LIVING", 46, "#2FA84F", "#fff")
      + butWait(t, LA("c09a") - .05, 300, 120) + SFX(t, MK("huh") + .05, 1560, 330, "HUH?!", { size: 76 }) },
  { t0: CB("c09b"), kind: "CU", subj: ["momo"], scene: "cold", label: "CLOSE-UP (v3 NEW IDEA): Momo, thinking, then pointing; GLITCH's RULE 2 tag gets the big orange ?: So not moving doesn't mean non-living. Maybe living things need something, like water and food?",
    render: (t) => vdCU(t, 1300, 760, 2.0, 6) + stageCast("momo", 1240, 1420, 1080, t, { flip: true, look: -3, poses: [[0, "thinking"], [LA("c09b") + 2.6, "pointing"]] }) + ruleTag(t, "r2", CB("c09b"), 700, 100) + ideaTag(t, LA("c09b") + 2.6, 640, 330, "WATER? FOOD?", .95) },
  { t0: CB("c10"), kind: "CU", subj: ["momo", "box"], scene: "cold", label: "CLOSE-UP: Momo with the sunflower box (the hug pose is not painted yet: her painting beside the box): And my sunflowers ARE living. They can't go in the truck!",
    render: (t) => vdCU(t, 1100, 760, 2.0, 6) + stageCast("momo", 820, 1400, 1080, t, { look: 4, poses: [[0, "pointing"], [LA("c10") + 1.8, "arms_crossed"]] }) + TF(1460, 1120, 1.55, boxC(t, { label: "NON-LIVING", tape: 1, plant: "sun" })) + chipIn(t, LA("c10") + .9, 1460, 520, "LIVING!", 50, "#2FA84F", "#fff") },
  { t0: CB("c11"), kind: "CU", subj: ["basil"], scene: "cold", label: "CLOSE-UP: Basil, chest out (Leave it to the expert!), then a gulp (GULP!): We have until five o'clock.",
    render: (t) => buCU(t, "basil", { side: "L", poses: [[0, "arms_crossed"], [MK("chest") + .7, "worried"]] }) + SFX(t, MK("gulp") + .05, 1300, 560, "GULP!", { size: 96 }) },
];

/* ================================================================ THE TITLE ================================================================ */
// THE GREAT VOID DECK SORT! stamped on a recycling box, then the TheOneApp, Adventure card (EP1, Season 1)
function titleCard(t) { const t0 = MK("title"), k1 = clamp((t - t0 - .05) / .16), k2 = clamp((t - t0 - .4) / .16);
  return `<g filter="url(#b10)">${vdWorld(t, VD_WIDE(), { only: [] })}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + TF(960, 1010, 2.6 * spring(t, t0 - .1, .4), boxC(t, { w: 520, h: 260 }))
    + slamV2("THE GREAT", 640, 104, "#fff", k1) + slamV2("VOID DECK SORT!", 790, 124, P.sun, k2)
    + advCard(t, t0 + .9, 960, 170, .92, { ep: 1 }) + (t >= t0 + 1.3 ? TF(1420, 290, spring(t, t0 + 1.3, .4), `<g transform="rotate(8)"><rect x="-96" y="-30" width="192" height="60" rx="16" fill="#FFF8EA" stroke="${INK4}" stroke-width="6"/>${T(0, 13, "SEASON 1", 34, INK4, { ls: 2 })}</g>`) : ""); }
const SH_TITLE = () => [{ t0: MK("title"), kind: "CARD", subj: ["title"], scene: "title", label: "CARD: THE GREAT VOID DECK SORT! stamped on a recycling box; the TheOneApp, Adventure card (EP1, SEASON 1)", render: (t) => titleCard(t) }];

/* ================================================================ ACT 1 · "It Moves, So It's Alive?" (9:00 A.M.) ================================================================ */
// the pick board on the game stage (bg stage): three cards, the question on top
const PICK1 = { q: "How do we know what is living?", L: [["IF IT MOVES,", "IT’S ALIVE"], ["IF IT’S BIG,", "IT’S ALIVE"], ["SAME AND", "DIFFERENT"]], ic: [(t) => g3Chip(t), () => faceChip("basil"), () => faceChip("pip")] };
const qLine = (txt, y = 168) => `<g data-lab="1">${T(960, y, txt, Math.min(60, 60 * 1700 / tw(txt, 60, 700)), "#fff", { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>`;
function pickBoard(t, PK, o = {}) { const lit = o.lit || [], s0 = o.t0 || -9;
  return [1, 2, 3].map((n) => { const ti = lit[n - 1] === undefined ? -9 : lit[n - 1], x = [480, 960, 1440][n - 1], y = o.y || 600, k = (o.k || .9) * (o.slide ? spring(t, s0 + (n - 1) * .12, .4) : 1);
    return TF(x, y - 16 * pulse(t, ti, .02, .3), k, pkCard(t, n, PK.L[n - 1], PK.ic[n - 1](t), { glow: o.glowN === n ? 1 : .9 * pulse(t, ti, .02, .6), stamp: o.stampN === n ? o.stampT : null, id: o.id || "" })); }).join(""); }
// the lock-in: the ring (6 s), the cards below it, LOCK IT IN!, LOCKED IN!; a buddy bouncing at the left (o.who)
function lockCard(t, n, PK, inner) { const r0 = MK("ring" + n), bell = MK("bell" + n), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 330], RR = 210, s0 = SCN["lock" + n].t0;
  const inn = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#FFF3E2"/>` + (inner || "");
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 32, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner: inn });
  return bg("stage") + `<g data-lab="1">${T(720, 62, PK.q, Math.min(48, 48 * 1150 / tw(PK.q, 48, 700)), "#fff", { x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })}</g>` + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + [1, 2, 3].map((k) => TF([600, 990, 1380][k - 1], 840, .62, pkCard(t, k, PK.L[k - 1], PK.ic[k - 1](t), { glow: inT && b % 3 === k - 1 ? .5 + rs.tick * .5 : 0, id: "L" + n }))).join("")
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), `<g data-lab="1">${T(1690, 720, "LOCK IT IN!", 52, P.sun, { ls: 4, x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` })}</g>`)
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 520) : "")
    + (t >= r0 - .2 && t < bell + .9 ? TF(1690, 380, .8, countHand(3, {}) + youPill(0, -170, .9)) : ""); }
// a wide of the trio and GLITCH on the game stage
function stageWide(t, o = {}) { return bg("stage") + (o.q ? qLine(o.q) : "") + (o.under || "")
  + stageCast("momo", 420, 1050, 380, t, { poses: o.mp || [[0, "thinking"]], look: 3 }) + stageCast("pip", 800, 1050, 370, t, { poses: o.pp || [[0, "thinking"]] }) + stageCast("basil", 1180, 1050, 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3 })
  + g3(t, 1580, 1050, 250, { flip: true, faces: o.gf || [[0, "happy"]], poses: o.gp || [[0, "idle"]] }); }
// the score bar shows from each pick to its answer (+3 s); YOU and the buddy who picked right score
SCORE4.push([MK("coin1") - .05, 1, 1, 0, 0], [MK("coin2") - .05, 2, 1, 1, 0], [MK("coin3") - .05, 3, 2, 1, 0], [MK("coin4") - .05, 4, 2, 1, 0]);
const SCOREWIN = () => [[SCN.pick1.t0, MK("coin1") + 3.5], [SCN.pick2.t0, MK("coin2") + 3.5], [SCN.pick3.t0, MK("coin3") + 3.5], [SCN.pick4.t0, MK("coin4") + 3.5]];
// the bean / ball Think! pictures
const SH_A1 = () => [
  { t0: MK("clk1"), kind: "CARD", subj: ["clock"], scene: "clk1", label: "CARD: the clock card 9:00 A.M. · TRUCK AT 5:00 P.M. (TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk1"), 9, "9:00 A.M.") + SFX(t, MK("clk1") + .2, 560, 220, "TICK!", { size: 84 }) },
  { t0: SCN.a1.t0, kind: "WIDE", subj: ["pip", "glitch", "momo", "basil"], scene: "a1", label: "WIDE: the void deck at 9:00; Pip to GLITCH: GLITCH, how did you sort them?",
    render: (t) => vdWorld(t, VD_WIDE(), { poses: { pip: [[0, "thinking"]] } }) },
  { t0: CB("a102"), kind: "MED", subj: ["glitch", "rule1"], scene: "a1", label: "MEDIUM: GLITCH; his header row lights: RULE 1 · IT MOVES = LIVING",
    render: (t) => gCU(t, { side: "R", h: 560, y: 1040, g: { faces: [[0, "proud"]], poses: [[0, "point"]] }, sign: [MK("r1") - .1, "RULE 1 · IT MOVES = LIVING"] }) },
  { t0: CB("a103"), kind: "INS", subj: ["fan", "ball"], scene: "a1", label: "INSERT: the fan turning, the ball rolling (WHIRR!)",
    render: (t) => { const u = clamp((t - MK("roll")) / 2.2); return vdCU(t, 300, 800, 2.2, 6) + TF(560, 1040, 1.7, fanP(t, { on: 1, sticker: "LIVING" })) + TF(1000 + 380 * eo(u), 1040, 1.6, ballP(-360 * eo(u) * 1.2))
      + g3(t, 1700, 1060, 380, { flip: true, poses: [[0, "point"]], faces: [[0, "proud"]] }) + SFX(t, MK("whirr") + .1, 560, 300, "WHIRR!", { size: 84 }) + chipIn(t, MK("whirr") - .1, 900, 220, "✗ IT MOVES = LIVING?", 46, "#fff", "#E1251B"); } },
  { t0: CB("a103b"), kind: "INS", subj: ["fan-off", "basil"], scene: "a1", label: "INSERT (v3 COUNTER-EXAMPLE): Basil clicks the fan off; it slows and stops (CLICK!); the orange ? on RULE 1: But the fan only moves when you switch it on. Off, it just sits there!",
    render: (t) => { const off = MK("click") - .1, sp = t < off ? 760 * t : 760 * off + 760 * .6 * (1 - Math.exp(-(t - off) / .6)); return vdCU(t, 300, 800, 2.2, 6) + TF(1000, 1060, 1.7, fanP(t, { spin: sp, sticker: "LIVING" })) + stageCast("basil", 450, 1280, 820, t, { look: 3, poses: [[0, "sit"], [off - .3, "pointing"], [off + 1.2, "arms_crossed"]] })
      + ruleTag(t, "r1", CB("a103b"), 1180, 100) + butWait(t, LA("a103b") - .05, 1180, 220, .9) + SFX(t, off + .05, 1480, 560, "CLICK!", { size: 80 }); } },
  { t0: CB("a104"), kind: "CU", subj: ["glitch", "rule2"], scene: "a1", label: "CLOSE-UP: GLITCH; header RULE 2 · IT IS STILL = NON-LIVING",
    render: (t) => gCU(t, { side: "L", g: { faces: [[0, "happy"]], poses: [[0, "idle"]] }, sign: [MK("r2") - .1, "RULE 2 · IT IS STILL = NON-LIVING", { k: .9 }], x: 700 }) },
  { t0: CB("a104b"), kind: "INS", subj: ["mushlog", "pip"], scene: "a1", label: "INSERT (v3 COUNTER-EXAMPLE): the mushroom log; the orange ? on RULE 2: And mushrooms never walk around. They're living things too!",
    render: (t) => vdCU(t, 300, 800, 2.4, 6) + TF(820, 1010, 1.9, mushLog()) + stageCast("pip", 1560, 1280, 800, t, { flip: true, look: -4, poses: [[0, "pointing"]] }) + ruleTag(t, "r2", CB("a104b"), 820, 100) + butWait(t, LA("a104b") - .05, 820, 220, .9) + chipIn(t, LA("a104b") + 2.4, 820, 560, "LIVING", 50, "#2FA84F", "#fff") },
  { t0: CB("a106"), kind: "CU", subj: ["momo"], scene: "a1", label: "CLOSE-UP (v3 NEW IDEA): Momo, pointing: Moving isn't the clue. Let's compare things: what's the same, what's different?",
    render: (t) => buCU(t, "momo", { side: "L", poses: [[0, "thinking"], [LA("a106") + 1.6, "pointing"]], look: 3, extra: ideaTag(t, LA("a106") + 1.6, 1230, 300, "SAME? DIFFERENT?", .95) }) },
  // ---- PICK 1
  { t0: SCN.pick1.t0, kind: "WIDE", subj: ["board"], scene: "pick1", label: "WIDE: the pick board slides in (DING!): Let's help GLITCH. Pick one!",
    render: (t) => bg("stage") + pickBoard(t, PICK1, { slide: 1, t0: SCN.pick1.t0 + .15 }) + SFX(t, MK("pk1"), 1700, 200, "DING!", { size: 84 }) },
  { t0: CB("a108"), kind: "INS", subj: ["question"], scene: "pick1", label: "INSERT: the question on screen: How do we know what is living?",
    render: (t) => insP(t, wordCard(t, LA("a108") - .1, "How do we know", { y: 420, size: 110, ink: "#fff", col: "#5B3FD9" }) + wordCard(t, LA("a108") + .5, "what is living?", { y: 680, size: 110, ink: P.sun, col: "#5B3FD9" }), { c0: "#EDE6FF", c1: "#BFAEFF" }) },
  { t0: CB("a109"), kind: "MED", subj: ["card1", "glitch"], scene: "pick1", label: "MEDIUM: card 1 lights, GLITCH's icon: One: if it moves, it's alive!",
    render: (t) => bg("stage") + TF(620, 600, 1.05, pkCard(t, 1, PICK1.L[0], PICK1.ic[0](t), { glow: .8 })) + g3(t, 1380, 1050, 560, { flip: true, faces: [[0, "happy"]], poses: [[0, "up"], [LA("a109") + 1.3, "idle"]] }) },
  { t0: CB("a110"), kind: "MED", subj: ["card2", "basil"], scene: "pick1", label: "MEDIUM: card 2, Basil's icon: Two: if it's big, it's alive!",
    render: (t) => bg("stage") + TF(1300, 600, 1.05, pkCard(t, 2, PICK1.L[1], PICK1.ic[1](t), { glow: .8 })) + stageCast("basil", 560, 1240, 820, t, { look: 3, poses: [[0, "arms_crossed"]] }) },
  { t0: CB("a111"), kind: "MED", subj: ["card3", "pip"], scene: "pick1", label: "MEDIUM: card 3, Pip's icon: Three: look at what things have in common, and how they are different.",
    render: (t) => bg("stage") + TF(620, 600, 1.05, pkCard(t, 3, PICK1.L[2], PICK1.ic[2](t), { glow: .8 })) + stageCast("pip", 1380, 1240, 800, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) },
  { t0: CB("a112"), kind: "WIDE", subj: ["board", "you"], scene: "pick1", label: "WIDE: the three cards; Show me one, two or three fingers! (the YOU hand counts)",
    render: (t) => bg("stage") + qLine(PICK1.q) + pickBoard(t, PICK1, { y: 560, k: .78, lit: [MK("f1a"), MK("f1b"), MK("f1c")] }) + (t >= MK("f1a") - .1 ? TF(1730, 760, spring(t, MK("f1a") - .1, .4) * .62, countHand(t < MK("f1b") ? 1 : t < MK("f1c") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") },
  { t0: SCN.lock1.t0, kind: "CARD", subj: ["lock"], scene: "lock1", label: "CARD: the lock-in (6 s ring, ticking; LOCKED IN!)", render: (t) => lockCard(t, 1, PICK1, TF(960, 400, .9, ballP(t * 40, 70)) + TF(960, 300, .4, toyDog(t, { sticker: false }))) },
  // ---- PAUSE & PREDICT 1
  { t0: SCN.pp1.t0, kind: "CARD", subj: ["pp"], scene: "pp1", label: "CARD: PAUSE & PREDICT: Let's check! Think about this first.", nologo: true, render: (t) => ppCard(t, SCN.pp1.t0) },
  { t0: CB("a114"), kind: "INS", subj: ["think-ball"], scene: "pp1", label: "INSERT: the 4-s Think! (the question stays on screen, the ball): The ball rolls. Is the ball alive?",
    render: (t) => thinkCard(t, MK("think1"), "The ball rolls. Is the ball alive?", TF(820, 860, 3, ballP((t - LA("a114")) * 30))) },
  { t0: CB("a115"), kind: "MED", subj: ["momo", "ball"], scene: "pp1", label: "MEDIUM: Momo taps the ball; it rolls and stops (BOP!): The ball only rolls when I kick it!",
    render: (t) => { const k = MK("kick"), u = clamp((t - k) / 1.6), x = 980 + 520 * eo(u); return vdCU(t, 800, 760, 1.6, 4) + stageCast("momo", 560, 1180, 760, t, { look: 4, poses: [[0, "sit"], [k - .2, "pointing"], [k + 1, "sit"]] }) + TF(x, 1050, 1.5, ballP(eo(u) * 520 / 78 * 57)) + SFX(t, k + .02, 1100, 600, "BOP!", { size: 84 }); } },
  { t0: CB("a116"), kind: "INS", subj: ["mimosa-box", "pip"], scene: "pp1", label: "INSERT: the mimosa in its box (Pip: And the mimosa doesn't walk around. But it's alive.)",
    render: (t) => vdCU(t, 1350, 800, 2.4, 6) + TF(780, 1060, 2.0, boxC(t, { label: "NON-LIVING", tape: 1, plant: "mimosa" })) + stageCast("pip", 1540, 1270, 800, t, { flip: true, look: -3, poses: [[0, "sit"]] }) },
  { t0: CB("a117"), kind: "CU", subj: ["glitch"], scene: "pp1", label: "CLOSE-UP: GLITCH, oops pose, screen ?: Oh! So \"it moves\" is not a good rule?",
    render: (t) => gCU(t, { side: "R", g: { poses: [[0, "out"]], faces: [[0, "oops"]], head: "?" } }) },
  { t0: CB("a118"), kind: "INS", subj: ["card3-answer"], scene: "pp1", label: "INSERT: card 3 glows; score bar: YOU and Pip +1 (DING!): Card three! What do they have in common? How are they different?",
    render: (t) => bg("stage") + TF(330, 470, .5, pkCard(t, 1, PICK1.L[0], PICK1.ic[0](t), { id: "a" })) + TF(330, 850, .5, pkCard(t, 2, PICK1.L[1], PICK1.ic[1](t), { id: "a" })) + TF(1100, 600, 1.15, pkCard(t, 3, PICK1.L[2], PICK1.ic[2](t), { glow: .9, stamp: MK("coin1"), id: "a" })) + SFX(t, MK("coin1") + .05, 1700, 300, "DING!", { size: 84 })
      + ruleTag(t, "r1", MK("coin1") - .2, 1600, 470, { k: .6, noRight: 1 }) + ruleTag(t, "r2", MK("coin1") - .2, 1600, 610, { k: .6, noRight: 1 }) + chipIn(t, MK("coin1") + .3, 1600, 760, "✓ SORT BY SAME AND DIFFERENT", 38, P.leafDeep, "#fff") },
  { t0: CB("a119"), kind: "INS", subj: ["word-class", "pip"], scene: "pp1", label: "INSERT: the word card CLASSIFICATION, Pip beside it: Grouping things like that is called classification.",
    render: (t) => insP(t, TF(760, 820, .8, `<g opacity=".95">${[["cat", -725], ["plant", -435], ["mushroom", -145], ["fan", 145], ["ball", 435], ["dog", 725]].map(([k, x]) => TF(x, 0, .95, picCardA1(k))).join("")}</g>`) + wordCard(t, MK("kwClass") - .15, "CLASSIFICATION", { x: 760, y: 360, size: 120, sub: "grouping things by how they are the same and different" }) + stageCast("pip", 1700, 1120, 560, t, { flip: true, look: -3, poses: [[0, "pointing"]] })) },
  { t0: CB("a120"), kind: "WIDE", subj: ["trio", "cards", "clipboard"], scene: "pp1", label: "WIDE: Pip with a clipboard (Let me check my list! First, pictures.); the trio lay picture cards on the floor",
    render: (t) => { const c = VD_WIDE(); return vdWorld(t, c, { po: { held: heldThing("pip", () => TF(0, 0, .62, clipboardP("MY LIST")), 0, 190), keepPose: true, noreact: true }, poses: { pip: [[0, "sit"]] } }) + W_(c, [["cat", 600], ["plant", 780], ["mushroom", 960], ["fan", 1180], ["ball", 1360]].map(([k, x], i) => t < LA("a120") + .3 + i * .25 ? "" : TF(x, 960, .42 * spring(t, LA("a120") + .3 + i * .25, .4), `<g transform="skewX(-8) scale(1 .62)">${picCardA1(k)}</g>`)).join("")); } },
  { t0: CB("a121"), kind: "INS", subj: ["row-living", "momo"], scene: "pp1", label: "INSERT: the picture row LIVING (cat, plant, mushroom): Momo: They all need water, food and air.",
    render: (t) => insP(t, chipIn(t, LA("a121") - .2, 760, 170, "LIVING", 64, "#2FA84F", "#fff") + [["cat", "pr1"], ["plant", "pr2"], ["mushroom", "pr3"]].map(([k, m], i) => t < MK(m) - .1 ? "" : TF(360 + i * 400, 560, spring(t, MK(m) - .1, .4) * 1.1, picCardA1(k))).join("") + stageCast("momo", 1580, 1180, 600, t, { flip: true, look: -3, poses: [[0, "sit"]] }), { c0: "#EAFBEA", c1: "#BFE8C4" }) },
  { t0: CB("a122"), kind: "INS", subj: ["row-nonliving", "basil"], scene: "pp1", label: "INSERT: the picture row NON-LIVING (fan, ball, toy dog): Basil: They don't.",
    render: (t) => insP(t, chipIn(t, LA("a122") - .2, 1160, 170, "NON-LIVING", 64, "#E36A12", "#fff") + [["fan", "pr4"], ["ball", "pr5"], ["dog", "pr6"]].map(([k, m], i) => t < MK(m) - .1 ? "" : TF(760 + i * 400, 560, spring(t, MK(m) - .1, .4) * 1.1, picCardA1(k))).join("") + stageCast("basil", 330, 1180, 600, t, { look: 3, poses: [[0, "sit"]] }), { c0: "#FFF1E4", c1: "#FFD2AE" }) },
  { t0: CB("a123"), kind: "INS", subj: ["table", "organiser", "pip"], scene: "pp1", label: "INSERT: the table fills in, then the graphic organiser: THINGS AROUND US, LIVING / NON-LIVING (TAP TAP!) (Pip)",
    render: (t) => { const o = MK("org") - .2, u = eo(clamp((t - o) / .45)); return insP(t, TF(lerp(860, 470, u), lerp(560, 560, u), lerp(.95, .62, u), tableCard(t, LA("a123") + .2)) + (t >= o ? TF(1180, 600, .62 * spring(t, o, .4), organiser(t, o + .1)) : "") + stageCast("pip", 1720, 1120, 520, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + SFX(t, MK("tap") + .1, 1640, 300, "TAP TAP!", { size: 72 })); } },
  { t0: CB("a125"), kind: "WIDE", subj: ["three-ways"], scene: "pp1", label: "WIDE: all three side by side: Pictures, a table, or a graphic organiser. Three ways to show the same groups.",
    render: (t) => { const L = LA("a125"); return insP(t, TF(430, 420, .78, `<g>${[["cat", -150, -150], ["plant", 150, -150], ["fan", -150, 210], ["dog", 150, 210]].map(([k, x, y]) => TF(x, y, .58, picCardA1(k))).join("")}</g>`) + TF(1380, 400, .55, tableCard(t, L - 3)) + TF(960, 820, .52, organiser(t, L - 3))
      + chipIn(t, L, 430, 110, "PICTURES", 48) + chipIn(t, L + .6, 1380, 150, "A TABLE", 48) + chipIn(t, L + 1.3, 960, 610, "A GRAPHIC ORGANISER", 44) + chipIn(t, L + 2.4, 1640, 1010, "THE SAME GROUPS", 44, "#5B3FD9", "#fff")); } },
  { t0: CB("a126"), kind: "MED", subj: ["glitch"], scene: "pp1", label: "MEDIUM: GLITCH turns, looking around, amazed: So many different things at one void deck!",
    render: (t) => { const c = cam([1000, 760], 1.35, [960, 560]); return setBG(t, "vd", c, { props: () => vdProps(t) }) + g3W(c, 980, 1040, 270, t, { poses: [[0, "up"]], faces: [[0, "surprised"]], flip: Math.floor((t - LA("a126")) / 1.2) % 2 === 1 }); } },
  { t0: CB("a127"), kind: "INS", subj: ["word-div", "pip"], scene: "pp1", label: "INSERT: the void deck's variety, then the word card DIVERSITY (SPARKLE!), Pip beside it: That great variety of living and non-living things is called diversity.",
    render: (t) => insP(t, `<g opacity="${n2(1 - .55 * ramp(t, MK("kwDiv") - .2, .3))}">${[["cat", 260, 330], ["plant", 590, 290], ["mushroom", 920, 330], ["fan", 1250, 290], ["ball", 380, 760], ["dog", 720, 790], ["plant", 1060, 760], ["mushroom", 1300, 800]].map(([k, x, y], i) => TF(x, y, .58 * spring(t, LA("a127") - .3 + i * .12, .4), picCardA1(k), (i % 2 ? 4 : -4))).join("")}</g>`
      + wordCard(t, MK("kwDiv") - .1, "DIVERSITY", { x: 780, sub: "a great variety of living and non-living things" }) + stageCast("pip", 1640, 1110, 500, t, { flip: true, look: -3, poses: [[0, "sit"], [MK("kwDiv") - .2, "cheer"], [MK("kwDiv") + 1.2, "sit"]], achieved: true }) + SFX(t, MK("kwDiv") + .3, 1560, 200, "SPARKLE!", { size: 72, col: "#FFF2A8" }), { c0: "#FFF8E0", c1: "#FFD86A" }) },
  { t0: CB("a129"), kind: "CU", subj: ["basil"], scene: "pp1", label: "CLOSE-UP: Basil, arms crossed: Diversity. Leave it to the expert.",
    render: (t) => buCU(t, "basil", { side: "R", poses: [[0, "arms_crossed"]] }) },
  { t0: CB("a130"), kind: "CU", subj: ["basil", "side-eye"], scene: "pp1", label: "CLOSE-UP: Basil, side-eye (Heart: Basil learnt that word four seconds ago.); rimshot",
    render: (t) => buCU(t, "basil", { side: "L", h: 1250, y: 1500, poses: [[0, "sit"]], look: 6, co: { mouth: 0 } }) + SFX(t, MK("rim1") + .02, 1340, 520, "BA-DUM TSS!", { size: 76 }) },
  // ---- MUSIC ONLY (about 8 s, no words): the re-sort montage; GLITCH copies them, a beat behind
  { t0: MK("mont1"), kind: "WIDE", subj: ["trio", "glitch", "boxes"], scene: "pp1", label: "WIDE (MUSIC ONLY): the trio peel the tape off box after box (RIIIP!); GLITCH copies them a beat behind on his own box (RIIIP!)",
    render: (t) => { const m = MK("mont1"), c = cam([1500, 760], 1.25, [960, 560]), gOpen = t >= m + 1.6;
      return setBG(t, "vd", c, { props: () => vdProps(t) }) + stageCast("pip", 380, 1050, 440, t, { poses: [[0, "pointing"], [m + 1.0, "cheer"], [m + 2.2, "sit"]], achieved: true }) + stageCast("momo", 760, 1050, 440, t, { poses: [[0, "sit"]], jump: [[m + .4, 18], [m + 1.3, 14]] })
        + stageCast("basil", 1130, 1050, 450, t, { flip: true, poses: [[0, "sit"], ...cheerOnce(m + .45)], achieved: true })
        + TF(1810, 1060, .7, boxC(t, { label: gOpen ? "RECYCLING" : "NON-LIVING", tape: !gOpen, open: gOpen })) + g3(t, 1610, 1050, 280, { flip: true, poses: [[0, "hold"], [m + 1.6, "up"]], faces: [[0, "happy"]], hop: [m + 1.65] })
        + SFX(t, m + .3, 760, 330, "RIIIP!", { size: 92 }) + SFX(t, m + 1.55, 1560, 300, "RIIIP!", { size: 76, rot: 6 }); } },
  { t0: MK("mont1") + 2.9, kind: "INS", subj: ["mushlog", "momo"], scene: "pp1", label: "INSERT (MUSIC ONLY): Momo lifts the mushroom log out of its box into the light",
    render: (t) => { const m = MK("mont1") + 3.0, u = clamp((t - m) / .9); return vdCU(t, 300, 800, 2.4, 6) + TF(1100, 1000 - 70 * eo(u), 1.8, mushLog()) + stageCast("momo", 420, 1280, 820, t, { look: 4, poses: [[0, "sit"], [m + .9, "cheer"], [m + 2.2, "sit"]], achieved: true }) + SFX(t, m + .9, 1460, 380, "TA-DA!", { size: 72 }); } },
  { t0: MK("mont1") + 5.5, kind: "INS", subj: ["fan", "basil", "glitch"], scene: "pp1", label: "INSERT (MUSIC ONLY): Basil peels the LIVING sticker off the broken fan and drops it in the recycling box (PEEL!); GLITCH copies him on the toy dog, a beat behind",
    render: (t) => { const p = MK("mont1") + 5.9, u = clamp((t - p) / .5), g = p + 1.0, ug = clamp((t - g) / .5); return vdCU(t, 1400, 760, 2.2, 6) + TF(930, 1060, 1.5, fanP(t, { broken: 1, sticker: false })) + (u < 1 ? TF(930 + 160 * eo(u), 1060 - 1.5 * 170 - 70 * eo(u), 1.5 * .55, sticker("LIVING"), 40 * u) : TF(1090, 1060 - 1.5 * 170 - 70, 1.5 * .55 * (1 - clamp((t - p - .5) / .3)), sticker("LIVING")))
      + TF(1250, 1070, 1.0, boxC(t, { label: "RECYCLING", open: 1 })) + stageCast("basil", 420, 1280, 800, t, { look: 3, poses: [[0, "sit"], [p - .1, "pointing"], [p + 1.1, "sit"]] })
      + TF(1480, 1060, .85, toyDog(t, { sticker: t < g + .25 ? "LIVING" : false })) + g3(t, 1720, 1070, 320, { flip: true, poses: [[0, "point"], [g + .5, "proud"]], faces: [[0, "happy"]] }) + SFX(t, p + .1, 1000, 380, "PEEL!", { size: 76 }) + SFX(t, g + .1, 1560, 520, "PEEL!", { size: 60, rot: 6 }); } },
  { t0: CB("a134"), kind: "MED", subj: ["glitch"], scene: "pp1", label: "MEDIUM: GLITCH, screen face curious: Show me how you know.",
    render: (t) => gCU(t, { side: "L", h: 560, y: 1040, x: 620, g: { faces: [[0, "curious"]], poses: [[0, "idle"]] } }) },
  { t0: CB("a135"), kind: "TWO", subj: ["pip", "glitch"], scene: "pp1", label: "TWO-SHOT: Pip shows the table: We compared them. Same and different. Not \"it moves\".",
    render: (t) => vdCU(t, 900, 760, 1.5, 4) + stageCast("pip", 520, 1180, 720, t, { look: 3, poses: [[0, "pointing"]] }) + TF(960, 520, .38, tableCard(t, -9)) + g3(t, 1500, 1110, 430, { flip: true, faces: [[0, "curious"]] }) },
  { t0: MK("bzzt1") - .05, kind: "CU", subj: ["glitch-screen"], scene: "pp1", label: "CLOSE-UP: GLITCH's screen flickers (BZZT!, 2.5 flashes a second): Updating! Lesson stored!",
    render: (t) => gCU(t, { side: "R", x: 1180, h: 900, y: 1180, g: { bzzt: MK("bzzt1"), faces: [[0, "happy"]] } }) + SFX(t, MK("bzzt1") + .05, 520, 420, "BZZT!", { size: 96 }) },
  { t0: MK("log1") - .05, kind: "CARD", subj: ["log1"], scene: "pp1", label: "CARD (full frame): P3 LOG · ENTRY 1 · LESSON: SORT BY SAME AND DIFFERENT, NOT BY \"IT MOVES\" · BEATEN BY: SORT BY WHAT IS THE SAME AND WHAT IS DIFFERENT", nologo: true,
    render: (t) => logCardP3(t, MK("log1"), 1, ["SORT BY SAME AND DIFFERENT,", "NOT BY “IT MOVES”"], ["SORT BY WHAT IS THE SAME", "AND WHAT IS DIFFERENT"]) },
  // ---- (B-PLOT) Uncle Lim at his corridor rack: an empty spot, kopi in hand (on screen only for his own lines)
  { t0: CB("l01"), kind: "WIDE", subj: ["lim", "rack"], scene: "pp1", label: "WIDE (B-PLOT cutaway): Uncle Lim at his corridor plant rack, an empty spot, kopi in hand; he looks under the rack: Eh, where my money plant? Just now here one.",
    render: (t) => corridor(t, { lim: 1 }) },
  { t0: CB("l02"), kind: "MED", subj: ["lim"], scene: "pp1", label: "MEDIUM (B-PLOT): Uncle Lim shuffles off, still looking: Aiyoh. Slowly find lah.",
    render: (t) => { const u = clamp((t - LA("l02")) / 2.6); return corridor(t, { cam: 1, lim: 0 }) + limAt(t, 1180 - 260 * u, 1250, 1.3, { sip: 1, flip: Math.floor((t - LA("l02")) / 1.1) % 2 === 1 }); } },
  { t0: CB("a138"), kind: "TWO", subj: ["momo", "pip"], scene: "pp1", label: "TWO-SHOT: Momo and Pip look around: But my sunflowers aren't here. Where are the garden plants?",
    render: (t) => vdCU(t, 700, 760, 1.6, 4) + stageCast("momo", 560, 1200, 780, t, { look: 4, poses: [[0, "surprised"]] }) + stageCast("pip", 1360, 1200, 760, t, { flip: true, look: -6, poses: [[0, "thinking"]] }) },
  { t0: CB("a139"), kind: "MED", subj: ["glitch"], scene: "pp1", label: "MEDIUM: GLITCH points off: Oh! I put them somewhere safe. In the storeroom.",
    render: (t) => gCU(t, { side: "L", x: 700, h: 560, y: 1040, g: { poses: [[0, "point"]], faces: [[0, "happy"]] } }) },
  { t0: CB("a140"), kind: "CU", subj: ["glitch", "proud"], scene: "pp1", label: "CLOSE-UP: GLITCH, proud: And I fed them!",
    render: (t) => gCU(t, { side: "R", h: 760, g: { poses: [[0, "proud"]], faces: [[0, "proud"]] } }) },
  { t0: CB("a141"), kind: "CU", subj: ["pip"], scene: "pp1", label: "CLOSE-UP: Pip, worried: Fed them... what?",
    render: (t) => buCU(t, "pip", { side: "L", poses: [[0, "surprised"]], look: 3 }) },
  { t0: CB("a142"), kind: "INS", subj: ["biscuits"], scene: "pp1", label: "INSERT: a plate of biscuits on top of a plant box (GLITCH: Biscuits!)",
    render: (t) => storeroom(t, { door: .6 }) + TF(760, 1060, 2.4, boxC(t, { label: "NON-LIVING", tape: 1, plant: "sun" })) + TF(760, 1060 - 2.4 * 192, 2.0, biscuitPlate()) + g3(t, 1500, 1060, 480, { flip: true, poses: [[0, "up"]], faces: [[0, "proud"]] }) },
  { t0: CB("a143"), kind: "CU", subj: ["momo", "biscuits"], scene: "pp1", label: "CLOSE-UP: Momo eyes the biscuits, then shakes her head: Snack break? ...No. Not now, Momo.",
    render: (t) => storeCU(t, { door: 1 }, 400, 600, 2.0) + stageCast("momo", 1300, 1420, 1100, t, { flip: true, look: -6, poses: [[0, "pointing"], [LA("a143") + 1.5, "arms_crossed"]] }) + TF(480, 1040, 2.2, biscuitPlate()) },
];
