// e3art.js: TheOneApp, ADVENTURE S1 EP3 "The Garden Show Shuffle" (2 Dec 2026): every new prop and science picture, in code (as every
// set prop in the series): the two show beds (FLOWERING PLANTS / NON-FLOWERING PLANTS), the judges' table and rosettes, the dark
// mushroom shed, FERNANDO (a bird's nest fern: broad wavy strap leaves in a rosette) and his leaf's underside (lines of brown spore bags),
// the spore-bag ride (big brown sacks, one see-through, the spore storm, the slide, damp soil, a tiny new fern unrolling), the water
// clover (hard spore cases near the base of its stalks) and the water hyacinth (purple flowers), the chilli plant (red chillies, one
// small white flower), the chilli-flower ride (petals like walls, then the green base swelling into a chilli with pale seeds), a lemon,
// a mango and a chilli cut open (seeds), Uncle Lim's papaya plant, the papaya cut open (black seeds), the radio, the cactus (needle-like
// leaves, a thick green stem; a bud, a pink flower) on the ROCKS AND DECORATIONS pile, the plant-parts label lines, grass (a tray, a clump
// with roots, tall uncut grass with feathery flower heads by the fence), a rice plant and a rice bowl, the grass-cutter, the rain tree in
// pink flower, the fish picture, the mock-epic, the judges. Reused from EP2 (e2art.js): the mushroom log, the moss, the spore print,
// the SAME / DIFFERENT board, the pond. Science: P3-definitions 2.5, 2.6, 2.7, 2.8, 2.25; the monograph's grass and "usually".
/* ---------------- the show ---------------- */
// a raised show bed with its sign; o.col
const showBed = (t, label, col) => shadowE(330, 16) + `<rect x="-320" y="-90" width="640" height="90" rx="14" fill="#B9854A" ${OL(7)}/><rect x="-300" y="-110" width="600" height="40" rx="12" fill="#6E4A2E" ${OL(6)}/>`
  + `<rect x="-12" y="-300" width="24" height="200" fill="#8A6A4A" ${OL(5)}/><rect x="${-tw(label, 40, 700) / 2 - 36}" y="-360" width="${tw(label, 40, 700) + 72}" height="80" rx="14" fill="${col}" ${OL(6)}/>` + T(0, -306, label, 40, "#fff", { ls: 1 });
const rosette = (txt = "1ST", col = "#E5363A") => `<path d="M-30 30 L-46 120 L-14 96 L0 130 L14 96 L46 120 L30 30 Z" fill="${col}" ${OL(4)}/>` + [...Array(14)].map((_, i) => `<ellipse cx="0" cy="-60" rx="18" ry="34" fill="${col}" stroke="${INK4}" stroke-width="3" transform="rotate(${i * 25.7})"/>`).join("") + `<circle r="56" fill="#FFF8EA" ${OL(5)}/>` + T(0, Math.min(14, 14), txt, Math.min(30, 30 * 90 / tw(txt, 30, 700)), col);
const judgesTable = (t) => shadowE(300, 14) + `<rect x="-300" y="-160" width="600" height="40" rx="10" fill="#FFF8EA" ${OL(6)}/><rect x="-290" y="-120" width="580" height="120" fill="#43BF6C" ${OL(6)}/>` + T(0, -40, "JUDGES", 46, "#fff", { ls: 4 }) + TF(-180, -170, .45, rosette("1ST")) + TF(180, -170, .45, rosette("BEST", "#3A8DFF"));
// the residents who judge (non-speaking): round figures in sun hats with clipboards
function judgesP(t, n = 3) { let s = ""; for (let i = 0; i < n; i++) { const x = -260 + i * 260, b = 4 * Math.sin(t * 2.4 + i); s += `<g transform="translate(${x} ${n2(b)})"><rect x="-70" y="-320" width="140" height="320" rx="60" fill="${["#7F9DBF", "#E58A5C", "#5B3FD9"][i % 3]}" ${OL(6)}/><circle cx="0" cy="-380" r="64" fill="${["#F2D2B0", "#C99A6A", "#E8B98A"][i % 3]}" ${OL(6)}/><ellipse cx="0" cy="-424" rx="120" ry="26" fill="#F5E2A8" ${OL(5)}/><path d="M-60 -430 Q0 -520 60 -430 Z" fill="#F5E2A8" ${OL(5)}/><rect x="40" y="-230" width="90" height="120" rx="8" fill="#B98846" ${OL(4)}/></g>`; } return s; }
// the dark mushroom shed (full frame): planks, a slit of light, shelves; o.door 0..1 (the door opens: light pours in from the left)
function shedSet(t, o = {}) { const d = o.door === undefined ? 1 : o.door; let s = `<rect width="1920" height="1080" fill="#2A1E16"/>` + [...Array(12)].map((_, i) => `<rect x="${i * 160}" y="0" width="156" height="1080" fill="${i % 2 ? "#33251B" : "#2E2118"}"/>`).join("")
    + `<rect x="0" y="860" width="1920" height="220" fill="#1E140E"/><rect x="1300" y="380" width="520" height="24" fill="#5A4030"/><rect x="1300" y="600" width="520" height="24" fill="#5A4030"/>`;
  if (d > 0) s += `<path d="M0 0 L${n2(560 * d)} 0 L${n2(1200 * d)} 1080 L0 1080 Z" fill="#FFE9A8" opacity="${n2(.22 * d)}"/><rect x="0" y="0" width="${n2(70 * d)}" height="1080" fill="#FFF3C8" opacity=".5"/>`;
  return s; }
