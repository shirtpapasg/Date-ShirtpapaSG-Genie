// p5e28art.js: P5 EP28 Explained "Electrical Safety: Electric Shock, Frayed Wires, Overloading | Can You Spot 4 Hazards? | P5 EP28" (22 Dec
// 2026): the code art of the episode (no new paintings). Loaded after p5e27art.js (EP27's art stays on the page for its shared parts: the
// wire beads flow527, the bulb, the SAFE HANDS warning sign warn527, the wall socket socket527). Every top-level name ends in 528.
// THE HAZARDS ARE CALM: no sparks, smoke, flames or injury; the wet hands never reach the plug; nobody touches the frayed wires; at most a
// small warm-orange glow on the overloaded socket. P5 words only: electricity flows, a large flow of current, electric shock.
//   sock528          a Singapore wall socket (origin its middle, 240 x 240) with its own rocker switch (o.off: switched off at the wall)
//   plugIn528        a plug pushed into a socket, seen from the front (origin the socket's middle), its cord going down (o.cord: a path)
//   hand528          a cartoon hand reaching to the right (origin the wrist); o.wet: water drops sliding down the fingers
//   room528          the living room (full frame): the kettle on its side table (its plug in socket A, water drops beside it), the floor
//                    lamp with a frayed cord (socket B), the TV on standby (its red light) and its wall switch (socket C), one socket with
//                    two stacked adaptors and five plugs (socket D), the fish tank beside socket E. o.safe: the payoff (a new cord, one plug
//                    in each socket, the tank across the room, the kettle put away); o.standby 0..1 the TV's red light; o.cOff the wall switch
//   wetSet528        the close-up of hazard 1 (full frame): a plug in a wall socket, wet hands stopped well short of it; o.trace (the red
//                    trace round the hands and the plug), o.dots (the dotted line from the socket, through the water, to the hand), o.dry
//   cordSet528       the close-up of hazard 2: the lamp cord, its plastic coating torn, bare metal strands; o.red (a red line along the cord
//                    to the tear), o.metal / o.plastic (each lit as it is named), o.ring, o.tape, o.newCord (the electrician's new cord)
//   loadSet528       the close-up of hazard 3: one socket, two stacked adaptors, up to five plugs; o.n plugs, o.on (their flow), o.xray (the
//                    one wire behind the wall, a row of beads for each plug on), o.glow (a small warm-orange glow), o.spread (one plug in
//                    each of three sockets)
//   tankSet528       the close-up of hazard 4: a fish tank filled close to the top, right beside a wall socket; o.trace, o.flick (the time
//                    the fish flicks its tail: drops arc over the rim, one lands next to the socket, never in it), o.lid, o.pour, o.moved
//   dusk528          the HDB block at dusk, a glowing cable line in from a distant power station (generic, no smoke)
//   meter528         a big cartoon meter dial on a cream panel (no logo, no bill amounts): o.n the units, the needle follows
//   flatCut528       a cut-away flat: three rooms (o.lights [a, b, c]), the TV (o.tv), three chargers (o.chg)
//   elec528          a small electrician in work clothes (never speaks: no mouth), o.cord: holding a new cord
//   towel528         a hand towel (folded, or o.wipe: wiping)
//   hazIcon528       the four small hazard pictures (0 wet hands, 1 frayed wires, 2 overloading, 3 the tank) and their safe versions
//   counter528       the HAZARDS FOUND 0/4 counter
//   cardPic528       the card pictures: 1 drying hands before unplugging a kettle, 2 a dry hand on the TV's wall switch, 3 a power strip
//                    with five plugs and two adaptors stacked on it; 0 the ring's (a socket and a "?")
//   easelP528        Pip's MY NOTES easel, THREE statements, the mistake on LINE 2 (o.strike, o.fix: "still uses electricity")
//   safe528          the yellow SAFE HANDS badge: never poke anything into a socket, never open an appliance; ASK AN ADULT
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e528Wall", [[0, "#FBEFD9"], [1, "#F2DFC0"]]) + lg("e528Floor", [[0, "#C98E5A"], [1, "#A86E40"]]) + lg("e528Water", [[0, "#9ED8F2"], [1, "#4FA8D8"]])
  + lg("e528Dusk", [[0, "#3A2A6E"], [.55, "#B8567A"], [1, "#FFB46A"]]) + lg("e528Skin", [[0, "#F7D2B0"], [1, "#E8B48A"]])
  + rg("e528Warm", [[0, "#FFD08A", .9], [.5, "#FF9A3C", .45], [1, "#FF7A1E", 0]]))(window.XDEFSE4C);
