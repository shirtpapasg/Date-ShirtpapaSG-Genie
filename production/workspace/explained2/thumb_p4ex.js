// thumb_p4ex.js: the P4 "TheOneApp, Explained" thumbnails in the proven P3 v2 buddy style (THUMBNAIL_V2.md, "P4 Explained thumbnails").
//   NODE_PATH=$(npm root -g) node thumb_p4ex.js all | p4ep05ex [p4ep06ex ...]   writes p4epNNex/thumb_buddy.jpg (1280x720; thumb_ex.jpg is kept)
//   NODE_PATH=$(npm root -g) node thumb_p4ex.js sheet                            qa/thumb_p4ex_sheet.jpg: old thumb_ex.jpg vs new, 640 px + 320 px
// It reuses thumb_v2.js (make(): the cut-outs from the episode's own engine page, the burst, the sticker outline, the words, the tag).
// Nothing here uploads anything: putting a thumbnail on YouTube is a separate, deliberate step after the teacher's OK.
// Buddies: the P4 episodes use the v2 paintings of Momo and Basil (p4ep02/spr = characters/sprites/poses/*_v2_* at x.75), Basil's painted
// detective set (basil_det_*) only in P4 EP3, and Pip's plain painting with his P4 goggles (items_options.js option C), which the engine
// draws on the painting: so Pip is cut out of the episode's own page with buddy0() (the painting + goggles, nothing redrawn).
process.env.TMPDIR = '/dev/shm';   // scratch cut-outs in RAM, not on the (nearly full) disk
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const V2 = require('./thumb_v2.js');
const ROOT = __dirname, INK = '#1E1638';

// Pip as the episode draws him: the painting plus his goggles (item C), still, no shadow, no name tag, no rim light
const PIP = `buddy0("pip", 960, 1040, 680, -5, { pose: "surprised", keepPose: true, still: true, shadow: false, tag: false, notag: true, rim: false, nofx: true })`;
// the buddy at the left, as in every P3 v2 thumbnail
const BUD = { line: '#fff', lw: 9, glow: INK };
const buddy = (name) => name === 'pip' ? { cut: '_pip', x: -24, y: 128, h: 630, ...BUD } : { buddy: name, x: name.startsWith('basil') ? -40 : -30, y: 128, h: 630, ...BUD };
const W2 = (a, b, o = {}) => [{ t: a, x: 1250, y: o.y1 || 112, size: o.s1 || 116, fill: '#FFFFFF', rot: -3, anchor: 'end' }, { t: b, x: 1256, y: o.y2 || 240, size: o.s2 || 146, fill: '#FFD60A', rot: -3, anchor: 'end' }];

/* One entry per episode (EP15 added 30 Nov: Momo surprised, a lime burst, WHICH SHADOW?, the torch and the three objects, no shadows shown;
   EP16 added 30 Nov: Basil surprised, a coral burst, GIANT SHADOW?, the torch and Basil's tiny paw-shadow dragon on the lit wall;
   EP18 added 30 Nov: Momo surprised (plain painting), an orange-red burst, HOW HOT?, an iced and a warm bowl and a thermometer;
   EP19 added 30 Nov: Basil surprised (plain painting), a violet-purple burst, WHICH IS HOTTER?, the big mug and the small cup with heat lines and a ?;
   EP20 added 30 Nov: Pip surprised (plain painting, no goggles), an icy teal burst, DOES COLD FLOW?, a big ice cube on a paw and a ?;
   EP21 added 30 Nov: Momo surprised (plain painting), a lime burst, WHY PLASTIC?, a metal pot with its long plastic handle and a ?;
   EP22 added 30 Nov: Basil surprised (plain painting), a hot magenta burst, STUCK LID?, the kaya jar with its metal lid and a ?;
   EP1 (the new Explained P4 EP1) added 30 Nov: Momo surprised (plain painting), a cyan burst, EVERY PART?, her bike upside down with its chain off and a ?;
   EP2 (the new Explained P4 EP2) added 30 Nov: Pip surprised (plain painting, no goggles), a purple burst, WHERE'S ITS FOOD?, the basil plant with the biscuit in its soil and a ?;
   EP17 added 30 Nov: Pip surprised (goggles whole), a sky-blue burst, WHICH SHAPE?, the party hat in the torch beam, tip to the torch, a ? where
   its shadow would be: nothing of the answer):
   ep        the episode folder (its page.html draws the cuts: every drawing function of that episode is available; see its s3.js window.THUMB)
   buddy     a pose file in characters/sprites/poses/ without .png (basil_v2_surprised, momo_v2_surprised, basil_det_shocked) or 'pip'
   bg        the burst: { c: [centre, middle, edge], at: [x, y], rays }: a different colour from the episode before
   cuts      name -> SVG expression run in the episode page (world 1920x1080; the cut is clipped to that frame)
   layers    the subject cut-outs (back to front); the buddy is added on top
   words     1-3 words, a question that never gives the answer */
