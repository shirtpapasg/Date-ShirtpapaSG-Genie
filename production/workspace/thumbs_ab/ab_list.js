// ab_list.js: the A and B thumbnail of each video (read by make_ab.js). One entry per videoId:
//   short       the short title for the comparison sheet
//   eng, ep     the engine that draws the cuts: 'ex' = explained2/<ep>/page.html (arg = the part), 'sau' = sau/<ep>/<ep>_page.html (Explored)
//   A, B        { bg, cuts, frames, layers, words, tag }
//     bg        { c: [centre, middle, edge], at: [x, y], rays, rings, dots, vig } a saturated radial background,
//               or { frame: name, zoom, cx, cy, dim } a frame of the Explored page, zoomed about (cx, cy) of its 1920x1080 world
//     cuts      name -> SVG expression (ex: a string returned into #dyn; sau: JS that draws into the group `g` with the episode's el() helpers)
//     frames    name -> { t } a frame of the Explored page at time t (its captions, tag and progress bar hidden)
//     layers    back to front: { cut, x, y, w | h, rot, flip, line, lw, glow } | { buddy: pose file, x, y, h, flip } | { svg }
//     words     [{ t, x, y, size, fill, rot, anchor, box }]: 2-3 words in all, white or yellow with a thick dark outline
// Science checked against each episode's own script (explained2/<ep>/script.py, sau/<ep>/<ep>_segments.json); notes beside each entry.
const INK = '#1E1638', Y = '#FFD60A', WH = '#FFFFFF';
const BUD = { line: '#fff', lw: 10, glow: INK }, CUT = { line: '#fff', lw: 8, glow: INK };
// the buddy big at the right, cropped by the frame (a close-up), turned to face the subject at the left
const right = (pose, o = {}) => ({ buddy: pose, x: o.x || 720, y: o.y || 70, h: o.h || 880, flip: o.flip || false, ...BUD });
// Pip as the P4 episodes draw him: the painting plus his goggles (thumb_p4ex.js), cut out of the episode's own page
const PIP_P4 = `buddy0("pip", 960, 1040, 680, -5, { pose: "surprised", keepPose: true, still: true, shadow: false, tag: false, notag: true, rim: false, nofx: true })`;
// two lines of words at the top left (A) or a single big word (B)
const L2 = (a, b, o = {}) => [{ t: a, x: o.x || 40, y: o.y1 || 168, size: o.s1 || 112, fill: o.f1 || WH, rot: -3, anchor: 'start' }, { t: b, x: (o.x || 40) + 6, y: o.y2 || 296, size: o.s2 || 140, fill: o.f2 || Y, rot: -3, anchor: 'start' }];