const INK528 = INK519, FAM528 = "Atkinson Hyperlegible";
let _i528 = 0; const id528 = (p) => p + "528_" + (++_i528);
const pl528 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
const cordW528 = (d, w = 18, col = "#F4F4F0") => `<path d="${d}" stroke="${INK528}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="${n2(w * .6)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
const drop528 = (x, y, k = 1, a = 1) => a < .02 ? "" : `<path transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})" d="M0 -16 Q11 -2 10 6 A10 10 0 0 1 -10 6 Q-11 -2 0 -16z" fill="#7CC8F2" stroke="${INK528}" stroke-width="3.5" opacity="${n2(a)}"/>`;
const warmGlow528 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e528Warm)" opacity="${n2(Math.min(1, a))}"/>` : "";
const xChip528 = (x, y, k = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k)})"><g filter="url(#dropS)"><circle r="54" fill="#fff" stroke="${TRACE_RED}" stroke-width="10"/></g><path d="M-24 -24 L24 24 M24 -24 L-24 24" stroke="${TRACE_RED}" stroke-width="14" stroke-linecap="round"/></g>`;
const tick528 = (x, y, k = 1, a = 1) => a < .02 ? "" : `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(k * (.6 + .4 * a))})" opacity="${n2(a)}"><g filter="url(#dropS)"><circle r="54" fill="#1F8A4C" stroke="#fff" stroke-width="8"/></g><path d="M-24 2 L-6 20 L26 -18" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;

/* ================================================================ sockets, plugs, hands ================================================================ */
// a wall socket, origin its middle (240 x 240): three holes and its own rocker switch at the top right (on: the red mark shows)
function sock528(o = {}) { const off = !!o.off;
  return `<g filter="url(#dropS)"><rect x="-120" y="-120" width="240" height="240" rx="22" fill="#FFFFFF" stroke="${INK528}" stroke-width="7"/></g><rect x="-100" y="-100" width="200" height="200" rx="14" fill="#F2F4F8"/>`
    + (o.noHoles ? "" : `<rect x="-12" y="-62" width="24" height="44" rx="4" fill="${INK528}"/><rect x="-62" y="22" width="44" height="22" rx="4" fill="${INK528}"/><rect x="18" y="22" width="44" height="22" rx="4" fill="${INK528}"/>`)
    + `<rect x="58" y="-96" width="36" height="56" rx="6" fill="#E6E9EF" stroke="${INK528}" stroke-width="4"/>`
    + (off ? `<rect x="62" y="-70" width="28" height="26" rx="4" fill="#CDD2DA"/>` : `<rect x="62" y="-92" width="28" height="26" rx="4" fill="#CDD2DA"/><path d="M64 -54 H88" stroke="#C2183A" stroke-width="6"/>`); }
// a plug pushed into a socket (origin the socket's middle); its cord leaves the bottom along o.cord (a path in the same units)
function plugIn528(o = {}) { const c = o.col || "#FFFFFF";
  return (o.cord ? cordW528(o.cord, o.w || 18, o.cc || "#F4F4F0") : "") + `<g filter="url(#dropS)"><rect x="-58" y="-60" width="116" height="128" rx="20" fill="${c}" stroke="${INK528}" stroke-width="6"/></g>`
    + `<path d="M-36 -34 H36 M-36 -14 H36" stroke="#D4D8E0" stroke-width="5" stroke-linecap="round"/><rect x="-16" y="60" width="32" height="30" rx="6" fill="${c}" stroke="${INK528}" stroke-width="5"/>`; }
// a hand reaching right (origin the wrist; fingertips at about x 250); o.wet: drops slide down the fingers; o.sleeve colour
function hand528(t, o = {}) { const sk = "url(#e528Skin)", sl = o.sleeve || "#5B8DEF";
  let s = `<rect x="-120" y="-58" width="130" height="116" rx="26" fill="${sl}" stroke="${INK528}" stroke-width="6"/><path d="M-6 -58 V58" stroke="${INK528}" stroke-width="5" opacity=".4"/>`
    + [[-34, 0], [-12, 1], [10, 2], [32, 3]].map(([y, i]) => `<rect x="90" y="${y - 12}" width="${[150, 160, 150, 128][i]}" height="26" rx="13" fill="${sk}" stroke="${INK528}" stroke-width="5"/>`).join("")
    + `<path d="M0 -50 Q60 -62 112 -46 L112 50 Q60 64 0 52 Z" fill="${sk}" stroke="${INK528}" stroke-width="6" stroke-linejoin="round"/>`
    + `<path d="M40 -48 Q78 -96 128 -92 Q146 -88 136 -74 Q96 -70 76 -38" fill="${sk}" stroke="${INK528}" stroke-width="5" stroke-linejoin="round"/>`;
  if (o.wet) { const w = clamp(o.wet);
    s += [[150, -34, 0], [200, -10, .3], [170, 14, .6], [130, 36, .15], [220, 18, .8], [60, 30, .45], [96, -20, .7]].map(([x, y, p]) => { const u = ((t * .45 + p) % 1); return drop528(x - 10 * u, y + 18 + 34 * u, .9, w * (1 - u * .5)); }).join("");
    s += `<path d="M120 -40 q10 4 22 0 M168 -16 q12 4 22 0 M150 8 q10 4 20 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity="${n2(.8 * w)}"/>`; }
  return s; }
// a small paw (Basil's teal) pressing a switch: origin the paw's tip
const paw528 = (col = "#5BBFB0") => `<path d="M0 0 Q-40 6 -70 40 L-160 120 Q-180 150 -150 170 L-60 120 Q-20 80 4 34 Q14 10 0 0Z" fill="${col}" stroke="${INK528}" stroke-width="6" stroke-linejoin="round"/><circle cx="-8" cy="16" r="9" fill="#F3B0B8"/>`;

/* ================================================================ THE LIVING ROOM ================================================================ */
// the TV on its cabinet (origin the cabinet's top middle); o.standby 0..1 the small red light; the screen dark (standby)
function tv528(t, o = {}) { const sb = o.standby === undefined ? 1 : o.standby;
  return `<rect x="-260" y="0" width="520" height="190" rx="14" fill="#B07A4E" stroke="${INK528}" stroke-width="7"/><path d="M-250 70 H250" stroke="#8A5A36" stroke-width="5"/><circle cx="-120" cy="120" r="9" fill="#6E4426"/><circle cx="120" cy="120" r="9" fill="#6E4426"/>`
    + `<rect x="-40" y="-26" width="80" height="26" fill="#3A3550" stroke="${INK528}" stroke-width="5"/><g filter="url(#dropS)"><rect x="-210" y="-280" width="420" height="258" rx="16" fill="#2A2740" stroke="${INK528}" stroke-width="8"/></g>`
    + `<rect x="-192" y="-262" width="384" height="214" rx="8" fill="#1A1830"/><path d="M-170 -240 L-110 -240" stroke="#fff" stroke-width="7" opacity=".18" stroke-linecap="round"/>`
    + (sb > .02 ? `<circle cx="170" cy="-35" r="16" fill="#FF3B3B" opacity="${n2(.35 * sb)}"/><circle cx="170" cy="-35" r="8" fill="#FF3B3B" opacity="${n2(sb)}"/>` : `<circle cx="170" cy="-35" r="8" fill="#5A4A50"/>`); }
// the kettle (origin its foot)
const kettle528 = () => `<path d="M-80 0 L-70 -120 Q0 -150 70 -120 L80 0Z" fill="#E8EEF4" stroke="${INK528}" stroke-width="7" stroke-linejoin="round"/><path d="M70 -100 Q130 -90 110 -30 L80 -26" fill="none" stroke="${INK528}" stroke-width="12" stroke-linecap="round"/>`
  + `<path d="M-70 -110 Q-120 -130 -128 -150" stroke="${INK528}" stroke-width="14" stroke-linecap="round" fill="none"/><rect x="-30" y="-150" width="60" height="18" rx="8" fill="#3A3550"/><rect x="-90" y="-8" width="180" height="16" rx="6" fill="#3A3550" stroke="${INK528}" stroke-width="4"/>`;
// a floor lamp (origin its foot); o.lit 0..1
const lamp528 = (t, o = {}) => { const L = o.lit === undefined ? 1 : o.lit;
  return glow527(0, -470, 160, .7 * L) + `<ellipse cx="0" cy="0" rx="70" ry="16" fill="#6E4426" stroke="${INK528}" stroke-width="6"/><path d="M0 -4 V-420" stroke="${INK528}" stroke-width="12"/><path d="M0 -4 V-420" stroke="#C9A46E" stroke-width="5"/>`
    + `<path d="M-100 -400 L-70 -540 H70 L100 -400Z" fill="${L > .3 ? "#FFE7A0" : "#F2E6CC"}" stroke="${INK528}" stroke-width="7" stroke-linejoin="round"/>`; };