/* ---------------- FERNANDO, the bird's nest fern ---------------- */
// a rosette of broad, wavy, bright green strap leaves with dark midribs, in a pot; o.k; o.gloss (polished: a shine)
function fernando(t, o = {}) { const sw = Math.sin(t * 1.1) * 2; let s = o.nopot ? "" : shadowE(120, 12);
  for (const [a, L, w] of [[-62, 300, 56], [-38, 360, 64], [-14, 400, 70], [12, 390, 68], [36, 350, 62], [60, 290, 54], [-80, 220, 46], [80, 230, 46]]) {
    const wav = (i) => n2(w * (1 - i / 7) + 6 * Math.sin(i * 2.2 + t)), pts = [0, 1, 2, 3, 4, 5, 6].map((i) => [-L * i / 6, i]);
    const R = pts.map(([y, i]) => `${wav(i) * .5} ${n2(y)}`).join(" L"), Lf = pts.slice().reverse().map(([y, i]) => `${-wav(i) * .5} ${n2(y)}`).join(" L");
    s += `<g transform="translate(0 -96) rotate(${n2(a + sw * (a > 0 ? 1 : -1) * .5)})"><path d="M${R} L0 ${-L - 30} L${Lf} Z" fill="#5CC04E" stroke="#2E7A2E" stroke-width="5" stroke-linejoin="round"/><path d="M0 0 L0 ${-L - 20}" stroke="#2A4A1E" stroke-width="6"/>${o.gloss ? `<path d="M${n2(w * .12)} -40 L${n2(w * .12)} ${-L * .7}" stroke="#fff" stroke-width="6" opacity="${n2(.4 + .3 * Math.sin(t * 6))}"/>` : ""}</g>`; }
  return s + (o.nopot ? "" : potT(190, 110, "#8B6F5A")) + (o.tag ? TF(0, -55, .8, o.tag) : ""); }
// the underside of one of Fernando's leaves (close): a long strap leaf, lines of brown bumps (spore bags) along the side veins
function fernLeafUnder(t, o = {}) { let s = `<path d="M-720 0 C -400 -200 400 -220 760 -30 C 400 200 -400 210 -720 0 Z" fill="#7FCB6A" stroke="#2E7A2E" stroke-width="8"/><path d="M-720 0 C -300 -20 300 -30 760 -30" stroke="#2A4A1E" stroke-width="12" fill="none"/>`;
  for (let i = 0; i < 14; i++) { const x = -560 + i * 90; for (const sg of [-1, 1]) { s += `<path d="M${x} ${-6 - i * 2} L${x + 50} ${sg * 150}" stroke="#4E9A3E" stroke-width="4"/>`;
      for (let j = 1; j < 5; j++) { const u = j / 5; s += `<ellipse cx="${n2(x + 50 * u)}" cy="${n2(-6 - i * 2 + (sg * 150 + 6 + i * 2) * u)}" rx="9" ry="6" fill="#8A4E22" stroke="#5A2E10" stroke-width="2"/>`; } } }
  return s; }
// a big brown spore bag (the ride): o.see (see-through: packed with dots), o.split 0..1 (cracks open, spores pour)
function sporeBag(t, o = {}) { const sp = o.split || 0; let s = `<ellipse cx="0" cy="-150" rx="150" ry="160" fill="${o.see ? "#E8C9A0" : "#9A5A2A"}" fill-opacity="${o.see ? .55 : 1}" ${OL(8)}/><path d="M-110 -240 Q-60 -300 0 -305" stroke="#fff" stroke-width="10" fill="none" opacity=".3"/>`;
  if (o.see) for (let i = 0; i < 40; i++) s += `<circle cx="${n2(((i * 47) % 220) - 110)}" cy="${n2(-150 + ((i * 31) % 220) - 110)}" r="9" fill="#7A3E12"/>`;
  if (sp > 0) { s += `<path d="M-30 -300 L0 -250 L-20 -200 L10 -150" stroke="${INK4}" stroke-width="8" fill="none"/>`; for (let i = 0; i < 24; i++) { const a = -Math.PI / 2 + (i / 24 - .5) * 2.4, r = 40 + 500 * sp * ((i * 37) % 10 / 10 + .3); s += `<circle cx="${n2(Math.cos(a) * r * .7)}" cy="${n2(-300 + Math.sin(a) * r)}" r="8" fill="#8A4E22"/>`; } }
  return s; }