module.exports = {
  // 1. Explored EP6 (sau/ep06): you are a bit of fibre, eaten in the canteen; mouth, gullet, stomach, intestines, then "plop" into the toilet
  _n6nMaWthhU: { short: 'Explored EP6: Where Does Your Food Go?', eng: 'sau', ep: 'ep06',
    A: { // the pupil mid-bite in the canteen (the cold open), big; the question is where that spoonful goes next
      frames: { kid: { t: 3.5 } }, bg: { frame: 'kid', zoom: 1.3, cx: 1060, cy: 500 },
      layers: [{ svg: `<defs><linearGradient id="sh1" x1="1" x2="0"><stop offset="0" stop-color="#1b1b3a" stop-opacity=".75"/><stop offset="1" stop-color="#1b1b3a" stop-opacity="0"/></linearGradient></defs><rect x="700" width="580" height="720" fill="url(#sh1)"/>` }],
      words: [{ t: 'THEN', x: 1250, y: 240, size: 130, fill: WH, rot: -3, anchor: 'end' }, { t: 'WHERE?!', x: 1256, y: 384, size: 150, fill: Y, rot: -3, anchor: 'end' }] },
    B: { // the leftover (the "lump" with a face) in the toilet bowl at the end of the ride: "Out with the leftovers. That's you in there!"
      frames: { loo: { t: 86 } }, bg: { frame: 'loo', zoom: 2.2, cx: 770, cy: 600 },
      words: [{ t: "THAT'S", x: 40, y: 200, size: 120, fill: WH, rot: -4, anchor: 'start' }, { t: 'YOU?!', x: 46, y: 340, size: 156, fill: Y, rot: -4, anchor: 'start' }] } },

  // 2. P3 Explained EP6 Part 1 (explained2/ep06): a spider has 8 legs and 2 body parts, so it is not an insect (6 legs)
  fNZuqF2zDww: { short: 'Is a Spider an Insect? (Part 1)', eng: 'ex', ep: 'ep06', arg: 1,
    A: { // Pip points at a big spider in its web: count its legs yourself
      bg: { c: ['#FFE9A8', '#FF8A3D', '#8A1E3C'], at: [380, 460], rays: .14 },
      cuts: { sp: `TF(960, 540, 1.45, spiderBig({ id: "p" }))` },
      layers: [{ cut: 'sp', x: -10, y: 190, w: 640, ...CUT }, right('pip_pointing', { flip: true, x: 700, y: 170, h: 760 })],
      words: [{ t: 'COUNT THE LEGS!', x: 640, y: 140, size: 112, fill: Y, rot: -2 }] },
    B: { // the spider alone, huge, filling the frame
      bg: { c: ['#7DE2FF', '#2A6FDB', '#0E1A4A'], at: [760, 400], rings: .07 },
      cuts: { sp: `TF(960, 540, 1.5, spiderBig({ id: "q" }))` },
      layers: [{ cut: 'sp', x: 470, y: -40, w: 880, ...CUT }],
      words: [{ t: 'INSECT?!', x: 30, y: 650, size: 150, fill: Y, rot: -5, anchor: 'start' }] } },

  // 3. P4 Explained EP6, Digestion Part 1 (explained2/p4ep06ex): "Saliva is a digestive juice. Saliva also starts to digest the food."
  //    Momo in the stomach: "It's churning! Like a washing machine!"
  PJnYXTPaoiM: { short: 'Digestion Part 1 (P4 EP6)', eng: 'ex', ep: 'p4ep06ex', arg: 1,
    A: { // Pip (goggles) beside a round close-up of the mouth with its saliva lit: spit starts digestion?
      bg: { c: ['#C9F3FF', '#18A8D8', '#0B2F66'], at: [360, 470], rays: .14 },
      cuts: { mouth: `'<defs><clipPath id="cz"><circle cx="1060" cy="560" r="520"/></clipPath></defs><circle cx="1060" cy="560" r="520" fill="#F0FAFF"/><g clip-path="url(#cz)">' + TF(360, 3700, 6.6, sideE6(1, { lit: { saliva: 1 }, base: .9, open: 1 }) + mouthFood(1, "bits")) + '</g>'`,
        pip: PIP_P4 },
      layers: [{ cut: 'mouth', x: 10, y: 250, h: 470, ...CUT }, { cut: 'pip', x: 690, y: 60, h: 900, flip: true, ...BUD }],
      words: L2('SPIT', 'DIGESTS?!', { s1: 120, s2: 136 }) },
    B: { // the three buddies riding a bite of rice in the churning stomach
      cuts: { st: `'<g filter="url(#stB6)">' + stomachRoom(1, { churn: 1.6 }) + '</g><rect width="1920" height="1080" fill="#3A0610" opacity=".35"/>' + biteE6(1, 960, 800, 520, ["momo", "basil", "pip"], { poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })` },
      bg: { c: ['#000', '#000', '#000'] },
      layers: [{ cut: 'st', x: 0, y: 0, w: 1280 }],
      words: [{ t: 'WASHING', x: 640, y: 135, size: 132, fill: WH, rot: -3 }, { t: 'MACHINE?!', x: 640, y: 262, size: 140, fill: Y, rot: -3 }] } },

  // 4. P3 Explained EP17 Part 1 (explained2/ep17): a caterpillar is the butterfly's larva, not a nymph; 6 real legs at the front, prolegs
  //    ("pretend legs with tiny hooks", "false legs") at the back; then the pupa ("inside the pupal case, the body is changing")
  _P7y2iIcM9s: { short: 'Is a Caterpillar a Nymph? (Part 1)', eng: 'ex', ep: 'ep17', arg: 1,
    A: { // Momo points at a big caterpillar, its prolegs lit: fake legs?
      bg: { c: ['#FFE2F0', '#FF5FA2', '#5A1050'], at: [380, 500], rays: .14 },
      cuts: { cat: `TF(960, 600, 1.9, cat17(1, { chew: false, pro: [1, 1, 1, 1, 1] }))` },
      layers: [{ cut: 'cat', x: 0, y: 380, w: 720, rot: -8, ...CUT }, right('momo_v2_pointing', { flip: true, x: 750, y: 80, h: 860 })],
      words: L2('FAKE', 'LEGS?!', { s1: 128, s2: 160 }) },
    B: { // the pupa, huge, its window showing the butterfly forming inside
      bg: { c: ['#FFF4B8', '#F6A019', '#5A2308'], at: [700, 380], rings: .08 },
      cuts: { pupa: `TF(960, 540, 1.45, pupa17(1, { dark: .6, win: 1, form: 1 }))` },
      layers: [{ cut: 'pupa', x: 540, y: -400, h: 1300, ...CUT }],
      words: [{ t: 'SECRET', x: 36, y: 330, size: 140, fill: WH, rot: -5, anchor: 'start' }, { t: 'STAGE?!', x: 42, y: 470, size: 140, fill: Y, rot: -5, anchor: 'start' }] } },

  // 5. Explored EP10 (sau/ep10): a dead grasshopper ("Gross? Actually, it's treasure!"), decomposers, a compost bin, back to the soil
  '5qYFvo33xVc': { short: 'Explored EP10: Compost Bin', eng: 'sau', ep: 'ep10',
    A: { // the pupil pokes the dead grasshopper with a stick in the school garden
      frames: { kid: { t: 5.2 } }, bg: { frame: 'kid', zoom: 1.35, cx: 1000, cy: 540 },
      words: [{ t: 'OR', x: 1250, y: 400, size: 110, fill: WH, rot: -3, anchor: 'end' }, { t: 'TREASURE?!', x: 1256, y: 530, size: 128, fill: Y, rot: -3, anchor: 'end' }] },
    B: { // the compost bin, lid off, glowing warm inside, with a mushroom, a worm and bacteria: the decomposers living inside
      bg: { c: ['#FFE08A', '#F07A1E', '#3A1206'], at: [760, 430], rays: .12 },
      cuts: { bin: `const B = qBin(g, {}); B.lid.remove(); el('ellipse', { cx: 0, cy: -282, rx: 96, ry: 18, fill: '#FFB347', opacity: .85 }, B.in); tf(B, 'translate(960 1000) scale(2.6)');
        const m = qMush(g); tf(m, 'translate(1130 330) scale(2.6)'); const m2 = qMush(g); tf(m2, 'translate(1010 340) scale(1.8)');
        const w = qWorm(g, 1); tf(w, 'translate(810 300) scale(1.6) rotate(-20)');
        [[700, 170, 1], [1260, 150, 0], [1340, 260, 1], [760, 90, 0]].forEach(([x, y, r]) => { const b = qBact(g, r, 1.6); tf(b, 'translate(' + x + ' ' + y + ')'); });` },
      layers: [{ cut: 'bin', x: 600, y: 40, h: 680, ...CUT }],
      words: [{ t: 'ALIVE?!', x: 30, y: 560, size: 160, fill: Y, rot: -5, anchor: 'start' }] } },

  // 6. P3 Explained EP16 Part 2 (explained2/ep16): the nymph's hard skin cannot stretch; it gets too tight, splits down the back, and the
  //    grasshopper wriggles out, leaving the empty skin
  ko6P2xv1LNE: { short: 'Grasshopper Left Its Skin (Part 2)', eng: 'ex', ep: 'ep16', arg: 2,
    A: { // Basil, wide-eyed, at the empty skin on a grass stem: who was in here?
      bg: { c: ['#E8D9FF', '#8B5CF6', '#2A0F5E'], at: [380, 470], rays: .14 },
      cuts: { skin: `'<path d="M300 860 Q900 800 1560 640" stroke="#6FBF4E" stroke-width="44" fill="none" stroke-linecap="round"/>' + TF(900, 790, 3.3, hopper16(1, { skin: true }), -10)` },
      layers: [{ cut: 'skin', x: -20, y: 330, w: 720, ...CUT }, right('basil_v2_surprised', { flip: true, x: 640, y: 90, h: 840 })],
      words: L2("WHO'S", 'MISSING?', { s1: 116, s2: 132 }) },
    B: { // the nymph itself, huge, and its old skin: "too tight!"
      bg: { c: ['#E6FFD0', '#2FB36B', '#0B3B2A'], at: [700, 420], rings: .07 },
      cuts: { hop: `TF(1100, 760, 4.0, hopper16(1, { feel: 0 })) + TF(420, 760, 2.4, hopper16(1, { skin: true }))` },
      layers: [{ cut: 'hop', x: 60, y: 250, w: 1180, ...CUT }],
      words: [{ t: 'TOO', x: 40, y: 190, size: 140, fill: WH, rot: -4, anchor: 'start' }, { t: 'TIGHT!', x: 390, y: 180, size: 170, fill: Y, rot: -4, anchor: 'start' }] } },

  // 7. Explored EP7 (sau/ep07): you are oxygen; after a run the pupil puffs ("Oxygen, please!"); a red blood cell carries you to the muscles
  dagUmrvt_eQ: { short: 'Explored EP7: You Are Oxygen!', eng: 'sau', ep: 'ep07',
    A: { // the pupil bent over and puffing after a run in PE
      frames: { kid: { t: 6 } }, bg: { frame: 'kid', zoom: 1.6, cx: 830, cy: 500 },
      words: [{ t: 'OXYGEN,', x: 36, y: 180, size: 104, fill: WH, rot: -3, anchor: 'start' }, { t: 'PLEASE!', x: 42, y: 310, size: 124, fill: Y, rot: -3, anchor: 'start' }] },
    B: { // oxygen (the episode's O2 with a face) riding a big red blood cell
      bg: { c: ['#9FE7FF', '#2F7DE1', '#101850'], at: [760, 430], rings: .08 },
      cuts: { rbc: `const r = o7RBC(g, 330); tf(r, 'translate(960 540)');`, o2: `const o = o7O2(g, 120); tf(o, 'translate(960 540) rotate(-8)');` },
      layers: [{ cut: 'rbc', x: 430, y: 250, w: 820, ...CUT }, { cut: 'o2', x: 560, y: 60, w: 520, line: '#fff', lw: 12, glow: INK }],
      words: [{ t: 'HOP', x: 40, y: 230, size: 160, fill: WH, rot: -5, anchor: 'start' }, { t: 'ON!', x: 60, y: 390, size: 170, fill: Y, rot: -5, anchor: 'start' }] } },

  // 8. P3 Explained EP16 Part 1 (explained2/ep16): Basil guesses "It has a long tail like me, so it must grow into a handsome lizard!";
  //    in fact two back legs grow, then two front legs, and it becomes a frog
  h47i3U0NjHg: { short: 'What Does a Tadpole Become? (Part 1)', eng: 'ex', ep: 'ep16', arg: 1,
    A: { // Basil, laughing, sure the tadpole will grow into a lizard like him
      bg: { c: ['#FFF7B0', '#FFC21F', '#B4400E'], at: [380, 480], rays: .15 },
      cuts: { tad: `'<ellipse cx="960" cy="560" rx="540" ry="300" fill="#5FB7C9"/><ellipse cx="900" cy="420" rx="360" ry="50" fill="#BDEBF5" opacity=".5"/>' + TF(1010, 590, 8.5, tadpole16(1, 0, { swim: false }), -6)` },
      layers: [{ cut: 'tad', x: -60, y: 320, w: 820, ...CUT }, right('basil_v2_laughing', { flip: true, x: 640, y: 80, h: 860 })],
      words: L2('LIKE', 'ME?!', { s1: 130, s2: 170 }) },
    B: { // one tadpole, huge, with its two new back legs
      bg: { c: ['#B8F3FF', '#1E88E5', '#0D1B4F'], at: [700, 420], rings: .07 },
      cuts: { tad: `TF(960, 540, 10, tadpole16(1, 1, { swim: false }), -8)` },
      layers: [{ cut: 'tad', x: 220, y: 170, w: 1040, ...CUT }],
      words: [{ t: 'LEGS?!', x: 40, y: 220, size: 180, fill: Y, rot: -5, anchor: 'start' }] } },

  // 9. P4 Explained EP7, Digestion Part 2 (explained2/p4ep07ex): the small intestine is long and narrow ("much longer than you are tall!");
  //    digested food is absorbed into the blood through its walls; the large intestine absorbs water
  LQUOXWfJK9E: { short: 'Digestion Part 2 (P4 EP7)', eng: 'ex', ep: 'p4ep07ex', arg: 1,
    A: { // Pip (goggles) beside a round window on the small intestine's wall: the tiny bits pass into the blood
      bg: { c: ['#FFE0C2', '#FF7A2E', '#6A1606'], at: [360, 470], rays: .14 },
      cuts: { pass: `'<defs><clipPath id="cz"><circle cx="960" cy="600" r="500"/></clipPath></defs><g clip-path="url(#cz)">' + TF(-480, -330, 1.5, shotAbsorb(LA("r106") + 1.4, { ab: LA("r106") - .3, bl: LA("r106"), wl: LA("r106") + 9, nochip: true, col: "#EFA595" })) + '</g>'`,
        pip: PIP_P4 },
      layers: [{ cut: 'pass', x: 10, y: 250, h: 470, ...CUT }, { cut: 'pip', x: 690, y: 60, h: 900, flip: true, ...BUD }],
      words: L2('INTO YOUR', 'BLOOD?!', { s1: 104, s2: 150 }) },
    B: { // the small intestine stretched out beside a child's outline: four of the child's heights (the episode's own shot, no numbers)
      bg: { c: ['#9FE7FF', '#2F86E6', '#0D2A6E'], at: [640, 520], rays: .1 },
      cuts: { st: `(() => { const Hc = 330, x0 = 300, yb = 1000, L = 4.2 * Hc; let tube = []; for (let i = 0; i <= 80; i++) { const f = i / 80; tube.push([x0 + 40 + f * L, yb - 30 + 10 * Math.sin(f * 30 + 2)]); }
        let s = TF(x0 - 120, yb, Hc / 980, bdSilhouette({}) + bdEyes({})) + '<path d="M' + (x0 - 250) + ' ' + yb + ' V' + (yb - Hc) + '" stroke="' + P.ink + '" stroke-width="8"/><path d="M' + (x0 - 268) + ' ' + yb + ' h36 M' + (x0 - 268) + ' ' + (yb - Hc) + ' h36" stroke="' + P.ink + '" stroke-width="8"/>';
        s += tubeD(plD(tube), 52, SI_COL, { edge: 10 });
        for (let k = 1; k <= 4; k++) { const xa = x0 + 40 + (k - 1) * Hc, xb = xa + Hc; s += '<path d="M' + (xa + 6) + ' ' + (yb - 96) + ' H' + (xb - 6) + ' M' + (xa + 6) + ' ' + (yb - 116) + ' v40 M' + (xb - 6) + ' ' + (yb - 116) + ' v40" stroke="' + P.ink + '" stroke-width="8" stroke-linecap="round"/>'; }
        return s; })()` },
      layers: [{ cut: 'st', x: 20, y: 330, w: 1240, line: '#fff', lw: 6 }],
      words: [{ t: 'LONGER', x: 1250, y: 150, size: 140, fill: Y, rot: -3, anchor: 'end' }, { t: 'THAN YOU?!', x: 1256, y: 280, size: 118, fill: WH, rot: -3, anchor: 'end' }] } },

  // 10. P3 Explained EP17 Part 2 (explained2/ep17): wrigglers in rainwater are mosquito larvae; each hangs upside down under the surface,
  //     "a little tube at its tail ... like a snorkel, to get air"
  'uGQSm6loK-Y': { short: "What's Wriggling in the Pail? (Part 2)", eng: 'ex', ep: 'ep17', arg: 2,
    A: { // Pip, squeamish, at a pail of rainwater full of wrigglers
      bg: { c: ['#E9FFB0', '#7CC21E', '#1F4A0E'], at: [380, 480], rays: .15 },
      cuts: { pail: `'<rect x="400" y="300" width="1100" height="700" rx="50" fill="#BFE7E0" stroke="#5B6B80" stroke-width="18"/><rect x="400" y="300" width="1100" height="120" rx="50" fill="#DDF3FF"/><path d="M410 420 H1490" stroke="#fff" stroke-width="14"/><g transform="translate(560 414) rotate(-20)">' + leaf15(110, 40, "#C9A84A", "#8A6A2A") + '</g>' + [[640, 0], [860, 1.3], [1080, 2.2], [1300, .7]].map(([x, ph]) => TF(x, 420, 1.9, wrig17(1, { wig: .3, ph, lean: 16 }))).join("")` },
      layers: [{ cut: 'pail', x: -30, y: 300, w: 760, ...CUT }, right('pip_squeamish', { flip: true, x: 640, y: 90, h: 820 })],
      words: L2('EWW!', 'WHAT?!', { s1: 130, s2: 160 }) },
    B: { // one wriggler, huge, hanging upside down from the surface by its breathing tube
      bg: { c: ['#C8FFF4', '#18B3A6', '#06303A'], at: [760, 300], rings: .06 },
      cuts: { wr: `TF(960, 120, 3.6, wrig17(1, { wig: .35, tube: 1, lean: 10 }))` },
      layers: [{ svg: `<rect x="0" y="0" width="1280" height="150" fill="#DDF7FF" opacity=".55"/><path d="M0 150 ${Array.from({ length: 33 }, () => 'q10 -9 20 0 t20 0').join(' ')}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>` },
        { cut: 'wr', x: 780, y: 70, h: 640, ...CUT }],
      words: [{ t: 'SNORKEL?!', x: 30, y: 470, size: 140, fill: Y, rot: -5, anchor: 'start' }] } },
};