// a fish (origin its middle, facing right); flick 0..1 a tail flick
const fish528 = (t, k = 1, flick = 0) => { const w = 12 * Math.sin(t * 6) + 34 * flick * Math.sin(t * 30);
  return `<g transform="scale(${n2(k)})"><path d="M-36 0 L-70 ${n2(-26 + w * .4)} L-66 ${n2(24 + w * .4)} Z" fill="#FF8A3C" stroke="${INK528}" stroke-width="4" stroke-linejoin="round"/><ellipse cx="0" cy="0" rx="44" ry="26" fill="#FF9A4C" stroke="${INK528}" stroke-width="5"/><circle cx="22" cy="-6" r="6" fill="#fff"/><circle cx="24" cy="-6" r="3" fill="${INK528}"/><path d="M-6 -24 Q4 -40 18 -22" fill="#FF8A3C" stroke="${INK528}" stroke-width="4"/></g>`; };
// a fish tank (origin the middle of its foot, 600 x 420); the water close to the top; o.lid
function tank528(t, o = {}) { const W = 300, H = 420, wl = o.level === undefined ? -H + 30 : o.level, fx = 120 * Math.sin(t * .6), fy = -200 + 30 * Math.sin(t * 1.1);
  return `<rect x="${-W}" y="${-H}" width="${2 * W}" height="${H}" rx="10" fill="#EAF7FF" opacity=".55"/><rect x="${-W + 8}" y="${wl}" width="${2 * W - 16}" height="${-wl - 8}" fill="url(#e528Water)" opacity=".85"/>`
    + `<path d="M${-W + 8} ${wl} H${W - 8}" stroke="#fff" stroke-width="5" opacity=".8"/><path d="M${-W + 20} -14 Q-100 -40 0 -16 T${W - 20} -16 V-8 H${-W + 20}Z" fill="#D8C29A"/>`
    + `<path d="M-180 -16 Q-200 -120 -170 -200 M-170 -16 Q-140 -100 -160 -160 M200 -16 Q220 -110 190 -170" stroke="#3FA35A" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + TF(fx, fy, 1, fish528(t, 1.1, o.flick || 0), 0, 1) + `<rect x="${-W}" y="${-H}" width="${2 * W}" height="${H}" rx="10" fill="none" stroke="${INK528}" stroke-width="9"/><path d="M${-W + 30} ${-H + 40} V-60" stroke="#fff" stroke-width="10" opacity=".5" stroke-linecap="round"/>`
    + (o.lid ? `<rect x="${-W - 14}" y="${-H - 26}" width="${2 * W + 28}" height="30" rx="8" fill="#4A5A6E" stroke="${INK528}" stroke-width="6"/>` : ""); }
// one socket, two stacked adaptors, n plugs (origin the socket's middle): the adaptors' faces each take plugs; o.glow
function stack528(t, o = {}) { const n = o.n === undefined ? 5 : o.n, gl = o.glow || 0;
  const ad = (x, y) => `<g filter="url(#dropS)"><rect x="${x - 90}" y="${y - 70}" width="180" height="140" rx="18" fill="#FAFAF6" stroke="${INK528}" stroke-width="6"/></g>`;
  const pl = (x, y, i) => i < n ? `<rect x="${x - 30}" y="${y - 34}" width="60" height="68" rx="12" fill="${["#F4F4F0", "#3A3550", "#F4F4F0", "#E8EEF4", "#3A3550"][i]}" stroke="${INK528}" stroke-width="5"/>` : `<rect x="${x - 10}" y="${y - 14}" width="20" height="28" rx="4" fill="${INK528}"/>`;
  const P5 = [[-50, 0], [50, 0], [-50, -150], [50, -150], [130, -230]];
  let s = sock528({}) + ad(0, 0) + ad(0, -150) + `<g filter="url(#dropS)"><rect x="70" y="-290" width="130" height="120" rx="16" fill="#FAFAF6" stroke="${INK528}" stroke-width="6"/></g>`;
  s += warmGlow528(0, -80, 200 * (.8 + .2 * Math.sin(t * 3)), gl);
  P5.forEach(([x, y], i) => { s += pl(x, y, i); });
  return s; }
// the living room, full frame
const RM528 = { A: [470, 560], B: [760, 730], C: [1270, 590], D: [1440, 700], E: [1600, 610], kettle: [320, 650], lamp: [610, 830], tv: [1000, 640], tank: [1760, 820], tankSafe: [150, 820] };
function room528(t, o = {}) { const sf = !!o.safe, st = o.standby === undefined ? 1 : o.standby;
  let s = `<rect width="1920" height="1080" fill="url(#e528Wall)"/><rect y="800" width="1920" height="280" fill="url(#e528Floor)"/><path d="M0 800 H1920" stroke="${INK528}" stroke-width="7"/><rect y="770" width="1920" height="30" fill="#E8D6B4"/>`
    + [...Array(9)].map((_, i) => `<path d="M${i * 240 - 60} 1080 L${i * 240 + 60} 800" stroke="#9A6236" stroke-width="4" opacity=".35"/>`).join("")
    + `<g filter="url(#dropS)"><rect x="80" y="120" width="300" height="220" rx="10" fill="#9ED8F2" stroke="${INK528}" stroke-width="8"/></g><path d="M230 120 V340 M80 230 H380" stroke="${INK528}" stroke-width="7"/>`
    + `<rect x="900" y="140" width="200" height="140" rx="8" fill="#F7E3B8" stroke="${INK528}" stroke-width="6"/><circle cx="960" cy="200" r="26" fill="#FFB13B"/><path d="M910 270 L980 210 L1030 250 L1090 200 V270Z" fill="#4FA23A"/>`;
  // A: the kettle's side table; the kettle's plug in socket A, water drops beside it (the tank sits here in the payoff instead)
  s += `<rect x="190" y="${RM528.kettle[1]}" width="260" height="22" rx="6" fill="#B07A4E" stroke="${INK528}" stroke-width="6"/><path d="M215 672 V800 M425 672 V800" stroke="${INK528}" stroke-width="12"/>`;
  s += TF(RM528.A[0], RM528.A[1], .5, sock528({}));
  if (!sf) s += TF(RM528.A[0], RM528.A[1], .5, plugIn528({ cord: "M0 60 V160 Q0 200 -60 200 H-220" })) + TF(RM528.kettle[0], RM528.kettle[1], .62, kettle528()) + [[400, 640, 0], [430, 646, .4], [372, 645, .7]].map(([x, y, p]) => drop528(x, y - 4 * Math.sin(t * 2 + p * 6), 1.1)).join("");
  // B: the floor lamp, its cord to socket B (frayed: the tear), or a new cord
  s += TF(RM528.B[0], RM528.B[1], .5, sock528({})) + TF(RM528.B[0], RM528.B[1], .5, plugIn528({ cord: "M0 60 V140 Q0 160 -40 160 H-300" }));
  s += cordW528(`M${RM528.lamp[0]} ${RM528.lamp[1]} Q660 845 700 815 L${RM528.B[0] - 20} 810`, 12);
  if (!sf) s += `<path d="M652 838 l8 -14 M660 840 l10 -10 M668 836 l4 -16" stroke="#C9803C" stroke-width="4" stroke-linecap="round"/><path d="M646 832 q6 -8 14 -4 q8 -6 14 2" stroke="${INK528}" stroke-width="3" fill="none"/>`;
  s += TF(RM528.lamp[0], RM528.lamp[1], .7, lamp528(t, { lit: 1 }));
  // C: the TV on its cabinet, its plug in socket C (the wall switch)
  s += TF(RM528.C[0], RM528.C[1], .5, sock528({ off: !!o.cOff })) + TF(RM528.C[0], RM528.C[1], .5, plugIn528({ col: "#3A3550", cc: "#3A3550", cord: "M0 60 V120 Q0 150 -60 150 H-280" }));
  s += TF(RM528.tv[0], RM528.tv[1], 1, tv528(t, { standby: st }));
  // D: two stacked adaptors and five plugs (or one plug)
  s += sf ? TF(RM528.D[0], RM528.D[1], .5, sock528({}) + plugIn528({ cord: "M0 60 V180" })) : TF(RM528.D[0], RM528.D[1], .5, stack528(t, { n: 5, glow: .35 }) + [-50, 50].map((x) => cordW528(`M${x} 30 V200`, 14)).join(""));
  // E: socket E beside the tank (in the payoff: one plug from the strip, and the tank across the room)
  s += TF(RM528.E[0], RM528.E[1], .5, sock528({})) + (sf ? TF(RM528.E[0], RM528.E[1], .5, plugIn528({ cord: "M0 60 V200" })) : "");
  const tk = sf ? RM528.tankSafe : RM528.tank;
  s += `<rect x="${tk[0] - 150}" y="${tk[1] - 30}" width="300" height="30" rx="6" fill="#6E4426" stroke="${INK528}" stroke-width="6"/><path d="M${tk[0] - 130} ${tk[1]} V${tk[1] + 120} M${tk[0] + 130} ${tk[1]} V${tk[1] + 120}" stroke="${INK528}" stroke-width="12"/>`
    + TF(tk[0], tk[1] - 30, .44, tank528(t, {}));
  return s; }