// the spore-bag world under the leaf: the leaf's underside as a green ceiling, rows of sacks hanging, a green light
function sporeWorld(t, o = {}) { let s = `<defs><linearGradient id="swG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3E8A3E"/><stop offset="1" stop-color="#9FD88A"/></linearGradient></defs><rect width="1920" height="1080" fill="url(#swG)"/>`
    + [...Array(7)].map((_, i) => `<path d="M${-100 + i * 320} 0 L${200 + i * 320} 1080" stroke="#5DAA4E" stroke-width="22" opacity=".45"/>`).join("") + `<rect x="0" y="900" width="1920" height="180" fill="#6FB65A" ${OL(6)}/>`;
  const bags = [[180, 620, .9], [560, 560, 1.1], [1000, 600, 1.0], [1400, 560, 1.15], [1760, 620, .9]];
  bags.forEach(([x, y, k], i) => { const sp = clamp((o.split || 0) * 1.4 - i * .12); s += TF(x, y + 6 * Math.sin(t * 1.3 + i), k, sporeBag(t, { see: o.see && i === 2, split: sp })); });
  if (o.storm) for (let i = 0; i < 160; i++) { const u = ((t * .7) + i / 160) % 1; s += `<circle cx="${n2((i * 89) % 1920 + 80 * Math.sin(t + i))}" cy="${n2(-40 + 1150 * u)}" r="${5 + i % 5}" fill="#8A4E22" opacity="${n2(o.storm * (.5 + .5 * Math.sin(i)))}"/>`; }
  return s; }
// damp soil with spores settled; o.fern 0..1 (a tiny new fern unrolls its first leaf), o.trace (the red trace back to one spore)
function dampSoil(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#B9D9A8"/><rect x="0" y="620" width="1920" height="460" fill="#6E4A2E" ${OL(6)}/>` + [...Array(70)].map((_, i) => `<circle cx="${(i * 131) % 1920}" cy="${640 + (i * 53) % 420}" r="${5 + i % 4}" fill="#8A4E22"/>`).join("")
    + [...Array(18)].map((_, i) => `<ellipse cx="${(i * 233) % 1920}" cy="${700 + (i * 71) % 300}" rx="40" ry="10" fill="#5A3A22" opacity=".5"/>`).join("");
  const f = o.fern || 0; if (f > 0) { const u = clamp(f * 1.4); s += `<g transform="translate(960 640)"><circle cx="0" cy="10" r="10" fill="#8A4E22" ${OL(3)}/><path d="M0 0 Q-6 ${-90 * u} ${10 * u} ${-180 * u}" stroke="#3E8A2E" stroke-width="12" fill="none" stroke-linecap="round"/>`
    + (u > .5 ? `<g transform="translate(${10 * u} ${-180 * u}) scale(${n2(clamp((u - .5) * 2))})"><path d="M0 0 C 70 -20 120 30 90 70 C 60 60 20 30 0 0 Z" fill="#6CC04A" stroke="#2E7A2E" stroke-width="5"/><path d="M0 0 C -40 -40 -10 -80 30 -60" stroke="#2E7A2E" stroke-width="10" fill="none" stroke-linecap="round"/></g>` : `<circle cx="${10 * u}" cy="${-180 * u}" r="${16 * u}" fill="none" stroke="#3E8A2E" stroke-width="10"/>`) + `</g>`; }
  return s; }