const P4 = {
  p4ep03ex: { buddy: 'basil_det_shocked',
    bg: { c: ['#FFF3A6', '#FFB21F', '#D9480F'], at: [860, 430], rays: .22 },
    cuts: { leaf: `TF(960, 540, 2.9, '<g transform="rotate(-14) translate(-150 0)">' + hibLeaf({ id: "th", glow: 1 }) + '</g>')` },
    layers: [{ cut: 'leaf', x: 470, y: 250, w: 730, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHOSE', 'LEAF?') },
  p4ep04ex: { buddy: 'pip',
    bg: { c: ['#EBD9FF', '#8B4DF0', '#3F1C96'], at: [860, 430], rays: .22 },
    cuts: { cactus: `TF(960, 1060, 1.55, cactusE4(0, { spineHi: .7 }))` },
    layers: [{ cut: 'cactus', x: 630, y: 262, h: 540, line: '#fff', lw: 8, glow: INK }],
    words: W2('CACTUS', 'LEAVES?!', { s1: 112, s2: 136 }) },
  p4ep05ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#D8F6FF', '#38B6FF', '#1B3FA0'], at: [860, 430], rays: .22 },
    cuts: { body: `TF(960, 2272, 2.3, bodyE5(1.3, { lit: { resp: 1, circ: 1, skel: .25, musc: .3, dig: 1 }, base: .2, flow: 1, food: 1 }))` },
    layers: [{ cut: 'body', x: 530, y: 252, h: 480, line: '#fff', lw: 8, glow: INK }],
    words: W2('HOW MANY', 'SYSTEMS?', { s1: 104, s2: 128, y1: 106, y2: 226 }) },
  p4ep06ex: { buddy: 'basil_v2_surprised',
    bg: { c: ['#FFE6F2', '#FF6FA8', '#7A1E5A'], at: [860, 430], rays: .22 },
    cuts: { side: `TF(1000, 1180, 1.5, sideE6(1.3, { lit: { mouth: .7, teeth: .6, saliva: .8, gullet: 1, stomach: 1 }, base: .6, open: 1 })) + TF(1000 + 1.5 * 250, 1180 - 1.5 * 476, .95, '<g transform="rotate(-8)">' + spoonE6(1) + '</g>')` },
    layers: [{ cut: 'side', x: 600, y: 240, h: 490, line: '#fff', lw: 8, glow: INK }],
    words: W2('STARTS', 'WHERE?') },
  p4ep07ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#EFFFD2', '#7CCB2E', '#1F5A1E'], at: [860, 430], rays: .22 },
    cuts: { gut: `'<defs><clipPath id="thz"><circle cx="1330" cy="560" r="470"/></clipPath></defs><circle cx="1330" cy="560" r="470" fill="#FFF1DA"/><g clip-path="url(#thz)">' + TF(1360, 500 + 2.5 * 520, 2.5, frontE7(1.3, { lit: { small: 1, large: .8, stomach: .3 }, base: .7, food: .4 })) + '</g>'` },
    layers: [{ cut: 'gut', x: 570, y: 244, h: 470, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHERE', 'NEXT?') },
  p4ep08ex: { buddy: 'pip',
    bg: { c: ['#FFF27A', '#FF9A1F', '#D9480F'], at: [860, 430], rays: .22 },
    cuts: { tank: `TF(960, 1000, 1.25, tankE8(1.3, { cup: true, airLit: .55, stand: false }))` },
    layers: [{ cut: 'tank', x: 545, y: 266, h: 458, line: '#fff', lw: 8, glow: INK }],
    words: W2('IS AIR', 'MATTER?', { s2: 140 }) },
  p4ep09ex: { buddy: 'basil_v2_surprised',
    bg: { c: ['#FFE1E1', '#FF3B3B', '#7A0F1C'], at: [860, 430], rays: .22 },
    cuts: { syr: `syrHand(1.3, 1000, 380, 1.2, 0) + syrHand(1.3, 1000, 720, 1.2, 0, { water: true })` },
    layers: [{ cut: 'syr', x: 520, y: 300, w: 740, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH ONE', 'SQUASHES?', { s1: 108, s2: 128 }) },
  p4ep10ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#D9FFF6', '#1FC9B0', '#0B4F57'], at: [860, 430], rays: .22 },
    cuts: { rig: `TF(880, 980, 1.25, rigE10(1.3, { read: "?", soft: .3, pumpX: 430 }))` },
    layers: [{ cut: 'rig', x: 480, y: 300, w: 600, line: '#fff', lw: 8, glow: INK }],
    words: W2('CAN YOU', 'WEIGH AIR?', { s1: 112, s2: 132 }) },
  p4ep11ex: { buddy: 'pip',
    bg: { c: ['#D8F6FF', '#38B6FF', '#1B3FA0'], at: [860, 430], rays: .22 },
    cuts: { cyl: `TF(960, 1075, 1.55, cylE11(1.3, { v: 50, rock: { y: -430 }, strTop: -700 }))` },
    layers: [{ cut: 'cyl', x: 640, y: 236, h: 476, line: '#fff', lw: 8, glow: INK }],
    words: W2('HOW MUCH', 'SPACE?', { s1: 116, s2: 150 }) },
  p4ep12ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#FFE0F6', '#E8259B', '#5E0B4A'], at: [860, 430], rays: .22 },
    cuts: { pair: `TF(600, 960, 1.05, ebalE10(1.3, { read: "50", on: ballP(1.3, { r: 92 }) })) + TF(1330, 960, 1.05, ebalE10(1.3, { read: "?", on: pancakeP(1.3, { r: 92, id: "th" }) }))` },
    layers: [{ cut: 'pair', x: 470, y: 330, w: 770, line: '#fff', lw: 8, glow: INK }],
    words: W2('SAME', 'MASS?', { s1: 124, s2: 160 }) },
  p4ep13ex: { buddy: 'basil_v2_surprised',
    bg: { c: ['#FFF6C2', '#FFB000', '#A8430A'], at: [860, 430], rays: .22 },
    cuts: { pair: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#16205A"/>' + TF(0, 0, 1, moonP(190)) + TF(640, 120, 1.25, '<g transform="rotate(-8)">' + leafP(460) + '</g>') + TF(650, 30, 1.0, fireflyP(1.3, { lit: 1 })))` },
    layers: [{ cut: 'pair', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('OWN', 'LIGHT?', { s1: 124, s2: 160 }) },
  p4ep14ex: { buddy: 'pip',
    bg: { c: ['#F1E2FF', '#9B4DFF', '#3A0E7A'], at: [860, 430], rays: .22 },
    cuts: { pair: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#16205A"/>' + TF(60, 300, 1.55, bookP(1.3)) + TF(700, -10, 1.75, eyeP(1.3, { look: -30, ph: 2 })) + T(390, 40, '?', 240, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'pair', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('SEE', 'HOW?', { s1: 130, s2: 170 }) },
  p4ep15ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#F4FFD9', '#8BD62A', '#2F6B0E'], at: [860, 430], rays: .22 },
    cuts: { trio: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#232A5A"/><ellipse cx="330" cy="-40" rx="640" ry="300" fill="url(#e15Spot)"/><path d="M-130 40 L1000 -250 L1000 330 L-130 80Z" fill="#FFF3C0" opacity=".22"/>' + TF(-290, 60, 1.05, torchP(1.3, { on: 1 })) + TF(90, 300, .66, boardP(1.3, "wood")) + TF(380, 300, .66, boardP(1.3, "paper")) + TF(670, 300, .66, boardP(1.3, "glass")) + T(380, -110, '?', 230, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'trio', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH', 'SHADOW?', { s1: 122, s2: 140 }) },
  p4ep16ex: { buddy: 'basil_v2_surprised',
    bg: { c: ['#FFE6DC', '#FF5A36', '#8A1A0E'], at: [860, 430], rays: .22 },
    cuts: { wall: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#232A5A"/><ellipse cx="520" cy="0" rx="430" ry="290" fill="url(#e15Spot)"/><path d="M-160 40 L1000 -250 L1000 330 L-160 80Z" fill="#FFF3C0" opacity=".16"/><clipPath id="thw16"><ellipse cx="520" cy="0" rx="410" ry="270"/></clipPath><g clip-path="url(#thw16)">' + TF(540, 10, .3, shDragon(1.3, SHC, .5)) + '</g>' + TF(-300, 60, 1.05, torchP(1.3, { on: 1 })) + T(150, -120, '?', 220, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'wall', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('GIANT', 'SHADOW?', { s1: 124, s2: 140 }) },
  p4ep17ex: { buddy: 'pip',
    bg: { c: ['#E0F4FF', '#3BA9F5', '#123E8C'], at: [860, 430], rays: .22 },
    cuts: { hat: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#232A5A"/><ellipse cx="560" cy="0" rx="420" ry="290" fill="url(#e15Spot)"/><path d="M-160 40 L1000 -250 L1000 330 L-160 80Z" fill="#FFF3C0" opacity=".18"/>' + TF(-300, 60, 1.05, torchP(1.3, { on: 1 })) + hatP(1.3, coneG([300, 40, 0], [-1, -.12, -.5], 150, 330), {}) + T(820, 110, '?', 340, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'hat', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH', 'SHAPE?', { s1: 124, s2: 150 }) },
  // EP18 added 30 Nov: Momo surprised (momo_v2_surprised: her plain orange painting, = p4ep02/spr/momo_surprised; the buddies wear no items), a warm orange-red burst (EP17 sky-blue), HOW HOT?,
  // an ICED bowl and a WARM bowl with a laboratory thermometer between them: nothing of the answer (one warm, one cool)
  p4ep18ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#FFF0D6', '#FF6A1A', '#9A2208'], at: [860, 430], rays: .22 },
    cuts: { bowls: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#23305E"/>' + bowlAt(1.3, -90, 280, 1.2, { kind: "iced", tag: "ICED", tagX: 0 }) + bowlAt(1.3, 640, 280, 1.2, { kind: "warm", tag: "WARM", tagX: 0 }) + TF(275, 250, .62, thermoE18(1.3, { T: 30, numSize: 24 })) + T(940, -40, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'bowls', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('HOW', 'HOT?', { s1: 130, s2: 170 }) },
  // EP19 added 30 Nov: Basil surprised (basil_v2_surprised: his plain painting, no items), a violet-purple burst (EP18 orange-red), WHICH IS
  // HOTTER?, the big mug and the small cup of cocoa with wiggly heat lines (as in the video; no steam) and a ?: nothing of the answer (the same)
  p4ep19ex: { buddy: 'basil_v2_surprised',
    bg: { c: ['#F3E6FF', '#9B4DFF', '#3A0F8C'], at: [860, 430], rays: .22 },
    cuts: { cups: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#2A1F5E"/>' + heatOut19(1.3, -40, -40, [-150, -115, -80, -45, -15], 190, 330, { w: 16, amp: 16 }) + heatOut19(1.3, 640, 90, [-150, -115, -80, -45, -15], 130, 250, { w: 14, amp: 14 }) + vesAt(mugE19(1.3), -40, 290, 1.45) + vesAt(cupE19(1.3, { hs: -1 }), 640, 290, 1.45) + T(320, 40, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'cups', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH IS', 'HOTTER?', { s1: 118, s2: 160 }) },
  // EP20 added 30 Nov: Pip surprised (his plain painting: noitems.js, no goggles), an icy teal burst (EP19 violet-purple), DOES COLD FLOW?, a big ice
  // cube held in Basil's paw (the episode's paw, palm up), drops falling, and a ?: no heat lines and no arrows, so nothing of the answer
  p4ep20ex: { buddy: 'pip',
    bg: { c: ['#E3FFFC', '#19C3C8', '#0B4F66'], at: [860, 430], rays: .22 },
    cuts: { ice: `TF(620, 540, 1, '<defs><clipPath id="th20c"><rect x="-430" y="-330" width="1460" height="660" rx="60"/></clipPath></defs><rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#163A5E"/><g clip-path="url(#th20c)">' + TF(330, 180, 1.05, pawUp20()) + TF(342, 180 - 160, 1, iceCube20(1.3, 310)) + TF(330, 180, 1.05, pawUp20({ front: 1 })) + drop20(250, 270, 20) + drop20(420, 300, 16) + '</g>' + T(820, 40, '?', 320, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'ice', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('DOES COLD', 'FLOW?', { s1: 112, s2: 170 }) },
  // EP21 added 30 Nov: Momo surprised (momo_v2_surprised: her plain orange painting, no items), a lime burst (EP20 icy teal), WHY PLASTIC?, a metal pot
  // with its long plastic handle close up (no flame, no heat lines) and a ?: nothing of the answer
  p4ep21ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#F6FFD9', '#8CD42A', '#2C6A10'], at: [860, 430], rays: .22 },
    cuts: { pot: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#22304F"/>' + TF(20, 280, 1.35, potStove21(1.3, { flame: false })) + T(560, -110, '?', 260, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'pot', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHY', 'PLASTIC?', { s1: 140, s2: 150 }) },
  // EP22 added 30 Nov: Basil surprised (basil_v2_surprised: his plain painting, no items), a hot magenta burst (EP21 lime), STUCK LID?, the kaya
  // jar close up with its metal lid on (no water, no heat lines, no arrows) and a ?: nothing of the answer
  p4ep22ex: { buddy: 'basil_v2_surprised',
    bg: { c: ['#FFE3F6', '#F0289A', '#6E0A4A'], at: [860, 430], rays: .22 },
    cuts: { jar: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#3A1F4F"/>' + TF(330, 320, 2.25, jarE22(1.3, {})) + T(800, 0, '?', 320, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'jar', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('STUCK', 'LID?', { s1: 140, s2: 176 }) },
  // EP1 added 30 Nov (the new Explained P4 EP1, the systems opener): Momo surprised (momo_v2_surprised: her plain orange painting, no scarf), a cyan
  // burst (3B, the next in the playlists, is Basil on orange; EP22 Basil on hot magenta), EVERY PART?, Momo's bike upside down on its mat with its
  // chain hanging loose off the gears, and a ?: nothing of the answer (no wheel spinning, no motion lines)
  p4ep01ex: { buddy: 'momo_v2_surprised',
    bg: { c: ['#E0FBFF', '#1FC8E8', '#0B5A7A'], at: [860, 430], rays: .22 },
    cuts: { bike: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#EAF6FF"/>' + TF(280, 270, 1.4, matE01(900) + bikeUD01(1.3, { chain: 0 })) + T(880, 40, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'bike', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('EVERY', 'PART?', { s1: 140, s2: 176 }) },
  // EP2 added 30 Nov (the new Explained P4 EP2, the plant system): Pip surprised (his plain painting from the episode's page: no goggles), a
  // saturated purple burst (EP1 before it is Momo on cyan, 3B after it Basil on orange), WHERE'S ITS FOOD?, the potted sweet basil plant with
  // the biscuit pressed into its soil, and a ?: nothing of the answer (no light, no leaf glow)
  p4ep02ex: { buddy: 'pip',
    bg: { c: ['#F3E4FF', '#9B3DF0', '#3E0E7A'], at: [860, 430], rays: .22 },
    cuts: { plant: `TF(620, 540, 1, '<rect x="-200" y="-300" width="1000" height="600" rx="60" fill="#FFF3DC"/>' + TF(250, 285, .8, potPlant02(1.3, { biscuit: [-96, 1.55] })) + T(640, 60, '?', 260, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'plant', x: 480, y: 262, w: 740, line: '#fff', lw: 8, glow: INK }],
    words: W2("WHERE'S", 'ITS FOOD?', { s1: 136, s2: 150 }) },
  // P5 EP1 added 30 Nov (the new Explained P5 EP1, reproduction; chip 'P5'): Basil surprised (basil_v2_surprised: his plain painting, no items),
  // a saturated orange burst (the video before it in both playlists, the old P5 "Why Does Ice Stay At 0 °C" Lfl_1J8Wgjo, has no buddy and a
  // grey-lavender picture), MORE GUPPIES?, the class guppy tank with a thick cloud of fish food on the water and a ?: nothing of the answer
  // (no newborns, no parents)
  p5ep01ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#FFF0D6', '#FF8A1F', '#9A3A06'], at: [860, 430], rays: .22 },
    cuts: { tank: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/>' + TF(300, 300, 2.0, tank51(1.3, { flakes: 1 })) + T(860, 40, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'tank', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('MORE', 'GUPPIES?', { s1: 150, s2: 150 }) },
  // P5 EP3 added 1 Dec (the new Explained P5 EP3, flower parts and pollination; chip 'P5'): Momo surprised (momo_v2_surprised: her plain orange
  // painting, no items), a saturated lime burst (P5 EP1 before it is Basil on orange; P5 EP2 will be Pip on teal), WHAT JOB?, the honeybee dusted
  // with pollen on a pink lily and a ?: nothing of the answer (no arrow, no stigma close-up, no word "pollination")
  p5ep03ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#F6FFD9', '#8CD42A', '#2C6A10'], at: [860, 430], rays: .22 },
    cuts: { bee: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#E4F5FF"/>' + TF(200, 120, .68, lily53(1.3, { stem: false, dust: 1 })) + TF(330, -40, 1.75, bee53(1.3, { legs: "land", dust: 14, dustR: 9 }), -8) + T(880, 40, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'bee', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHAT', 'JOB?', { s1: 150, s2: 170 }) },
  // P5 EP4 added 1 Dec (the new Explained P5 EP4, fertilisation in plants; chip 'P5'): Basil surprised (basil_v2_surprised: his plain painting,
  // no items), a saturated magenta burst (P5 EP3 before it is Momo on lime), SEEDS FIRST? (Basil's wrong idea as a question), a white chilli
  // flower on its branch, the little SEEDS bag and a ?: nothing of the answer (no fruit, no withering, no cells)
  p5ep04ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#FFE3F6', '#E8249A', '#650A48'], at: [860, 430], rays: .22 },
    cuts: { flower: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/>' + '<path d="M-420 -250 Q100 -300 560 -230" stroke="#3E7A2A" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-420 -250 Q100 -300 560 -230" stroke="#6FB04A" stroke-width="24" fill="none" stroke-linecap="round"/>' + TF(-250, -268, 2.4, leaf54(120), 25) + TF(430, -236, 2.2, leaf54(110), -30) + '<path d="M180 -262 Q220 -240 210 -200" stroke="#4E8A35" stroke-width="16" fill="none" stroke-linecap="round"/>' + TF(210, -200, 4.6, flowerHang54(1.3, { grains: 3 })) + TF(660, 70, 1.5, seedsBag54(), 6) + T(900, 40, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'flower', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('SEEDS', 'FIRST?', { s1: 150, s2: 160 }) },
  // P5 EP2 added 1 Dec (the new Explained P5 EP2, human reproduction; chip 'P5'): Pip surprised (his plain painting, no goggles: the page's
  // noitems.js), a saturated teal burst (P5 EP1 before it is Basil on orange; P5 EP3 after it is Momo on lime), WILL THEY HATCH? (the pick's
  // question, never the answer), Pip's tray of shop eggs under the warm desk lamp and a ?: nothing from the human diagrams
  p5ep02ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#DDFBF6', '#14B8A6', '#0B4F4A'], at: [860, 430], rays: .22 },
    cuts: { eggs: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/>' + TF(-60, 300, 1.5, lamp52(1.3, { on: 1 })) + TF(450, 310, 1.8, tray52(1.3, { warm: 1 })) + T(960, 20, '?', 280, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'eggs', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WILL THEY', 'HATCH?', { s1: 128, s2: 170 }) },
  // P5 EP5 added 1 Dec (the new Explained P5 EP5, seed dispersal; chip 'P5'): Pip big and surprised (his plain painting, no goggles: the page's
  // noitems.js), a saturated SKY-BLUE burst (P5 EP4 before it is Basil on magenta), WHO PLANTED IT? (never the answer), the subject: a young
  // berry tree sprouting alone on the lawn, a winged angsana fruit spinning in, a few red berries and a ? (p5ep05ex/p5e05art.js)
  p5ep05ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#E3F6FF', '#1E9BF0', '#0A3A78'], at: [860, 430], rays: .22 },
    cuts: { sprout: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#DDF3FF"/><path d="M-430 120 Q300 60 1030 120 V270 Q1030 330 970 330 H-370 Q-430 330 -430 270Z" fill="#7CC44E"/>' + TF(300, 150, 3.6, seedling55(1.3)) + TF(700, -150, 1, angsanaFruit55(110, { sx: .8, rot: 25 })) + TF(-200, -60, 1.8, berries55(1)) + T(900, 60, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'sprout', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHO', 'PLANTED IT?', { s1: 150, s2: 140 }) },
  // P5 EP6 added 1 Dec (the new Explained P5 EP6, germination; chip 'P5'): Momo big and surprised (momo_v2_surprised: her plain orange
  // painting, no items), a saturated GOLDEN-YELLOW burst (P5 EP5 before it is Pip on sky blue), IN THE DARK? (the question, never the answer),
  // the subject: two plates of green bean seeds, one on damp cotton wool inside a dark cupboard, one on dry cotton wool in the sun, no sprouts
  // shown, and a ? (p5ep06ex/p5e06art.js)
  p5ep06ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#FFF8D6', '#FFC400', '#8A5200'], at: [860, 430], rays: .22 },
    cuts: { plates: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/><rect x="-380" y="-290" width="640" height="580" rx="24" fill="#1E1A33" stroke="#7E8C9A" stroke-width="16"/><rect x="-370" y="120" width="620" height="20" fill="#4A4468"/>' + TF(-60, 100, 1.35, plate56(0, { wet: 1 })) + '<circle cx="860" cy="-200" r="70" fill="#FFE36A"/>' + TF(600, 160, 1.35, plate56(0, { wet: 0 })) + T(960, 40, '?', 280, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'plates', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('IN THE', 'DARK?', { s1: 124, y1: 132, s2: 176, y2: 262 }) },
  // P5 EP7 added 3 Dec (the new Explained P5 EP7, the four processes and spores; chip 'P5'): Basil big and surprised (basil_v2_surprised: his
  // plain painting, no items), a saturated VIOLET burst (P5 EP6 before it is Momo on golden yellow), WHAT COMES FIRST? (the question, never the
  // answer), the subject: a cluster of tiny mango flowers on its branch and a ripe mango, a ? between them, nothing of the four processes shown
  // (p5ep07ex/p5e07art.js)
  p5ep07ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#F1E6FF', '#8B2BE2', '#3A0A6E'], at: [860, 430], rays: .22 },
    cuts: { mango: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/><path d="M-420 250 Q-60 200 320 270" stroke="#5E4634" stroke-width="40" fill="none" stroke-linecap="round"/>' + TF(-330, 238, 2.0, leaf57(150, "#2F6E2C"), 30) + TF(150, 250, 2.0, leaf57(140, "#3E8A36"), 20) + TF(-80, 222, 2.5, panicle57(0, 1, {})) + TF(760, -120, 1, mango57(330, 1, { stalk: 40 }), 10) + T(330, 140, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'mango', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHAT COMES', 'FIRST?', { s1: 118, s2: 176 }) },
  // P5 EP8 added 3 Dec (the new Explained P5 EP8, a new plant moves in; chip 'P5'): Pip big and surprised (his plain painting, no goggles: the
  // page's noitems.js), a saturated CORAL-RED burst (P5 EP7 before it is Basil on violet), WHERE DID THEY GO? (the question, never the answer),
  // the subject: Pip's small pot crammed with seedlings, a leafy plant C with its dark berries looming beside it, and a ? (p5ep08ex/p5e08art.js)
  p5ep08ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#FFE8E0', '#FF4D3A', '#7A1408'], at: [860, 430], rays: .22 },
    cuts: { pot: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/><rect x="-430" y="170" width="1460" height="160" rx="0" fill="#E6D3B0"/>' + TF(80, 260, 1.55, crowdPot58(0, {})) + TF(620, 270, 1.05, plantC58(0, 1, {})) + T(960, 60, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'pot', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHERE DID', 'THEY GO?', { s1: 128, s2: 156 }) },
  // P5 EP9 added 3 Dec (the new Explained P5 EP9, melting, freezing and boiling; chip 'P5'): Momo big and surprised (momo_v2_surprised: her
  // plain orange painting, no items), a saturated ICY-BLUE burst (P5 EP8 before it is Pip on coral red), WON'T BUDGE? (the question, never the
  // answer), the subject: Pip's party jug of water with ice cubes still floating and the lab thermometer in it, its reading hidden by a "?" tag,
  // and a big ? (p5ep09ex/p5e09art.js; jugAt in p5ep09ex/s1.js)
  p5ep09ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#E6FAFF', '#22B8F0', '#06407A'], at: [860, 430], rays: .22 },
    cuts: { jug: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/><rect x="-430" y="200" width="1460" height="130" fill="#F7D3E2"/>' + jugAt(0, 260, 300, 1.55, { hide: true, ice: 4 }) + T(860, 60, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'jug', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2("WON'T IT", 'BUDGE?', { s1: 128, s2: 176 }) },
  // P5 EP10 added 3 Dec (the new Explained P5 EP10, condensation; chip 'P5'): Basil big and surprised (basil_v2_surprised: his plain
  // painting, no items), a saturated MINT-GREEN burst (P5 EP9 before it is Momo on icy blue), WHERE FROM? (the question, never the answer),
  // the subject: the cold steel bottle FROM THE FRIDGE beaded with droplets on a kopitiam marble table, and a big ? (p5ep10ex/p5e10art.js)
  p5ep10ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#E6FFF4', '#19CF8F', '#04563F'], at: [860, 430], rays: .22 },
    cuts: { bottle: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#EAF6FF"/><rect x="-430" y="200" width="1460" height="130" fill="#ECE8E2"/><path d="M-430 200 H1030" stroke="#C9C2B8" stroke-width="8"/>' + TF(300, 296, 1.62, bottle510(0, { tag: 1, frost: 1, drops: 1 })) + [[250, -150, 22], [345, -60, 19], [232, 30, 24], [352, 120, 21], [268, 210, 19], [330, -200, 17]].map(([x, y, r]) => drop510(x, y, r)).join('') + T(860, 60, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'bottle', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHERE', 'FROM?', { s1: 150, s2: 176 }) },
  // P5 EP11 added 3 Dec (the new Explained P5 EP11, evaporation; chip 'P5'): Pip big and surprised (his plain painting, no goggles: the page's
  // noitems.js), a saturated HOT-PINK burst (P5 EP10 before it is Basil on mint green), WHERE DID IT GO? (the question, never the answer:
  // nothing about spreading out, wind or heat), the subject: Basil's wet towel rolled up into a tower on its stool, dripping (his wrong idea, never the answer), a wet school shirt on
  // a bamboo pole beside it, and a big ?
  // (p5ep11ex/p5e11art.js)
  p5ep11ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#FFE6F4', '#FF2E93', '#7A0640'], at: [860, 430], rays: .22 },
    cuts: { towel: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF3DC"/>' + TF(130, 310, .95, stool511() + TF(0, -250, 1, towelTower511(0.4, { puddle: .9 })) + fallDrop511(-112, -246, 230, .35, 10) + fallDrop511(108, -246, 230, .7, 10)) + '<path d="M420 -300 H760" stroke="#A98A4A" stroke-width="22" stroke-linecap="round"/>' + TF(590, -290, .85, shirt511(0.4, { wet: 1 })) + T(880, 60, '?', 300, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'towel', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHERE DID', 'IT GO?', { s1: 128, s2: 176 }) },
  // P5 EP12 added 3 Dec (the new Explained P5 EP12, the water cycle; chip 'P5'): Momo big and surprised (momo_v2_surprised: her plain
  // painting, no items), a saturated SUNSET-ORANGE burst (P5 EP11 before it is Pip on hot pink), WHERE WAS IT? (the question, never the answer:
  // nothing about evaporation, clouds or the sea), the subject: a grey rain cloud with rain falling and one big clear raindrop with its glint
  // under it, and a big ? (p5ep12ex/p5e12art.js)
  p5ep12ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#FFF0DC', '#FF7A1A', '#7A2E04'], at: [860, 430], rays: .22 },
    cuts: { drop: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#DDF0FC"/>' + [...Array(11)].map((_, i) => '<path d="M' + (-90 + i * 52) + ' ' + (-10 + (i % 3) * 46) + ' l-16 60" stroke="#3E83B5" stroke-width="11" stroke-linecap="round"/>').join('') + cloud512(0, 170, -120, 320, { grey: 1 }) + bigDrop512(170, 168, 150) + T(760, 100, '?', 380, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'drop', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHERE', 'WAS IT?', { s1: 150, s2: 168 }) },
  // P5 EP13 added 3 Dec (the new Explained P5 EP13, water for life: conserve water, water pollution; chip 'P5'): Basil big and surprised
  // (basil_v2_surprised: his plain painting, no items), a saturated TURQUOISE burst (P5 EP12 before it is Momo on sunset orange), DOES IT
  // MATTER? (the question, never the answer: no litres, no 'save'), the subject: a washroom basin with its tap running full, and a big ?
  // (p5ep13ex/p5e13art.js)
  p5ep13ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#E0FFFB', '#00C9BC', '#024F4A'], at: [860, 430], rays: .22 },
    cuts: { tap: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#E8F6FB"/><rect x="-430" y="150" width="1460" height="180" fill="#DCE3EA"/><path d="M-430 150 H1030" stroke="#AEB9C4" stroke-width="8"/>' + TF(280, 250, 2.1, sink513(0.4, { run: 1, swirl: 1 })) + T(880, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'tap', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('DOES IT', 'MATTER?', { s1: 140, s2: 168 }) },
  // P5 EP14 added 3 Dec (the new Explained P5 EP14, plant transport: water-carrying tubes; chip 'P5'): Pip big and surprised (his plain
  // painting, no goggles: the page's noitems.js), a saturated LIME-GREEN burst (P5 EP13 before it is Basil on turquoise), HOW DOES IT CLIMB?
  // (the question, never the answer: nothing about tubes), the subject: a celery stalk standing in a glass of blue water (its leaves still
  // plain green), and a big ? (p5ep14ex/p5e14art.js)
  p5ep14ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#F4FFE0', '#7BE01A', '#2E5A04'], at: [860, 430], rays: .22 },
    cuts: { celery: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#F3FAEC"/><rect x="-430" y="170" width="1460" height="160" fill="#E6D3B4"/><path d="M-430 170 H1030" stroke="#B89A6E" stroke-width="8"/>' + TF(280, 200, 1.3, celeryGlass514(0, { col: "blue", h: 270 })) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'celery', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('HOW DOES', 'IT CLIMB?', { s1: 132, s2: 168 }) },
  // P5 EP15 added 3 Dec (the new Explained P5 EP15, plant transport: food-carrying tubes; chip 'P5'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated GOLDEN-YELLOW burst (P5 EP14 before it is Pip on lime green), WHY SO BIG?
  // (the question, never the answer: nothing about food or tubes), the subject: a young starfruit branch with a thin ring of bark removed near
  // its foot (the pale wood shows) and one big starfruit hanging above the ring, and a big ? (p5ep15ex/p5e15art.js)
  p5ep15ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#FFFBE0', '#FFC400', '#7A5600'], at: [860, 430], rays: .22 },
    cuts: { branch: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#EAF6FF"/><rect x="-430" y="250" width="1460" height="80" fill="#7CC45E"/><path d="M-430 250 H1030" stroke="#4FA23A" stroke-width="8"/>' + TF(300, 262, .86, '<path d="M-26 0 C-24 -220 -16 -420 -12 -560 L12 -560 C16 -420 24 -220 26 0Z" fill="url(#e515Bark)" stroke="#5A361C" stroke-width="5"/><path d="M0 -440 Q84 -456 154 -420" stroke="#7A4A2A" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-26 -96 L26 -96 L25 -144 L-25 -144Z" fill="url(#e515Wood)" stroke="#8A5A30" stroke-width="3"/>' + [...Array(16)].map((_, i) => leaf515((i % 2 ? 1 : -1) * (10 + 6 * (i % 3)), -560 + i * 14, (i % 2 ? -40 : -140) - 10 * (i % 3), 1.15, i % 3 ? 'url(#e515Leaf)' : '#6CC24A')).join('') + TF(154, -422, 1, starfruit515(220, {}))) + T(820, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'branch', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHY', 'SO BIG?', { s1: 150, s2: 176 }) },
  // P5 EP16 added 3 Dec (the new Explained P5 EP16, the respiratory system and what most of the air is; chip 'P5'): Basil big and surprised
  // (basil_v2_surprised: his plain painting, no items), a saturated CORAL-RED burst (P5 EP15 before it is Momo on golden yellow), WHAT'S INSIDE?
  // (the question, never the answer: no gas named), the subject: a clear glass jar with its lid screwed on, nothing drawn inside and no label,
  // standing on a table edge, and a big ? (p5ep16ex/p5e16art.js)
  p5ep16ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#FFE8E0', '#FF4D3A', '#7A1408'], at: [860, 430], rays: .22 },
    cuts: { jar: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#EAF6FF"/><rect x="-430" y="230" width="1460" height="100" fill="#C98A52"/><path d="M-430 230 H1030" stroke="#8A5A30" stroke-width="10"/>' + TF(300, 236, 1, jar516(0.4, 380, {})) + T(800, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'jar', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHAT\'S', 'INSIDE?', { s1: 140, s2: 168 }) },
  // P5 EP17 added 3 Dec (the new Explained P5 EP17, inhaled and exhaled air; chip 'P5'): Pip big and surprised (his plain painting, no items:
  // the page's noitems.js), a saturated VIOLET burst (P5 EP16 before it is Basil on coral red), WHAT'S IN IT? (the question, never the answer:
  // no gas named), the subject: a red party balloon half blown up, its neck pinched, on a pale party-pink panel with a strip of bunting, and a
  // big ? (p5ep17ex/p5e17art.js). Fix 12 Dec: the balloon HANGS from the bunting string (a mouth-blown balloon does not float)
  p5ep17ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#F3E8FF', '#8B3DFF', '#2E0A6A'], at: [860, 430], rays: .22 },
    cuts: { balloon: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF0F4"/>' + bunting517(-430, 1030, -300, 30, 14, 1) + '<path d="M300 -292 V-196" stroke="#7E7E88" stroke-width="5"/>' + TF(300, -200, 1.7, balloon517(0.4, 120, BAL517[0], { half: 1, hang: 1 })) + T(820, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'balloon', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHAT\'S', 'IN IT?', { s1: 140, s2: 176 }) },
  // P5 EP18 added 3 Dec (the new Explained P5 EP18, plants, fish and humans: tiny openings, gills, lungs; chip 'P5'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated DEEP OCEAN BLUE burst (P5 EP17 before it is Pip on violet), BREATHE
  // UNDERWATER? (two question words, never the answer: no gills, no oxygen named), the subject: one goldfish in a round goldfish bowl on a
  // kitchen counter, and a big ? (p5ep18ex/p5e18art.js)
  p5ep18ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#DDF3FF', '#0A64D8', '#03214F'], at: [860, 430], rays: .22 },
    cuts: { bowl: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#EAF6FF"/><rect x="-430" y="236" width="1460" height="94" fill="#D9B98E"/><path d="M-430 236 H1030" stroke="#A07A50" stroke-width="10"/>' + TF(300, 250, 1, bowl518(0.4, 260, { n: 0 })) + TF(300, -10, .56, goldfish518(0.4, { open: .6 })) + T(830, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'bowl', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('BREATHE', 'UNDERWATER?', { s1: 150, s2: 124 }) },
  // P5 EP19 added 3 Dec (the new Explained P5 EP19, the circulatory system: heart, blood vessels, blood; chip 'P5'): Basil big and surprised
  // (basil_v2_surprised: his plain painting, no items), a saturated BRIGHT TANGERINE ORANGE burst (P5 EP18 before it is Momo on deep ocean
  // blue), WHAT'S IT PUMPING? (the question, never the answer: nothing it carries named), the subject: a cartoon heart, the ORGAN (maroon,
  // fist-sized, its blood vessels on top: never a love-heart symbol), on a pale pink panel, and a big ? (p5ep19ex/p5e19art.js)
  p5ep19ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#FFF0DC', '#FF8A00', '#7A3200'], at: [860, 430], rays: .22 },
    cuts: { heart: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF0F3"/>' + TF(300, 40, 1.55, heart519(0.4, 1, { still: 1 })) + T(830, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'heart', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHAT\'S IT', 'PUMPING?', { s1: 136, s2: 150 }) },
  // P5 EP20 added 3 Dec (the new Explained P5 EP20, transport in plants and humans: separate tubes, a pump; chip 'P5'): Pip big and surprised
  // (his plain painting, no items: the page's noitems.js), a saturated HOT MAGENTA PINK burst (P5 EP19 before it is Basil on tangerine),
  // A TREE HEART? (the question, never the answer: no pump shown or named), the subject: a tall tembusu tree on a sky-and-grass panel with a
  // toy stethoscope pressed to its trunk, and a big ? (p5ep20ex/p5e20art.js)
  p5ep20ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#FFE6F4', '#FF1F8E', '#6A0638'], at: [860, 430], rays: .22 },
    cuts: { tree: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#D6ECFF"/><rect x="-430" y="250" width="1460" height="80" fill="#7CC45E"/><path d="M-430 250 H1030" stroke="#4FA23A" stroke-width="8"/>' + TF(340, 300, 1, tembusu520(0.4, { H: 560 })) + TF(272, 150, .9, stethAlone520(1)) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'tree', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('A TREE', 'HEART?', { s1: 150, s2: 176 }) },
  // P5 EP21 added 3 Dec (the new Explained P5 EP21, systems working together: heart rate, breathing rate; chip 'P5'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated BRIGHT EMERALD GREEN burst (P5 EP20 before it is Pip on hot magenta),
  // AFTER PE? (the question, never the answer: nothing said about faster or higher), the subject: a running shoe on a school running track
  // under a blue sky, and a big ? (p5ep21ex/p5e21art.js)
  p5ep21ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#E2FFEF', '#00C46A', '#004A26'], at: [860, 430], rays: .22 },
    cuts: { shoe: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#D6ECFF"/><rect x="-430" y="0" width="1460" height="330" fill="#7CC45E"/>' + TF(300, 130, 1, track521(1060)) + TF(250, 230, 1.15, shoe521(1)) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'shoe', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('AFTER', 'PE?', { y1: 140, s1: 130, y2: 268, s2: 172 }) },
  // P5 EP22 added 10 Dec (the new Explained P5 EP22, closed circuits: battery, bulb, switch, electric current; chip 'P5'): Basil big and
  // surprised (basil_v2_surprised: his plain painting, no items), a saturated ELECTRIC BLUE burst (P5 EP21 before it is Momo on emerald green),
  // TORCH DARK? (the question, never the answer: nothing said about the gap), the subject: a dark torch (its cap a little loose) and three
  // spare bulbs on a table in an evening room, and a big ? (p5ep22ex/p5e22art.js)
  p5ep22ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#E0F2FF', '#1E90FF', '#002E6B'], at: [860, 430], rays: .22 },
    cuts: { torch: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#3B3A78"/><rect x="-430" y="130" width="1460" height="200" fill="#9A6A3C"/><path d="M-430 130 H1030" stroke="#C58E54" stroke-width="16"/>' + TF(330, 60, 1.7, torch522(0, { gap: 1 })) + [0, 1, 2].map((i) => TF(-200 + i * 150, 250, 2.2, spareBulb522(1))).join('') + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'torch', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('TORCH', 'DARK?', { y1: 140, s1: 140, y2: 268, s2: 172 }) },
  // P5 EP23 added 10 Dec (the new Explained P5 EP23, electrical conductors and insulators: metal, rubber; chip 'P5'): Pip big and surprised
  // (his plain painting, no items), a saturated BRIGHT ORANGE burst (P5 EP22 before it is Basil on electric blue), WHICH SPOON? (the
  // question, never the answer: the bulb stays dark), the subject: a steel spoon and a plastic spoon on a canteen table beside a dark bulb in
  // its holder, and a big ? (p5ep23ex/p5e23art.js)
  p5ep23ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#FFF1D6', '#FF8A00', '#7A2E00'], at: [860, 430], rays: .22 },
    cuts: { spoons: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#E4F1FF"/><rect x="-430" y="150" width="1460" height="180" fill="#D9B98C"/><path d="M-430 150 H1030" stroke="#A9703C" stroke-width="12"/>' + TF(560, 170, 1.25, bulb523(0)) + TF(170, -60, 1.3, OBJ523.steel.draw(), -14) + TF(190, 160, 1.3, OBJ523.plastic.draw(), 8) + T(880, 40, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'spoons', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH', 'SPOON?', { y1: 140, s1: 140, y2: 268, s2: 160 }) },
  // P6 EP2 added 10 Dec (the new Explained P6 EP2, the Sun: primary source, directly, indirectly; chip 'P6'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated BRIGHT VIOLET burst, RUNS ON SUNSHINE? (the question, never the answer:
  // nothing said about both), the subject: the breakfast plate (kaya toast and a boiled egg) under a soft Sun glow, and a big ? (p6ep02ex/p6e02art.js)
  p6ep02ex: { buddy: 'momo_v2_surprised', chip: 'P6',
    bg: { c: ['#F1E6FF', '#8A2BE2', '#2E0A5C'], at: [860, 430], rays: .22 },
    cuts: { plate: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#BFE6FF"/><rect x="-430" y="130" width="1460" height="200" fill="url(#e602Ging)"/><path d="M-430 130 H1030" stroke="#1E1638" stroke-width="10"/>' + TF(330, 40, 1, thumbPlate602(0)) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'plate', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('RUNS ON', 'SUNSHINE?', { y1: 140, s1: 130, y2: 268, s2: 150 }) },
  // P6 EP3 added 10 Dec (the new Explained P6 EP3, photosynthesis: chlorophyll, tiny openings; chip 'P6'): Basil big and surprised
  // (basil_v2_surprised: his plain painting, no items), a saturated HOT PINK burst (P6 EP2 before it is Momo on violet), TREES EAT SOIL? (the
  // question, never the answer: no light, air or sugar shown), the subject: the open GARDEN SOIL bag, a trowel of soil and the rain tree
  // sapling in its pot with soil heaped high, on a sky-and-grass panel, and a big ? (p6ep03ex/p6e03art.js)
  p6ep03ex: { buddy: 'basil_v2_surprised', chip: 'P6',
    bg: { c: ['#FFE6F2', '#FF2E93', '#6A0636'], at: [860, 430], rays: .22 },
    cuts: { tree: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#D6ECFF"/><rect x="-430" y="150" width="1460" height="180" fill="#7CC45E"/><path d="M-430 150 H1030" stroke="#4FA23A" stroke-width="8"/>' + TF(40, 300, 1, soilBag603(0, { open: 1 })) + TF(400, 300, .9, sapling603(0, { heap: 1 })) + TF(120, 60, 1.2, trowel603({ soil: 1 }), -25) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'tree', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('TREES EAT', 'SOIL?', { y1: 140, s1: 120, y2: 268, s2: 172 }) },
  // P5 EP24 added 10 Dec (the new Explained P5 EP24, circuit diagrams: circuit symbols, open switch; chip 'P5'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated BRIGHT TEAL burst (P5 EP23 before it is Pip on bright orange), FROM A MAP?
  // (the question, never the answer: no switch or gap shown), the subject: the train-style line map from the cold open beside a dark bulb
  // in its holder, on a cream panel, and a big ? (p5ep24ex/p5e24art.js)
  p5ep24ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#DDFBF6', '#00B8A3', '#00443C'], at: [860, 430], rays: .22 },
    cuts: { map: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/>' + TF(180, 0, .74, trainMap524(0, { m: 0 })) + TF(740, 140, 1.3, bulb524(0, { lit: 0 })) + T(900, -40, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'map', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('FROM A', 'MAP?', { y1: 140, s1: 140, y2: 268, s2: 172 }) },
  // P6 EP1 added 10 Dec (the new Explained P6 EP1, energy for life: life processes, sugar, calories; chip 'P6'): Pip big and surprised
  // (his plain painting, no items), a saturated SUN YELLOW burst (the P6-new README rotation; P6 EP2 after it is Momo on violet), MOULD NEED
  // FOOD? (the question, never the answer: nothing said about energy), the subject: the covered dish of mould spreading over its bread, seen
  // from the top, on a pale table panel, and a big ? (p6ep01ex/p6e01art.js)
  p6ep01ex: { buddy: 'pip', chip: 'P6',
    bg: { c: ['#FFFBD6', '#FFC400', '#8A5200'], at: [860, 430], rays: .22 },
    cuts: { dish: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/>' + TF(300, 0, 1, dishTop601(1, { grams: 4, r: 110, R: 300, threads: 1 })) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'dish', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('MOULD', 'NEED FOOD?', { y1: 140, s1: 140, y2: 268, s2: 140 }) },
  // P6 EP5 added 10 Dec (the new Explained P6 EP5, respiration: energy from food, oxygen, carbon dioxide; chip 'P6'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated ORANGE burst (the P6-new README rotation), PLANTS SLEEP? (the question,
  // never the answer: no sparks, no starch shown), the subject: the potted plant tucked in its little blanket with the GOODNIGHT, PLANT note,
  // under a night sky with the Moon and stars, and a big ? (p6ep05ex/p6e05art.js)
  p6ep05ex: { buddy: 'momo_v2_surprised', chip: 'P6',
    bg: { c: ['#FFEBD6', '#FF7A00', '#6A2A00'], at: [860, 430], rays: .22 },
    cuts: { plant: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#1A2350"/>' + stars605(-400, -300, 1400, 360, 22, 0, 5) + moon605(560, -170, 60) + '<rect x="-430" y="170" width="1460" height="160" fill="#C98A50"/><path d="M-430 170 H1030" stroke="#8A5A30" stroke-width="10"/>' + TF(250, 230, 1.05, potPlant605(0, { blanket: 1, note: 1, dark: .2 })) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'plant', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('PLANTS', 'SLEEP?', { y1: 140, s1: 140, y2: 268, s2: 172 }) },
  // P6 EP4 added 10 Dec (the new Explained P6 EP4, starch and the iodine test: blue-black, light; chip 'P6'): Pip big and surprised (his
  // plain painting, no items), a saturated LIME GREEN burst (the script; P6 EP3 before it is Basil on hot pink), WHICH PART? (the question,
  // never the answer: no blue-black shown), the subject: the leaf with Pip's black paper sunhat clipped over its middle and a dropper of
  // brown iodine solution above it, on a sunny cream panel, and a big ? (p6ep04ex/p6e04art.js)
  p6ep04ex: { buddy: 'pip', chip: 'P6',
    bg: { c: ['#F2FFD6', '#7ED321', '#2E5A00'], at: [860, 430], rays: .22 },
    cuts: { leaf: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF6C8"/>' + TF(250, 90, 1, leaf604(0, { L: 640, band: 1 })) + TF(590, -120, .62, dropper604(0, { drop: .3 }), 18) + T(860, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'leaf', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH', 'PART?', { y1: 140, s1: 140, y2: 268, s2: 172 }) },
  // P5 EP26 added 10 Dec (the new Explained P5 EP26, bulbs in series and parallel: dimmer, separate paths; chip 'P5'): Pip big and surprised
  // (his plain painting, no items), a saturated CRIMSON RED burst, WHY SO DIM? (the question, never the answer: no parallel circuit shown),
  // the subject: the class's two-bulb series circuit, both bulbs dim, with Pip's loose third lamp beside it, on a cream panel, and a big ?
  // (p5ep26ex/p5e26art.js)
  p5ep26ex: { buddy: 'pip', chip: 'P5',
    bg: { c: ['#FFE0E4', '#E8203A', '#5A0012'], at: [860, 430], rays: .22 },
    cuts: { dim: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/>' + TF(240, 10, .72, seriesBoard526(0, { n: 2 })) + TF(700, 250, 1.5, lampLoose526(0, {})) + T(900, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'dim', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHY SO', 'DIM?', { y1: 140, s1: 140, y2: 268, s2: 172 }) },
  // P5 EP27 added 10 Dec (the new Explained P5 EP27, one bulb out: series, parallel, household circuits; chip 'P5'): Momo big and surprised
  // (momo_v2_surprised: her plain painting, no items), a saturated ELECTRIC BLUE burst (P5 EP26 before it is Pip on crimson), WHOLE FLAT
  // DARK? (the question, never the answer: no wiring shown), the subject: the HDB flat cut-away at night, its kitchen bulb out and the other
  // rooms lit, on a night panel, and a big ? (p5ep27ex/p5e27art.js)
  p5ep27ex: { buddy: 'momo_v2_surprised', chip: 'P5',
    bg: { c: ['#DDEBFF', '#1E7BFF', '#062A6A'], at: [860, 430], rays: .22 },
    cuts: { flat: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#141C40"/>' + TF(250, 20, .82, flat527(0, { rooms: { k: 0, l: 1, b: 1 }, fridge: 1, fusedK: 1 })) + T(900, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'flat', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHOLE FLAT', 'DARK?', { y1: 140, s1: 120, y2: 268, s2: 172 }) },
  // P5 EP28 added 22 Dec (the new Explained P5 EP28, electrical safety: spot 4 hazards; chip 'P5'): Basil big and surprised
  // (basil_v2_surprised: his plain painting, no items), a saturated SUNSET ORANGE burst (P5 EP27 before it is Momo on electric blue),
  // SPOT 4 / HAZARDS? (the question, never the answer: no hazard ringed), the subject: the living room with its four hazards, calm (no
  // sparks, no smoke), on a cream panel, and a big ? (p5ep28ex/p5e28art.js)
  p5ep28ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#FFE8D0', '#FF7A1E', '#5A2200'], at: [860, 430], rays: .22 },
    cuts: { room: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/>' + TF(-400, -300, .56, room528(0, {})) + T(900, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'room', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('SPOT 4', 'HAZARDS?', { y1: 140, s1: 140, y2: 268, s2: 140 }) },
  // P5 EP25 added 10 Dec (the new Explained P5 EP25, batteries in series: terminals, brightness; chip 'P5'): Basil big and surprised
  // (basil_v2_surprised: his plain painting, no items), a saturated ELECTRIC PURPLE burst (P5 EP24 before it is Momo on teal, EP26 after
  // it Pip on crimson), WHY TWO BATTERIES? (the question, never the answer: the torch dark, no bulb brightness shown), the subject: the
  // pasar malam toy fan and Momo's torch (off) on a cream panel, and a big ? (p5ep25ex/p5e25art.js)
  p5ep25ex: { buddy: 'basil_v2_surprised', chip: 'P5',
    bg: { c: ['#F0E2FF', '#8E2BFF', '#2E0A5A'], at: [860, 430], rays: .22 },
    cuts: { fan: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/>' + TF(20, 300, .78, fan525(0, {})) + TF(480, 170, .62, torch525(0, {})) + T(880, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'fan', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHY TWO', 'BATTERIES?', { y1: 140, s1: 140, y2: 268, s2: 140 }) },
  // P6 EP6 added 10 Dec (the new Explained P6 EP6, kinetic energy: speed, mass; chip 'P6'): Basil big and surprised (basil_v2_surprised:
  // his plain painting, no items), a saturated GRAPE PURPLE burst (the script; P6 EP5 before it is Momo on orange), WHICH HAS MORE? (the
  // question, never the answer: neither cup knocked over), the subject: Basil's book-stack ramp with the full and the empty truck rolling
  // down side by side towards their paper cups, on a cream void-deck panel, and a big ? (p6ep06ex/p6e06art.js)
  p6ep06ex: { buddy: 'basil_v2_surprised', chip: 'P6',
    bg: { c: ['#F3E0FF', '#9B1FE8', '#33064F'], at: [860, 430], rays: .22 },
    cuts: { ramp: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/><rect x="-430" y="170" width="1460" height="160" fill="#E8DCC8"/>' + TF(-690, -972, 1.2, rampSet606(0, { go: -.8, gate: 1 })) + T(930, 20, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'ramp', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHICH HAS', 'MORE?', { y1: 140, s1: 120, y2: 268, s2: 172 }) },
  // P6 EP7 added 22 Dec (the new Explained P6 EP7, potential energy: elastic, gravitational, chemical; chip 'P6'): Pip big (his toy),
  // a saturated TEAL burst (P6 EP6 before it is Basil on grape purple), WHAT IS HIDING? (the question, never the answer: no energy
  // named), the subject: Pip's wound-up toy car, still, its clear back showing the coiled spring, on a cream panel, and a big ? (p6ep07ex/p6e07art.js)
  p6ep07ex: { buddy: 'pip', chip: 'P6',
    bg: { c: ['#DDFBF6', '#14B8A6', '#063B36'], at: [860, 430], rays: .22 },
    cuts: { toy: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/><rect x="-430" y="170" width="1460" height="160" fill="#E8DCC8"/>' + TF(300, 190, 1.7, toy707(0, { wind: 1 })) + T(900, 60, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'toy', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHAT IS', 'HIDING?', { y1: 140, s1: 150, y2: 268, s2: 150 }) },
  // P6 EP8 added 23 Dec (the new Explained P6 EP8, forms of energy: electrical, light, heat, sound; chip 'P6'): Momo big and surprised
  // (momo_v2_surprised), a saturated ELECTRIC BLUE burst (P6 EP7 before it is Pip on teal), WHERE IS THE ENERGY? (the question, never the
  // answer: no card picked), the subject: the three things on the table (a torch switched off, a torch switched on, a battery on its own),
  // on a cream panel, and a big ? (p6ep08ex/p6e08art.js)
  p6ep08ex: { buddy: 'momo_v2_surprised', chip: 'P6',
    bg: { c: ['#E0EEFF', '#2563EB', '#0A1E4F'], at: [860, 430], rays: .22 },
    cuts: { table: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/><rect x="-430" y="170" width="1460" height="160" fill="#E8DCC8"/>' + TF(-640, -620, .9, table808(0, { labels: false })) + T(920, 40, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'table', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('WHERE IS', 'THE ENERGY?', { y1: 140, s1: 150, y2: 268, s2: 124 }) },
  // P6 EP9 added 23 Dec (the new Explained P6 EP9, energy conversion: chains, chemical potential, electrical; chip 'P6'): Basil big and
  // surprised (basil_v2_surprised), a saturated AMBER burst (P6 EP8 before it is Momo on electric blue), TORCH ENERGY? (the question, never
  // the answer: no chain shown), the subject: one battery torch switched on, its beam out, on a cream panel, and a big ? (p6ep08ex/p6e08art.js torch808)
  p6ep09ex: { buddy: 'basil_v2_surprised', chip: 'P6',
    bg: { c: ['#FFF1D6', '#F59E0B', '#5A3000'], at: [860, 430], rays: .22 },
    cuts: { torch: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/><rect x="-430" y="170" width="1460" height="160" fill="#E8DCC8"/>' + TF(-60, 40, 1.1, torch808(0, { on: 1, beam: 520 })) + T(920, 40, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'torch', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('TORCH', 'ENERGY?', { y1: 140, s1: 150, y2: 268, s2: 150 }) },
  // P6 EP10 added 2 Jan 2027 (the new Explained P6 EP10, energy on a ramp: gravitational potential, kinetic, heat, sound; chip 'P6'): Pip
  // big and surprised on a saturated VIOLET burst (P6 EP9 before it is Basil on amber), HOW HIGH? (the question, never the answer: no
  // height line shown), the subject: the toy ramp with the marble at the top of one side, on a cream panel, and a big ? (p6ep10ex/p6e10art.js toy910)
  p6ep10ex: { buddy: 'pip', chip: 'P6',
    bg: { c: ['#F1E6FF', '#7C3AED', '#2A0F5C'], at: [860, 430], rays: .22 },
    cuts: { ramp: `TF(620, 540, 1, '<rect x="-430" y="-330" width="1460" height="660" rx="60" fill="#FFF7E6"/><rect x="-430" y="170" width="1460" height="160" fill="#E8DCC8"/>' + TF(170, 210, 1.5, toy910(0, { u: 0 })) + T(920, 40, '?', 360, '#FFD60A', { x: 'stroke="#1E1638" stroke-width="18" stroke-linejoin="round" paint-order="stroke"' }))` },
    layers: [{ cut: 'ramp', x: 470, y: 300, w: 760, line: '#fff', lw: 8, glow: INK }],
    words: W2('HOW', 'HIGH?', { y1: 140, s1: 150, y2: 268, s2: 150 }) },
};
const OUT = (ep) => `${ep}/thumb_buddy.jpg`, OLD = (ep) => `${ep}/thumb_ex.jpg`;
// register each entry with thumb_v2.js under its folder name
for (const [ep, e] of Object.entries(P4)) {
  const cuts = { ...e.cuts }; if (e.buddy === 'pip') cuts._pip = PIP;
  V2.THUMBS[ep] = { ep, part: 1, chip: e.chip || 'P4', out: OUT(ep), old: OLD(ep), bg: e.bg, cuts, layers: [...e.layers, buddy(e.buddy)], words: e.words };
}

// the sheet: one row per episode: OLD (thumb_ex.jpg) and NEW (thumb_buddy.jpg) at 640 px, then a row of every NEW at 320 px
async function sheet(b) { const eps = Object.keys(P4).filter((ep) => fs.existsSync(path.join(ROOT, OUT(ep)))), u = (f) => 'file://' + path.join(ROOT, f) + '?' + Date.now();
  const rows = eps.map((ep) => `<div class="r"><div><p>${ep}: OLD (thumb_ex.jpg)</p><img src="${u(OLD(ep))}" width="640" height="360"></div><div><p>NEW: ${P4[ep].words.map((w) => w.t).join(' ')} · ${P4[ep].buddy.replace(/_/g, ' ')}</p><img src="${u(OUT(ep))}" width="640" height="360"></div></div>`).join('');
  const small = `<p style="padding:0 25px">at 320 px (a phone feed)</p><div class="r" style="flex-wrap:wrap">${eps.map((ep) => `<div><img src="${u(OUT(ep))}" width="320" height="180"><p style="font-size:16px">${ep}</p></div>`).join('')}</div>`;
  const W = 1360, html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#0F0F0F;font:700 20px sans-serif;color:#fff;width:${W}px}.r{display:flex;gap:25px;padding:10px 25px}p{margin:8px 0 6px}img{display:block;border-radius:10px}</style>${rows}${small}`;
  const tmp = path.join(process.env.TMPDIR, 'thumb_p4ex_sheet.html'); fs.writeFileSync(tmp, html);
  const p = await b.newPage({ viewport: { width: W, height: 300 } }); await p.goto('file://' + tmp); await p.waitForLoadState('networkidle');
  fs.mkdirSync(path.join(ROOT, 'qa'), { recursive: true }); await p.screenshot({ path: path.join(ROOT, 'qa/thumb_p4ex_sheet.jpg'), type: 'jpeg', quality: 85, fullPage: true }); await p.close(); console.log('qa/thumb_p4ex_sheet.jpg'); }

if (require.main === module) (async () => { let a = process.argv.slice(2); if (!a.length) { console.log('node thumb_p4ex.js <' + Object.keys(P4).join('|') + '|all|sheet> ...'); return; }
  if (a.includes('all')) a = [...Object.keys(P4), 'sheet']; const b = await chromium.launch();
  try { for (const k of a) if (k === 'sheet') await sheet(b); else { if (!P4[k]) throw new Error('no entry: ' + k); await V2.make(b, k); } } finally { await b.close(); } })();
module.exports = { P4, sheet };