/* ================================================================ HAZARD 1: wet hands ================================================================ */
// full frame: a kitchen wall (tiles), the counter top at y 760; the socket at (1300, 470), its plug in; the hands (wrist at 300, 560) stopped well short
const WET528 = { sock: [1330, 450], wrist: [330, 560], k: 1.35 };
WET528.dots = () => `M${WET528.sock[0]} ${WET528.sock[1] + 70} V700 Q1330 752 1270 756 L900 756 Q780 756 700 690 L640 620`;   // down the cord, along the wet counter, up to the fingers
const wetBG528 = () => `<rect width="1920" height="1080" fill="#EAF2F4"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170} 0 V760" stroke="#D2E2E6" stroke-width="5"/>`).join("") + [...Array(5)].map((_, i) => `<path d="M0 ${i * 170} H1920" stroke="#D2E2E6" stroke-width="5"/>`).join("")
  + `<rect y="760" width="1920" height="320" fill="#C9D2DC"/><rect y="760" width="1920" height="26" fill="#E6ECF2" stroke="${INK528}" stroke-width="6"/>`;
function wetSet528(t, o = {}) { const [sx, sy] = WET528.sock, [wx, wy] = WET528.wrist, dry = clamp(o.dry || 0);
  let s;
  s = wetBG528() + cordW528(`M${sx} ${sy + 130} V700 Q${sx} 752 ${sx - 60} 756 L${sx - 620} 760`, 20) + TF(sx, sy, 1.3, sock528({}) + plugIn528({}));
  // the water on the counter (drips from the hands)
  if (dry < .98) s += OP(1 - dry, `<path d="M640 762 Q700 752 760 760 Q860 770 960 760 Q1060 752 1160 762" stroke="#7CC8F2" stroke-width="12" fill="none" stroke-linecap="round" opacity=".8"/>` + [[700, 770], [820, 774], [960, 770], [1100, 772]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${30 + 10 * (i % 2)}" ry="8" fill="#7CC8F2" opacity=".85"/>`).join(""));
  s += TF(wx, wy, WET528.k, hand528(t, { wet: 1 - dry, sleeve: "#E27A9A" }));
  if (o.trace) s += LAB528(redTrace(`M${wx + 140} ${wy - 170} a210 160 0 1 0 1 0`, clamp(o.trace), 9) + redTrace(`M${sx} ${sy - 150} a170 170 0 1 0 1 0`, clamp(o.trace - .3), 9));
  if (o.dots) { const u = clamp(o.dots); s += LAB528(`<path d="${WET528.dots()}" pathLength="1" stroke-dasharray="${n2(u)} 2" stroke="#fff" stroke-width="22" fill="none" stroke-linecap="round" opacity=".85"/>`
    + `<path d="${WET528.dots()}" pathLength="1" stroke-dasharray="${n2(u)} 2" stroke="${INK528}" stroke-width="0" fill="none"/>`
    + `<g clip-path="url(#wdc528)"><path d="${WET528.dots()}" stroke="#E1251B" stroke-width="12" fill="none" stroke-dasharray="2 26" stroke-linecap="round"/></g>`
    + `<clipPath id="wdc528"><path d="${WET528.dots()}" pathLength="1" stroke-dasharray="${n2(u)} 2" stroke="#000" stroke-width="40" fill="none"/></clipPath>`); }
  if (o.outline) s += LAB528(OP(clamp(o.outline), `<path d="M${wx - 60} ${wy - 100} Q${wx + 120} ${wy - 160} ${wx + 380} ${wy - 70} Q${wx + 400} ${wy} ${wx + 380} ${wy + 70} Q${wx + 120} ${wy + 140} ${wx - 60} ${wy + 100}" fill="none" stroke="#E1251B" stroke-width="7" stroke-dasharray="18 14"/>`));
  if (o.stop) s += xChip528((wx + 340 + sx - 120) / 2 + 40, sy + 10, 1.1);
  return s; }
const LAB528 = (s) => `<g data-lab="1">${s}</g>`;

/* ================================================================ HAZARD 2: frayed wires ================================================================ */
// full frame: the lamp at the left, its cord along the floor to a socket at the right; the tear at (960, 720)
const CD528 = { tear: [960, 722], sock: [1660, 400] };
function cordSet528(t, o = {}) { const [tx, ty] = CD528.tear, [sx, sy] = CD528.sock, nc = !!o.newCord, met = clamp(o.metal || 0), pla = clamp(o.plastic || 0);
  const cord = `M${sx} ${sy + 80} V600 Q${sx} 722 ${sx - 120} 722 L300 722 Q220 722 220 690`;
  let s = `<rect width="1920" height="1080" fill="url(#e528Wall)"/><rect y="640" width="1920" height="440" fill="url(#e528Floor)"/><path d="M0 640 H1920" stroke="${INK528}" stroke-width="7"/>`
    + TF(240, 700, .95, lamp528(t, { lit: 1 })) + TF(sx, sy, 1.0, sock528({}));
  s += pla > .02 ? `<path d="${cord}" stroke="#5BB8F0" stroke-width="${n2(44 + 8 * Math.sin(t * 5))}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${n2(.55 * pla)}"/>` : "";
  s += cordW528(cord, 34, nc ? "#FFFFFF" : "#F4F0E6") + TF(sx, sy, 1.0, plugIn528({}));
  if (!nc) { // the tear: the coating split open, bare copper strands splaying out
    s += `<path d="M${tx - 70} ${ty - 17} Q${tx - 40} ${ty - 34} ${tx - 10} ${ty - 22} L${tx + 10} ${ty - 30} Q${tx + 50} ${ty - 34} ${tx + 70} ${ty - 17} L${tx + 70} ${ty + 17} Q${tx + 40} ${ty + 34} ${tx} ${ty + 24} Q${tx - 40} ${ty + 34} ${tx - 70} ${ty + 17}Z" fill="#E6DCC8" stroke="${INK528}" stroke-width="5"/>`
      + (met > .02 ? `<ellipse cx="${tx}" cy="${ty}" rx="${n2(110 + 6 * Math.sin(t * 6))}" ry="60" fill="#FFC24A" opacity="${n2(.45 * met)}"/>` : "")
      + [-14, -7, 0, 7, 14].map((d, i) => `<path d="M${tx - 66} ${ty + d * .6} Q${tx - 20} ${ty + d * 2.4 + (i % 2 ? -6 : 6)} ${tx} ${ty + d * 1.6} T${tx + 66} ${ty + d * .6}" stroke="${INK528}" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${tx - 66} ${ty + d * .6} Q${tx - 20} ${ty + d * 2.4 + (i % 2 ? -6 : 6)} ${tx} ${ty + d * 1.6} T${tx + 66} ${ty + d * .6}" stroke="#E0913C" stroke-width="4" fill="none" stroke-linecap="round"/>`).join("")
      + `<path d="M${tx - 6} ${ty - 22} l-10 -24 M${tx + 14} ${ty - 26} l8 -22 M${tx - 2} ${ty + 24} l-8 20" stroke="#E0913C" stroke-width="5" stroke-linecap="round"/>`; }
  else s += `<path d="M${tx - 60} ${ty - 10} H${tx + 60}" stroke="#fff" stroke-width="6" opacity=".7" stroke-linecap="round"/>`;
  if (o.red) s += LAB528(redTrace(`M${sx} ${sy + 80} V600 Q${sx} 722 ${sx - 120} 722 L${tx + 80} 722`, clamp(o.red), 10));
  if (o.ring) s += LAB528(redTrace(ringTrace528(tx, ty, 120), clamp(o.ring), 9));
  if (o.tape) s += TF(tx + 260, ty + 160, 1, `<circle r="70" fill="#F2D06A" stroke="${INK528}" stroke-width="7"/><circle r="34" fill="#C9A44A" stroke="${INK528}" stroke-width="5"/><path d="M0 70 L80 110" stroke="#F2D06A" stroke-width="40"/>`);
  if (o.dnt) s += xChip528(tx, ty - 170, 1.0);
  return s; }
const ringTrace528 = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ================================================================ HAZARD 3: overloading ================================================================ */
// full frame: the socket at (960, 420) with two adaptors stacked and up to five plugs, their cords hanging down; behind the wall (o.xray) the
// ONE wire from the socket, with a row of beads for each plug switched on (all squeezing into the one wire)
const LD528 = { s: [1000, 600], k: 1.15 };
function loadSet528(t, o = {}) { const n = o.n === undefined ? 5 : o.n, on = o.on === undefined ? n : o.on, [sx, sy] = LD528.s, k = LD528.k, gl = clamp(o.glow || 0);
  const P5 = [[-50, 0], [50, 0], [-50, -150], [50, -150], [130, -230]];
  let s = `<rect width="1920" height="1080" fill="url(#e528Wall)"/><rect y="930" width="1920" height="150" fill="url(#e528Floor)"/><path d="M0 930 H1920" stroke="${INK528}" stroke-width="7"/>`;
  if (o.xray) { const X = 300, rows = Math.max(1, on);
    s += `<rect x="120" y="120" width="560" height="700" rx="20" fill="#2A2A4A" opacity=".88" stroke="#fff" stroke-width="6" stroke-dasharray="20 14"/>` + T(400, 180, "BEHIND THE WALL", 34, "#fff", { ls: 2 })
      + `<path d="M${sx - 40} ${sy} H680 M680 ${sy} H${X} V240" stroke="${INK528}" stroke-width="${16 + rows * 10}" fill="none" stroke-linejoin="round"/><path d="M${X} 240 V${sy} H${sx - 40}" stroke="#C9803C" stroke-width="${8 + rows * 8}" fill="none" stroke-linejoin="round"/>`;
    for (let r = 0; r < on; r++) { const off = (r - (on - 1) / 2) * 9; s += flow527(t + r * .13, `M${sx - 40} ${sy + off} H${X - off} V240`, 1, 10, 220); } }
  // the cords hang down to the floor; each switched-on plug's cord carries beads up into the socket
  P5.forEach(([x, y], i) => { if (i >= n) return; const cx = sx + x * k, top = sy + (y + 34) * k, d = `M${n2(cx)} 1080 V${n2(top)}`;
    s += cordW528(d, 14, ["#F4F4F0", "#3A3550", "#F4F4F0", "#E8EEF4", "#3A3550"][i]) + (i < on ? flow527(t + i * .2, d, 1, 12, 200) : ""); });
  s += warmGlow528(sx, sy - 80 * k, 260 * (.85 + .15 * Math.sin(t * 3)), gl * .9) + TF(sx, sy, k, stack528(t, { n, glow: 0 }));
  return s; }
// the spread: three sockets in a row, one plug in each (o.glow: what is left of the glow)
function spread528(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e528Wall)"/><rect y="930" width="1920" height="150" fill="url(#e528Floor)"/><path d="M0 930 H1920" stroke="${INK528}" stroke-width="7"/>`;
  [480, 960, 1440].forEach((x, i) => { s += cordW528(`M${x} 560 V1080`, 14, i === 1 ? "#3A3550" : "#F4F4F0") + flow527(t + i * .3, `M${x} 1080 V560`, 1, 12, 200) + TF(x, 470, 1.0, sock528({}) + plugIn528({ col: i === 1 ? "#3A3550" : "#FFFFFF" })); });
  return s; }

/* ================================================================ HAZARD 4: the fish tank ================================================================ */
// full frame: the tank on a cabinet (top y 770), right beside a wall socket at (1420, 640); the gap between them red-traced; o.flick: the
// time of the tail flick: three drops arc over the rim in slow motion, one lands on the cabinet next to the socket (never in it)
const TK528 = { x: 760, y: 770, sock: [1440, 640], land: [1300, 762] };
function tankSet528(t, o = {}) { const mv = clamp(o.moved || 0), x = TK528.x - 900 * eio(mv), [sx, sy] = TK528.sock;
  let s = `<rect width="1920" height="1080" fill="url(#e528Wall)"/><rect y="770" width="1920" height="310" fill="#8A5A36"/><rect y="770" width="1920" height="26" fill="#B07A4E" stroke="${INK528}" stroke-width="6"/>`
    + TF(sx, sy, .9, sock528({}));
  const fl = o.flick !== undefined ? clamp((t - o.flick) / .5) * (1 - clamp((t - o.flick - 1.2) / .5)) : 0;
  s += TF(x, TK528.y, 1, tank528(t, { lid: o.lid, flick: fl }));
  if (o.trace) s += LAB528(redTrace(`M${x + 300} 360 H${sx - 120} V770 H${x + 300}Z`, clamp(o.trace), 9));
  if (o.flick !== undefined && t >= o.flick) { const u = t - o.flick;   // the slow drops: from the rim at (x + 260, 350) over the top
    [[0, 1.0, 120, 230], [.25, 1.25, 90, 300], [.1, 1.6, 0, 0]].forEach(([d, T0, h, dx], i) => { const v = clamp((u - d) / T0); if (v <= 0) return;
      const [lx, ly] = i === 2 ? TK528.land : [x + 300 + dx * .4, 770], x0 = x + 270, y0 = 350, px = lerp(x0, lx, v), py = lerp(y0, ly, v) - (i === 2 ? 260 : h + 120) * Math.sin(Math.PI * v);
      s += v < 1 ? drop528(px, py, 1.5) : (i === 2 ? `<ellipse cx="${lx}" cy="${ly + 6}" rx="28" ry="7" fill="#7CC8F2" stroke="${INK528}" stroke-width="3"/>` : ""); }); }
  if (o.pour !== undefined && t >= o.pour) { const u = t - o.pour, a = clamp(u / .5) * (1 - clamp((u - 3.2) / .5));
    s += OP(a, TF(x - 120, 240, 1, `<g transform="rotate(${n2(40 * clamp(u / .6))})"><path d="M-70 -90 H50 L60 60 H-80Z" fill="#DDEFFA" stroke="${INK528}" stroke-width="7"/><path d="M50 -80 Q100 -70 90 -20" stroke="${INK528}" stroke-width="10" fill="none"/></g>`) + `<path d="M${x - 70} 280 Q${x - 40} 320 ${x - 20} 380" stroke="#7CC8F2" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/>`);
    // drips run down the outside, on the side beside the socket
    [0, .6, 1.2].forEach((d) => { const v = ((u - .8 - d) % 1.8) / 1.8; if (u > .8 + d) s += drop528(x + 306, lerp(400, 760, v), 1.2); }); }
  if (mv > .98) s += tick528(sx - 220, 520, 1.1, 1);
  return s; }

/* ================================================================ THE RIDE: dusk, the meter, the flat ================================================================ */
// the HDB block at dusk (full frame) with a glowing cable line from a distant, generic power station; o.flow
function dusk528(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e528Dusk)"/><circle cx="420" cy="760" r="120" fill="#FFD08A" opacity=".55"/><rect y="860" width="1920" height="220" fill="#3A4A3A"/>`;
  s += `<rect x="90" y="720" width="260" height="140" fill="#6A6A8A" stroke="${INK528}" stroke-width="6"/><rect x="150" y="640" width="60" height="80" fill="#7A7A9A" stroke="${INK528}" stroke-width="6"/><rect x="250" y="660" width="50" height="60" fill="#7A7A9A" stroke="${INK528}" stroke-width="6"/>`
    + T(220, 820, "POWER STATION", 26, "#fff", { ls: 2 });
  const line = `M350 760 L640 600 L960 640 L1240 560`;
  s += [640, 960].map((x, i) => `<path d="M${x} ${i ? 640 : 600} L${x - 40} 860 M${x} ${i ? 640 : 600} L${x + 40} 860 M${x - 30} ${i ? 700 : 660} H${x + 30}" stroke="#4A4A6A" stroke-width="8"/>`).join("")
    + `<path d="${line}" stroke="${INK528}" stroke-width="12" fill="none"/><path d="${line}" stroke="#FFE08A" stroke-width="5" fill="none" opacity=".8"/>` + flow527(t, line, o.flow === undefined ? 1 : o.flow, 12, 260);
  // the block: 12 storeys of lit windows
  s += `<rect x="1240" y="160" width="560" height="700" fill="#E9D9C0" stroke="${INK528}" stroke-width="8"/><rect x="1240" y="130" width="560" height="40" fill="#C9B89A" stroke="${INK528}" stroke-width="6"/>`;
  for (let r = 0; r < 12; r++) for (let c = 0; c < 6; c++) { const lit = hash(r * 7 + c, 3) > .25; s += `<rect x="${1268 + c * 88}" y="${190 + r * 54}" width="58" height="34" rx="4" fill="${lit ? "#FFD868" : "#6A6A8A"}" stroke="${INK528}" stroke-width="3"/>`; }
  return s; }
// the meter (origin its middle, 560 x 640): a cream panel, a round dial (the needle follows n), the units counter
function meter528(t, o = {}) { const n = o.n || 0, a = -120 + 240 * clamp(n / 15), shown = Math.round(n);
  let s = `<g filter="url(#drop)"><rect x="-280" y="-320" width="560" height="640" rx="40" fill="#FFF6E2" stroke="${INK528}" stroke-width="9"/></g>`
    + `<circle cx="0" cy="-60" r="200" fill="#FFFFFF" stroke="${INK528}" stroke-width="9"/>`;
  for (let i = 0; i <= 15; i++) { const b = (-120 + 16 * i - 90) * Math.PI / 180, r0 = i % 5 ? 168 : 150; s += `<path d="M${n2(Math.cos(b) * r0)} ${n2(-60 + Math.sin(b) * r0)} L${n2(Math.cos(b) * 188)} ${n2(-60 + Math.sin(b) * 188)}" stroke="${INK528}" stroke-width="${i % 5 ? 4 : 8}"/>`; }
  s += `<g transform="translate(0 -60) rotate(${n2(a)})"><path d="M-10 0 L0 -160 L10 0Z" fill="${TRACE_RED}" stroke="${INK528}" stroke-width="4"/></g><circle cx="0" cy="-60" r="20" fill="${INK528}"/>`
    + `<rect x="-170" y="170" width="340" height="110" rx="16" fill="#1A2A3A" stroke="${INK528}" stroke-width="7"/>` + `<text x="-40" y="250" text-anchor="middle" font-family="${FAM528}" font-weight="700" font-size="80" fill="#7CF29A">${shown}</text>` + T(90, 242, "UNITS", 38, "#7CF29A", { ls: 2 });
  return s; }
// a cut-away flat (origin its middle, 1400 x 640): bedroom | living room (the TV) | study (three chargers on a desk); o.lights [a, b, c]
function flatCut528(t, o = {}) { const L = o.lights || [1, 1, 1], tv = o.tv === undefined ? 1 : o.tv, ch = o.chg === undefined ? 1 : o.chg;
  let s = `<g filter="url(#drop)"><rect x="-700" y="-320" width="1400" height="640" rx="20" fill="#E9D9C0" stroke="${INK528}" stroke-width="9"/></g>`;
  [-466, 0, 466].forEach((x, i) => { const l = L[i]; s += `<rect x="${x - 220}" y="-300" width="440" height="600" fill="${l > .5 ? "#FFF0C4" : "#5A5A7A"}" stroke="${INK528}" stroke-width="5"/>`
    + `<path d="M${x} -300 V-250" stroke="${INK528}" stroke-width="5"/><circle cx="${x}" cy="-230" r="24" fill="${l > .5 ? "#FFF4B8" : "#AAB0C0"}" stroke="${INK528}" stroke-width="5"/>` + (l > .5 ? glow527(x, -230, 120, .8) : "")
    + `<rect x="${x - 220}" y="250" width="440" height="50" fill="${l > .5 ? "#C98E5A" : "#6A5A4A"}"/>`; });
  s += `<rect x="-640" y="120" width="260" height="130" rx="20" fill="#7FA8E8" stroke="${INK528}" stroke-width="6"/><rect x="-650" y="90" width="80" height="60" rx="14" fill="#fff" stroke="${INK528}" stroke-width="5"/>`;   // the bed
  s += TF(0, 160, .62, tv528(t, { standby: 1 })) + (tv > .5 ? `<rect x="-119" y="-15" width="238" height="133" fill="#5AB0F0"/><circle cx="-30" cy="50" r="30" fill="#FFD34D"/><path d="M-110 110 L-30 50 L40 90 L110 40 V118 H-110Z" fill="#4FA23A"/>` : "");
  s += `<rect x="300" y="110" width="330" height="24" fill="#B07A4E" stroke="${INK528}" stroke-width="5"/><path d="M320 134 V250 M610 134 V250" stroke="${INK528}" stroke-width="10"/>`
    + [350, 460, 570].map((x) => `<rect x="${x - 26}" y="70" width="52" height="40" rx="8" fill="#F4F4F0" stroke="${INK528}" stroke-width="5"/><circle cx="${x}" cy="90" r="7" fill="${ch > .5 ? "#3AE07A" : "#7A8A80"}"/>` + (ch > .5 ? `<circle cx="${x}" cy="90" r="16" fill="#3AE07A" opacity=".35"/>` : "")).join("");
  return s; }

/* ================================================================ people and props ================================================================ */
// a small electrician in blue work clothes and a yellow cap (origin the feet, about 420 tall); he never speaks (a calm smile, no mouth to move)
function elec528(t, o = {}) { const b = 3 * Math.sin(t * 2);
  return `<ellipse cx="0" cy="0" rx="90" ry="14" fill="${INK528}" opacity=".2"/><path d="M-50 0 V-150 M50 0 V-150" stroke="#2E4A8A" stroke-width="40" stroke-linecap="round"/><rect x="-80" y="${-310 + b}" width="160" height="180" rx="40" fill="#3E64B0" stroke="${INK528}" stroke-width="7"/>`
    + `<rect x="-40" y="${-290 + b}" width="80" height="60" rx="8" fill="#5A80CC" stroke="${INK528}" stroke-width="5"/><path d="M-80 ${-280 + b} Q-130 -220 -100 -170 M80 ${-280 + b} Q140 -240 150 -200" stroke="#3E64B0" stroke-width="34" fill="none" stroke-linecap="round"/>`
    + `<circle cx="0" cy="${-370 + b}" r="64" fill="url(#e528Skin)" stroke="${INK528}" stroke-width="7"/><path d="M-70 ${-385 + b} Q0 ${-470 + b} 70 ${-385 + b} Z" fill="#FFC21A" stroke="${INK528}" stroke-width="7"/><path d="M50 ${-392 + b} H110" stroke="#FFC21A" stroke-width="14" stroke-linecap="round"/>`
    + `<circle cx="-22" cy="${-366 + b}" r="7" fill="${INK528}"/><circle cx="22" cy="${-366 + b}" r="7" fill="${INK528}"/><path d="M-18 ${-338 + b} Q0 ${-326 + b} 18 ${-338 + b}" stroke="${INK528}" stroke-width="5" fill="none" stroke-linecap="round"/>`
    + (o.cord ? cordW528(`M150 -200 Q240 -160 230 -40 Q220 20 300 20`, 18, "#FFFFFF") : ""); }
// a hand towel (origin its middle); o.wipe 0..1 rubbing
const towel528 = (t, o = {}) => { const w = o.wipe ? 14 * Math.sin(t * 14) : 0; return `<g transform="translate(${n2(w)} 0)"><path d="M-110 -70 Q-120 0 -100 80 H100 Q120 0 110 -70Z" fill="#FF9AB0" stroke="${INK528}" stroke-width="7" stroke-linejoin="round"/><path d="M-104 50 H104 M-108 -40 H108" stroke="#fff" stroke-width="10" opacity=".8"/></g>`; };

/* ================================================================ the small hazard pictures, the counter ================================================================ */
// a hazard picture in a circle (origin the middle, radius about 110); i 0..3; o.safe: its safe version (a green ring)
function hazIcon528(t, i, o = {}) { const sf = !!o.safe, r = 110, cid = id528("hz"), sc = .23;
  const art = [() => wetSet528(t, { dry: sf ? 1 : 0 }), () => cordSet528(t, { newCord: sf }), () => sf ? spread528(t) : loadSet528(t, { glow: .8 }), () => tankSet528(t, { moved: sf ? 1 : 0 })][i];
  const fc = [[900, 560], [1000, 700], [960, 640], [1100, 600]][i];
  return `<clipPath id="${cid}"><circle r="${r}"/></clipPath><circle r="${r}" fill="#fff"/><g clip-path="url(#${cid})">${TF(-fc[0] * sc, -fc[1] * sc, sc, art())}</g><circle r="${r}" fill="none" stroke="${sf ? "#1F8A4C" : TRACE_RED}" stroke-width="12"/>`; }
// the counter: HAZARDS FOUND n/4 (origin its middle); n may be fractional while it turns
function counter528(t, n, o = {}) { const k = Math.floor(n + .001), w = 420;
  return `<g filter="url(#drop)"><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="60" fill="${INK528}"/></g>` + warn527(.56).replace("<g", `<g transform="translate(${-w / 2 + 62} 4)"><g`) + "</g>"
    + T(30, -8, "HAZARDS FOUND", 30, "#fff", { ls: 2 }) + T(30, 46, `${k} / 4`, 50, P.sun, { ls: 2 }); }

/* ================================================================ the card pictures ================================================================ */
// 1: drying hands with a towel, the kettle unplugged beside them; 2: a dry hand switching the TV off at the wall; 3: the power strip, five
// plugs, two adaptors stacked; 0: the ring's (a socket and a "?")
function cardPic528(t, n) { if (n === 0) return `<rect x="-400" y="-300" width="800" height="600" fill="#FFF4CC"/>` + TF(-80, 0, 1.3, sock528({})) + T(200, 80, "?", 260, INK528);
  if (n === 1) return `<rect x="-400" y="-300" width="800" height="600" fill="#E4F2F8"/>` + TF(160, 160, 1.2, kettle528()) + TF(-260, 10, .9, hand528(t, {})) + TF(-60, 20, 1.2, towel528(t, { wipe: 1 })) + tick528(260, -170, .9);
  if (n === 2) return `<rect x="-400" y="-300" width="800" height="600" fill="#EEE6FA"/>` + TF(-180, 120, .62, tv528(t, { standby: 0 })) + TF(210, -40, 1.1, sock528({ off: 1 }) + plugIn528({ col: "#3A3550", cord: "M0 60 V240" }))
    + TF(330, -120, .7, hand528(t, {}), 200) + tick528(-300, -200, .8);
  return `<rect x="-400" y="-300" width="800" height="600" fill="#FFE9DC"/>` + TF(0, 120, 1.0, stack528(t, { n: 5, glow: .8 }) + [-50, 50].map((x) => cordW528(`M${x} 30 V300`, 14)).join("")); }

/* ================================================================ Pip's MY NOTES (three statements, the mistake on LINE 2) ================================================================ */
const NOTES528 = [["Switch off the lights when", "you leave a room."], ["A TV that is switched on but not", "being used uses no electricity."], ["Get an electrician to", "replace frayed wires."]];
const NX528 = -640, NTS528 = 50;
function easelP528(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK528, z = NTS528) => `<text x="${n2(x)}" y="${y}" font-family="${FAM528}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#6A3FB8"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 66 : 0, band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826, y2 = y1 + 164, y3 = y2 + 164 + g;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX528, y1 + 62, NOTES528[0][0]) + row(NX528, y1 + 120, NOTES528[0][1]);
  // line 2: "being used " then the struck part "uses no electricity."
  const p0 = "being used ", xa = NX528 + tw(p0, NTS528, 700, FAM528), xe = NX528 + tw(NOTES528[1][1], NTS528, 700, FAM528), grey = st > .5 ? "#8E86A8" : INK528;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX528, y2 + 60, NOTES528[1][0]) + row(NX528, y2 + 118, p0) + row(xa, y2 + 118, "uses no electricity.", grey);
  if (st > .02) s += `<path d="M${n2(xa - 8)} ${y2 + 102} H${n2(xa - 8 + (xe - xa + 16) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "still uses electricity.", fz = 44, w = tw(f1, fz, 700, FAM528), cid = id528("pfx");
    s += `<clipPath id="${cid}"><rect x="${n2(xa - 40)}" y="${y2 + 130}" width="${n2(fx * (w + 120))}" height="66"/></clipPath><g clip-path="url(#${cid})"><path d="M${n2(xa - 30)} ${y2 + 150} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${n2(xa + 6)}" y="${y2 + 180}" font-family="${FAM528}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX528, y3 + 60, NOTES528[2][0]) + row(NX528, y3 + 118, NOTES528[2][1]);
  // the doodles: a light switch, a TV with its red light, a cord with a tear
  const bx = 590, red = st > .02 ? 1 : .6 + .4 * Math.sin(t * 4);
  s += `<g transform="translate(${bx} ${y1 + 74}) scale(.42)">${sock528({ off: 1, noHoles: 1 })}</g>` + `<g transform="translate(${bx} ${y2 + 130}) scale(.3)">${tv528(t, { standby: red })}</g>`
    + `<g transform="translate(${bx} ${y3 + 74})">${cordW528("M-110 0 H110", 16)}<path d="M-12 -8 l8 -12 M2 -8 l2 -14 M12 -6 l8 -10" stroke="#E0913C" stroke-width="4" stroke-linecap="round"/></g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK528}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><path d="M-470 0 h-40 M470 0 h40" stroke="#6E4426" stroke-width="16" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#E8DEFA"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#6A3FB8", { a: "start", ls: 5 }) + s; }