/* ---------------- the pond plants ---------------- */
// water clover: four round leaflets on long stalks, floating; o.cases (the hard brown spore cases near the base of the stalks)
function waterClover(t, o = {}) { let s = ""; for (const [a, L] of [[-40, 200], [-12, 240], [16, 230], [42, 190]]) { s += `<g transform="rotate(${n2(a + 2 * Math.sin(t + a))})"><path d="M0 0 L0 ${-L}" stroke="#4E9A3E" stroke-width="7"/>`
      + [0, 90, 180, 270].map((r) => `<path d="M0 ${-L} q-34 -40 0 -62 q34 22 0 62 Z" fill="#6CC04A" stroke="#2E7A2E" stroke-width="4" transform="rotate(${r + 45} 0 ${-L})"/>`).join("") + `</g>`; }
  if (o.cases) s += [[-34, -24], [-14, -40], [12, -30], [30, -18]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="20" fill="#6B3E1E" ${OL(4)}/>`).join("");
  return s + `<ellipse cx="0" cy="6" rx="90" ry="14" fill="#2B6FD0" opacity=".35"/>`; }
// the water hyacinth: glossy round leaves with puffy stalks, a spike of purple flowers
function waterHyacinth(t) { let s = ""; for (const [a, h] of [[-50, 130], [-20, 160], [15, 150], [48, 120]]) s += `<g transform="rotate(${a})"><path d="M-16 0 Q-26 ${-h * .5} 0 ${-h} Q26 ${-h * .5} 16 0 Z" fill="#7AC060" ${OL(4)}/><ellipse cx="0" cy="${-h - 50}" rx="54" ry="60" fill="#4FAE52" ${OL(5)}/></g>`;
  s += `<path d="M0 -120 L0 -330" stroke="#4E9A3E" stroke-width="10"/>` + [...Array(8)].map((_, i) => TF(i % 2 ? 30 : -30, -200 - i * 18, .7 + .3 * Math.sin(i), [0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="0" cy="-16" rx="12" ry="18" fill="#9B6BDB" stroke="#5B3FA0" stroke-width="2" transform="rotate(${r})"/>`).join("") + `<circle r="6" fill="#FFD23F"/>`)).join("");
  return s + `<ellipse cx="0" cy="6" rx="110" ry="16" fill="#2B6FD0" opacity=".35"/>`; }
/* ---------------- the chilli plant, its flower, the fruits ---------------- */
const chilli = (k = 1, col = "#E5363A", rot = 0) => `<g transform="rotate(${rot}) scale(${k})"><path d="M0 0 C 18 30 20 90 -6 150 C -14 100 -18 40 0 0 Z" fill="${col}" ${OL(4)}/><path d="M-8 -6 L8 -6 L4 6 L-4 6 Z" fill="#3E8A2E" ${OL(3)}/><path d="M0 -6 Q4 -24 14 -30" stroke="#3E8A2E" stroke-width="5" fill="none"/></g>`;
const chilliFlower = (k = 1) => `<g transform="scale(${k})">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-22" rx="14" ry="22" fill="#FFFFFF" stroke="#9AA6B2" stroke-width="3" transform="rotate(${r})"/>`).join("")}<circle r="9" fill="#F5E2A8" stroke="#9AA6B2" stroke-width="2"/></g>`;
// the chilli plant in a pot: leaves, red chillies; o.flower (one small white flower at the top), o.k, o.roots, o.lab ([t0s] the plant-part labels)
function chilliPlant(t, o = {}) { const sw = Math.sin(t * 1.2) * 1.5; let s = shadowE(130, 12);
  if (o.roots) s += `<rect x="-130" y="0" width="260" height="180" rx="14" fill="#8A5E3E" ${OL(6)}/>` + [[-50, 140], [0, 160], [50, 140], [-90, 100], [90, 100]].map(([x, y]) => `<path d="M0 6 Q${x * .5} ${y * .5} ${x} ${y}" stroke="#F1E2C2" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("");
  s += `<g transform="rotate(${n2(sw)})"><path d="M0 0 L0 -300 M0 -120 L-90 -210 M0 -170 L90 -250" stroke="#3E8A2E" stroke-width="12" stroke-linecap="round"/>`;
  [[-110, -220, -30], [100, -260, 30], [-60, -300, -10], [40, -320, 15], [-130, -150, -40], [120, -180, 40]].forEach(([x, y, r]) => { s += `<path d="M${x} ${y} c 30 -40 90 -40 110 -10 c -30 30 -80 34 -110 10 Z" fill="#4FAE52" stroke="#2E7A2E" stroke-width="4" transform="rotate(${r} ${x} ${y})"/>`; });
  if (o.chillies !== false) [[-80, -200, 12], [90, -240, -14], [20, -280, 6], [-30, -170, -8]].forEach(([x, y, r]) => { s += TF(x, y, .9, chilli(1, "#E5363A", r)); });
  if (o.flower) s += TF(4, -312, 1.2, chilliFlower());
  s += `</g>` + potT(190, 110, "#C9683A");
  if (o.lab) { const L = [["FLOWER", 4, -312, -240, -420], ["LEAF", 100, -260, 300, -360], ["FRUIT", -80, -150, -320, -120], ["STEM", 0, -100, 280, -100], ["ROOT", 40, 150, 300, 150]];
    L.forEach(([n, px, py, lx, ly], i) => { if (t >= o.lab[i] - .02) s += `<g data-lab="1">${TF(0, 0, 1, `<path d="M${px} ${py} L${lx} ${ly}" stroke="${INK4}" stroke-width="5"/>` + TF(lx, ly, spring(t, o.lab[i], .35), tpill(0, 0, n, 40, "#fff", INK4, { w: 700 })))}</g>`; }); }
  return s; }