/* ================================================================ SAFE HANDS ================================================================ */
// the badge (origin its middle, 1500 x 760): left: a socket with a fork poking at it, crossed; right: an appliance (a toaster) with its cover
// unscrewed, crossed. o.a / o.b how far each panel has come in
function safe528(t, o = {}) { const a = clamp(o.a === undefined ? 1 : o.a), b = clamp(o.b === undefined ? 1 : o.b), X = `<path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke="${TRACE_RED}" stroke-width="26" stroke-linecap="round" opacity=".92"/>`;
  let s = `<g filter="url(#drop)"><rect x="-750" y="-380" width="1500" height="760" rx="44" fill="#FFF8EA" stroke="${INK528}" stroke-width="10"/></g>`
    + `<rect x="-750" y="-380" width="1500" height="150" rx="44" fill="${P.sun}" stroke="${INK528}" stroke-width="10"/><rect x="-745" y="-290" width="1490" height="56" fill="${P.sun}"/>`
    + TF(-330, -305, .9, warn527()) + T(60, -276, "SAFE HANDS", 92, INK528, { ls: 6 }) + TF(440, -305, .9, warn527());
  const bob = (i) => n2(5 * Math.sin(t * 2.2 + 2.1 * i));
  const fork = `<g transform="translate(160 -10) rotate(-20)"><rect x="0" y="-12" width="150" height="24" rx="10" fill="#B8C0CA" stroke="${INK528}" stroke-width="5"/><path d="M0 -14 H-70 M0 0 H-70 M0 14 H-70" stroke="#B8C0CA" stroke-width="9" stroke-linecap="round"/></g>`;
  const toaster = `<rect x="-150" y="-80" width="300" height="170" rx="40" fill="#E8EEF4" stroke="${INK528}" stroke-width="7"/><path d="M-90 -80 V-60 M0 -80 V-60" stroke="${INK528}" stroke-width="10"/>`
    + `<g transform="translate(40 -150) rotate(-24)"><rect x="-150" y="-20" width="300" height="40" rx="14" fill="#CFD6DE" stroke="${INK528}" stroke-width="6"/></g><g transform="translate(190 -40) rotate(30)"><rect x="-8" y="-60" width="16" height="80" fill="#B8C0CA" stroke="${INK528}" stroke-width="4"/><rect x="-18" y="20" width="36" height="70" rx="10" fill="#E8304A" stroke="${INK528}" stroke-width="5"/></g>`;
  s += OP(a, TF(-370, 60 + bob(0), .9, sock528({}) + fork) + TF(-370, 60, 1, X) + TF(-370, 290, 1, tpill(0, 0, "NEVER POKE A SOCKET", 34, "#fff", "#5A5470", { w: 700 })));
  s += OP(b, TF(370, 60 + bob(1), .95, toaster) + TF(370, 60, 1, X) + TF(370, 290, 1, tpill(0, 0, "NEVER OPEN AN APPLIANCE", 34, "#fff", "#5A5470", { w: 700 })));
  return s; }