// fruits cut open, seeds traced: o.kind "mango" | "lemon" | "chilli" | "papaya"
function fruitCut(t, kind, o = {}) { let s = "";
  if (kind === "lemon") s = `<circle r="120" fill="#FFE24A" ${OL(7)}/><circle r="100" fill="#FFF3A0"/>` + [...Array(10)].map((_, i) => `<path d="M0 0 L${n2(96 * Math.cos(i * .628))} ${n2(96 * Math.sin(i * .628))}" stroke="#FFE24A" stroke-width="6"/>`).join("") + [[-30, -20], [24, 30], [10, -40]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="14" fill="#FFF8EA" ${OL(3)}/>`).join("");
  if (kind === "mango") s = `<ellipse rx="110" ry="160" fill="#FFB43A" ${OL(7)}/><ellipse rx="92" ry="140" fill="#FFCF5A"/><ellipse rx="46" ry="96" fill="#F5E2A8" ${OL(5)}/>`;
  if (kind === "chilli") s = `<path d="M-40 -160 C 60 -160 70 60 0 180 C -70 60 -140 -160 -40 -160 Z" fill="#E5363A" ${OL(7)}/><path d="M-26 -130 C 40 -130 44 40 0 140 C -44 40 -90 -130 -26 -130 Z" fill="#FF8A80"/>` + [...Array(9)].map((_, i) => `<ellipse cx="${-14 + (i % 3) * 12}" cy="${-80 + i * 22}" rx="8" ry="6" fill="#FFF3C0" ${OL(2)}/>`).join("");
  if (kind === "papaya") s = `<ellipse rx="150" ry="220" fill="#FFB43A" ${OL(7)}/><ellipse rx="130" ry="200" fill="#FF8A3A"/><ellipse rx="60" ry="130" fill="#FFB07A"/>` + [...Array(26)].map((_, i) => `<circle cx="${n2(Math.cos(i * 2.4) * 38 * ((i % 5) / 5 + .3))}" cy="${n2(-100 + i * 8)}" r="11" fill="#1E1A22" ${OL(2)}/>`).join("");
  return s; }
// the inside of the chilli flower (the ride): white petals rising like walls round a green base; o.drop 0..1 (petals fall away), o.swell 0..1
// (the green base swells into a long green chilli round them), o.seeds 0..1 (pale seeds form round their feet)
function flowerWorld(t, o = {}) { const dr = o.drop || 0, sw = o.swell || 0; let s = `<rect width="1920" height="1080" fill="${sw > .3 ? "#2E6A2A" : "#DFF2FF"}"/>`;
  if (sw < 1) for (let i = 0; i < 5; i++) { const f = clamp(dr * 1.6 - i * .15), x = 160 + i * 400; s += `<g transform="translate(${x} ${n2(1100 + 1400 * f * f)}) rotate(${n2((i - 2) * 14 + 80 * f * (i % 2 ? 1 : -1))})" opacity="${n2(1 - sw)}"><path d="M0 0 C -260 -300 -200 -900 0 -1000 C 200 -900 260 -300 0 0 Z" fill="#FFFFFF" stroke="#C9D6E3" stroke-width="10"/><path d="M0 -40 L0 -900" stroke="#E8EEF4" stroke-width="12"/></g>`; }
  s += `<path d="M-60 1080 Q960 ${n2(820 - 60 * sw)} 1980 1080 Z" fill="#7AC060" ${OL(8)}/>`;
  if (sw > 0) { const k = eo(sw); s += `<path d="M0 ${n2(1080 - 1080 * k)} Q960 ${n2(-200 * k)} 1920 ${n2(1080 - 1080 * k)} L1920 0 L0 0 Z" fill="#3E8A2E" opacity="${n2(k)}"/><path d="M${n2(-200 + 200 * k)} 1080 Q${n2(200 * k)} 300 960 ${n2(160 - 60 * k)} Q${n2(1920 - 200 * k)} 300 ${n2(2120 - 200 * k)} 1080 Z" fill="#4FAE52" opacity="${n2(.5 * k)}" stroke="#2E6A2A" stroke-width="12"/>`; }
  const sd = o.seeds || 0; if (sd > 0) for (let i = 0; i < 16; i++) { const u = clamp(sd * 1.5 - i * .04); s += TF(120 + i * 115, 1010 - (i % 3) * 26, u, `<ellipse rx="34" ry="24" fill="#FFF3C0" ${OL(4)}/>`); }
  return s; }
/* ---------------- Uncle Lim's papaya, the radio ---------------- */
function papayaPlant(t, o = {}) { const sw = Math.sin(t * 1.0) * 1.5, ripe = o.ripe || 0; let s = shadowE(140, 12) + potT(220, 130, "#C9683A") + `<g transform="rotate(${n2(sw)})"><path d="M-14 -120 L-10 -640 L10 -640 L14 -120 Z" fill="#9AAE6A" ${OL(6)}/>` + [...Array(6)].map((_, i) => `<path d="M0 ${-200 - i * 70} h12" stroke="#7A8E4A" stroke-width="5"/>`).join("");
  for (const [a, L] of [[-70, 300], [-35, 340], [0, 300], [35, 340], [70, 300]]) s += `<g transform="translate(0 -630) rotate(${a})"><path d="M0 0 L0 ${-L}" stroke="#7A9E4A" stroke-width="8"/><g transform="translate(0 ${-L})">${[-50, -25, 0, 25, 50].map((r) => `<path d="M0 0 L${n2(110 * Math.sin(r * .0174))} ${n2(-110 * Math.cos(r * .0174))}" stroke="#4FAE52" stroke-width="44" stroke-linecap="round"/>`).join("")}<circle r="30" fill="#4FAE52"/></g></g>`;
  if (!o.picked) s += `<ellipse cx="34" cy="-540" rx="44" ry="74" fill="${ripe > .5 ? "#FFC23A" : "#6CBE3A"}" ${OL(6)}/>`;
  if (o.flowers) s += [[-30, -600], [30, -610], [0, -580]].map(([x, y]) => TF(x, y, .7, [0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-16" rx="10" ry="16" fill="#FFF8EA" stroke="#C9B48A" stroke-width="2" transform="rotate(${r})"/>`).join("") + `<circle r="6" fill="#FFD23F"/>`)).join("");
  return s + `</g>`; }
const radioP = (t) => shadowE(150, 10) + `<rect x="-150" y="-170" width="300" height="170" rx="24" fill="#C8702E" ${OL(7)}/><circle cx="-60" cy="-86" r="50" fill="#5A3A22" ${OL(5)}/><circle cx="-60" cy="-86" r="${n2(30 + 4 * Math.sin(t * 16))}" fill="#3A2A20"/><rect x="20" y="-140" width="100" height="50" rx="8" fill="#FFF3C8" ${OL(4)}/><path d="M-110 -170 L-60 -250" stroke="${INK4}" stroke-width="6"/>`;
const newspaper = (t) => `<g transform="rotate(${n2(25 * Math.sin(t * 8))})"><path d="M0 0 L160 -40 L180 60 L20 100 Z" fill="#F3EEE2" ${OL(5)}/><path d="M30 10 L150 -20 M34 34 L154 4 M38 58 L158 28" stroke="#9AA0A8" stroke-width="5"/></g>`;
/* ---------------- the cactus ---------------- */
// a thick green stem with ribs and needle-like leaves (spines); o.bud 0..1, o.bloom 0..1 (a bright pink flower opens on top), o.trace
function cactusP(t, o = {}) { let s = shadowE(120, 12) + potT(200, 110, "#D9784A") + `<path d="M-90 -110 C -100 -360 -60 -470 0 -470 C 60 -470 100 -360 90 -110 Z" fill="#4FAE52" ${OL(7)}/>` + [-50, 0, 50].map((x) => `<path d="M${x} -120 C ${x * 1.1} -300 ${x * .7} -420 ${x * .4} -460" stroke="#2E7A2E" stroke-width="6" fill="none"/>`).join("")
    + `<path d="M-90 -260 C -160 -260 -170 -330 -160 -380 C -140 -380 -130 -320 -90 -310 Z" fill="#4FAE52" ${OL(6)}/>`;
  for (let i = 0; i < 26; i++) { const x = -80 + (i % 5) * 40, y = -150 - Math.floor(i / 5) * 60, a = (i % 2 ? 1 : -1) * 30; s += `<path d="M${x} ${y} l${n2(26 * Math.cos(a * .0174))} ${n2(-26 * Math.sin(a * .0174) - 10)}" stroke="#F5F0D8" stroke-width="4" stroke-linecap="round"/><path d="M${x} ${y} l${n2(-26 * Math.cos(a * .0174))} ${n2(-26 * Math.sin(a * .0174) - 10)}" stroke="#F5F0D8" stroke-width="4" stroke-linecap="round"/>`; }
  const b = o.bud || 0, bl = o.bloom || 0; if (b > 0 && bl <= 0) s += TF(0, -470, b, `<ellipse cx="0" cy="-30" rx="26" ry="40" fill="#FF8FB1" ${OL(5)}/>`);
  if (bl > 0) s += TF(0, -480, eo(bl), [...Array(12)].map((_, i) => `<ellipse cx="0" cy="-50" rx="26" ry="56" fill="#FF4F9A" stroke="#B0206A" stroke-width="3" transform="rotate(${i * 30})"/>`).join("") + `<circle r="22" fill="#FFE24A" ${OL(4)}/>`);
  return s; }
const rocksPile = (t) => shadowE(260, 14) + [[-160, -40, 90], [-40, -60, 110], [100, -40, 90], [-100, -140, 70], [40, -150, 80], [170, -100, 60]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .7}" fill="#9AA0A8" ${OL(6)}/>`).join("");
/* ---------------- grass, rice, the grass-cutter ---------------- */
const grassTray = (t) => shadowE(200, 12) + `<rect x="-200" y="-60" width="400" height="60" rx="10" fill="#6E4A2E" ${OL(6)}/>` + [...Array(30)].map((_, i) => `<path d="M${-180 + i * 12.4} -56 q${n2(-4 + 8 * Math.sin(t * 2 + i))} -40 ${(i % 2 ? 6 : -4)} -${70 + (i % 4) * 10}" stroke="#3F9E4A" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("");
const grassClump = (t, o = {}) => `<g>${[...Array(14)].map((_, i) => `<path d="M${-60 + i * 9} 0 Q${-64 + i * 9 + 10 * Math.sin(t + i)} -120 ${-40 + i * 7} -${200 + (i % 4) * 30}" stroke="#3F9E4A" stroke-width="10" fill="none" stroke-linecap="round"/>`).join("")}<ellipse cx="0" cy="6" rx="80" ry="16" fill="#6E4A2E"/>${o.roots ? [...Array(9)].map((_, i) => `<path d="M${-40 + i * 10} 6 q${-10 + i * 3} 60 ${-20 + i * 6} ${120 + (i % 3) * 20}" stroke="#F1E2C2" stroke-width="4" fill="none"/>`).join("") : ""}</g>`;
// tall uncut grass by the fence, with tiny feathery flower heads; o.cut 0..1 (the grass-cutter's swathe: heads tumble)
function tallGrass(t, o = {}) { let s = `<rect x="-600" y="-420" width="1200" height="30" fill="#C9A06A" ${OL(4)}/>` + [...Array(9)].map((_, i) => `<rect x="${-580 + i * 145}" y="-470" width="24" height="470" fill="#C9A06A" ${OL(4)}/>`).join("");
  for (let i = 0; i < 26; i++) { const x = -560 + i * 45, h = 300 + (i * 37) % 100, cut = (o.cut || 0) > (i / 26), sw = 10 * Math.sin(t * 1.4 + i);
    s += `<path d="M${x} 0 Q${x + sw} ${-h * .5} ${x + sw * 1.4} ${cut ? -40 : -h}" stroke="#4E9A3E" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    if (!cut) s += TF(x + sw * 1.4, -h, 1, [...Array(7)].map((_, j) => `<path d="M0 ${-j * 10} l${j % 2 ? 18 : -18} -14" stroke="#D9C98A" stroke-width="4" stroke-linecap="round"/><circle cx="${j % 2 ? 18 : -18}" cy="${-j * 10 - 14}" r="4" fill="#F5E9B0"/>`).join("") + `<path d="M0 0 V-80" stroke="#B8A86A" stroke-width="3"/>`); }
  return s; }
const ricePlant = (t) => [...Array(7)].map((_, i) => `<path d="M${-60 + i * 20} 0 Q${-50 + i * 18} -200 ${-100 + i * 34} -${300 + (i % 3) * 20}" stroke="#7AA83E" stroke-width="8" fill="none"/>`).join("") + [...Array(3)].map((_, k) => `<g transform="translate(${-30 + k * 40} -320) rotate(${-30 + k * 30})">${[...Array(9)].map((_, j) => `<ellipse cx="${j % 2 ? 10 : -10}" cy="${-j * 18}" rx="8" ry="13" fill="#E8C95A" ${OL(2)}/>`).join("")}</g>`).join("");
const riceBowl = () => `<path d="M-140 0 Q0 150 140 0 Z" fill="#fff" ${OL(6)}/><path d="M-140 0 Q0 -60 140 0 Z" fill="#FFFDF6" ${OL(5)}/>` + [...Array(16)].map((_, i) => `<ellipse cx="${-100 + (i * 13) % 200}" cy="${-14 - (i % 4) * 8}" rx="7" ry="4" fill="#F2EEE2" stroke="#C9C2B0" stroke-width="1"/>`).join("");
const grassCutter = (t) => { const r = t * 400; return shadowE(200, 12) + `<rect x="-180" y="-120" width="360" height="100" rx="24" fill="#E5363A" ${OL(7)}/><path d="M120 -120 L240 -330" stroke="${INK4}" stroke-width="16"/><rect x="200" y="-360" width="110" height="30" rx="12" fill="#2B2147"/>` + [-120, 120].map((x) => `<g transform="translate(${x} -20) rotate(${n2(r)})"><circle r="44" fill="#2B2147" ${OL(5)}/><path d="M0 -36 V36 M-36 0 H36" stroke="#5A5170" stroke-width="6"/></g>`).join("") + T(0, -58, "TOWN COUNCIL", 26, "#fff", { ls: 1 }); };
/* ---------------- the rain tree in flower, the calendar, the fish ---------------- */
const rainTreePink = (t) => rainTree(t) + [...Array(40)].map((_, i) => `<circle cx="${-380 + (i * 97) % 760}" cy="${-560 + (i * 53) % 260}" r="${14 + i % 6}" fill="#FF8FC8" opacity=".9"/>`).join("");
const calendarPage = (t, u) => `<rect x="-160" y="-200" width="320" height="400" rx="14" fill="#fff" ${OL(6)}/><rect x="-160" y="-200" width="320" height="90" rx="14" fill="#E5484D"/>` + T(0, -136, u < .5 ? "THIS MONTH" : "LAST MONTH", 34, "#fff", { ls: 1 }) + [...Array(20)].map((_, i) => `<rect x="${-130 + (i % 5) * 54}" y="${-90 + Math.floor(i / 5) * 64}" width="44" height="50" rx="6" fill="#F3EEE2"/>`).join("");
const fishPic = () => `<rect x="-260" y="-170" width="520" height="340" rx="16" fill="#E8F6FF" ${OL(6)}/><path d="M-170 0 C -100 -110 110 -110 160 0 C 110 110 -100 110 -170 0 Z" fill="#3A8DFF" ${OL(6)}/><path d="M160 0 L240 -70 L240 70 Z" fill="#2B6FD0" ${OL(5)}/><circle cx="-110" cy="-20" r="12" fill="${INK4}"/>` + [...Array(12)].map((_, i) => `<path d="M${-60 + (i % 4) * 50} ${-40 + Math.floor(i / 4) * 34} q16 16 0 32" stroke="#BFE6FF" stroke-width="5" fill="none"/>`).join("");
const fernShop = () => `<rect x="-170" y="-200" width="340" height="200" fill="#FFF8EA" ${OL(6)}/><path d="M-200 -200 L0 -310 L200 -200 Z" fill="#E5484D" ${OL(6)}/><rect x="-120" y="-280" width="240" height="60" rx="10" fill="#43BF6C" ${OL(5)}/>` + T(0, -238, "FERNS", 40, "#fff", { ls: 2 }) + `<rect x="-50" y="-120" width="100" height="120" fill="#8A5E3E" ${OL(5)}/>`;
// the show programme (MISSION COMPLETE's sheet)
const lemonP = () => `<ellipse rx="60" ry="46" fill="#FFE24A" ${OL(6)}/><path d="M56 -6 l18 -6" stroke="${INK4}" stroke-width="6"/>`;
const mangoP = () => `<ellipse rx="56" ry="74" fill="#FFB43A" ${OL(6)} transform="rotate(20)"/><path d="M0 -70 q20 -30 46 -20" stroke="#3E8A2E" stroke-width="8" fill="none"/>`;
// the baby fern alone (Basil's happy close-up): a little pot of soil, the stem and the first unrolled leaf
function fernLeafSprout() { return `<ellipse cx="0" cy="20" rx="150" ry="34" fill="#6E4A2E" ${OL(6)}/><path d="M0 10 Q-6 -90 10 -180" stroke="#3E8A2E" stroke-width="12" fill="none" stroke-linecap="round"/>`
  + `<g transform="translate(10 -180)"><path d="M0 0 C 70 -20 120 30 90 70 C 60 60 20 30 0 0 Z" fill="#6CC04A" stroke="#2E7A2E" stroke-width="5"/><path d="M0 0 C -40 -40 -10 -80 30 -60" stroke="#2E7A2E" stroke-width="10" fill="none" stroke-linecap="round"/></g>`; }
