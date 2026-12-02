// adv1art.js: TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort" (1 Dec 2026): every new prop, plant and science picture of the
// episode, in the series' clean outlined style (thick ink outlines, flat colours with one shade, a soft shadow). All local units, the
// origin at the bottom centre of the thing unless noted. Nothing here is a buddy: the buddies are the teacher's plain paintings (noitems.js).
// The science pictures follow P3-definitions Ch 1 (never "plants eat"; plants make their own food when there is light; the mimosa folds
// its leaves to protect itself; a plant grows towards light; seeds and spores; young born alive or hatched from eggs; extinct).
// House rules kept here: a wrong idea is shown with a ✗ at the START, never a strikeout; diagram labels are plain lines, no arrowheads;
// big words have a thick dark ink outline; words on props never read mirrored.
const INK4 = "#2B2147", OL = (w = 6) => `stroke="${INK4}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const shadowE = (rx, ry = 12, y = 4) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${INK4}" opacity=".22" filter="url(#b4)"/>`;
const BIGT = (x, y, txt, size, col = "#fff", o = {}) => T(x, y, txt, size, col, { ls: o.ls || 2, x: `stroke="${INK4}" stroke-width="${n2(size * (o.sw || .2))}" stroke-linejoin="round" paint-order="stroke"`, ...(o.w ? { w: o.w } : {}) });
const LEAFG = "#4CB860", LEAFD = "#2E8A44", LEAFL = "#7ED46F";
// a plain label (house rule: plain lines, no arrowheads): a white card with a coloured border; joined to (px, py) by a plain line ending in a dot
function plainLab(x, y, txt, col, px, py, size = 40) { const w = tw(txt, size, 700) + 44, h = size * 1.5;
  return `<g data-lab="1">${px !== undefined ? `<path d="M${n2(x)} ${n2(y)} L${n2(px)} ${n2(py)}" stroke="${INK4}" stroke-width="5"/><circle cx="${n2(px)}" cy="${n2(py)}" r="8" fill="${INK4}"/>` : ""}<rect x="${n2(x - w / 2)}" y="${n2(y - h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="${n2(h / 2)}" fill="#fff" stroke="${col}" stroke-width="7"/>${T(x, y + size * .36, txt, size, col === "#FFC83A" ? INK4 : col)}</g>`; }
// a chip that springs in at t0 (a label on a picture)
const chipIn = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = INK4) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 }))}</g>`;
// the ✗ (a wrong idea, at the START of its line) and the ✓
const xMark = (x, y, k = 1) => TF(x, y, k, `<path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#fff" stroke-width="24" stroke-linecap="round"/><path d="M-26 -26 L26 26 M26 -26 L-26 26" stroke="#E1251B" stroke-width="14" stroke-linecap="round"/>`);
const tickA1 = (x, y, k = 1) => TF(x, y, k, `<path d="M-28 2 L-8 24 L30 -24" stroke="#fff" stroke-width="24" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-28 2 L-8 24 L30 -24" stroke="${P.leafDeep}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
const markIn = (t, t0, x, y, k = 1, ok = false) => t < t0 - .02 ? "" : TF(x, y, spring(t, t0, .35) * k, ok ? tickA1(0, 0) : xMark(0, 0));

/* ================================================================ THE CLEAN-UP DAY THINGS ================================================================ */
// a round sticker: LIVING (green) / NON-LIVING (orange)
const sticker = (txt = "LIVING", col = "#2FA84F", r = 46) => `<g transform="rotate(-8)"><circle r="${r}" fill="${col}" stroke="#fff" stroke-width="${n2(r * .14)}"/><circle r="${r}" fill="none" stroke="${INK4}" stroke-width="4"/>${T(0, n2(r * .2), txt, n2(r * (txt.length > 7 ? .34 : .44)), "#fff", { ls: 1 })}</g>`;
// the robot dog toy (side view, facing right): o.sit 0..1 (sits on CLAP), o.sticker, o.wag (tail), o.led
function toyDog(t, o = {}) { const sit = o.sit || 0, wag = Math.sin(t * 7) * 10 * (o.wag === undefined ? 1 : o.wag), by = -96 + 26 * sit, hy = by - 52 - 6 * sit;
  const body = `<rect x="-92" y="${by - 46}" width="170" height="92" rx="36" fill="#C9D6E3" ${OL(7)}/><rect x="-70" y="${by - 32}" width="70" height="44" rx="12" fill="#9FB2C6" stroke="${INK4}" stroke-width="4"/>`
    + `<path d="M-60 ${by - 22} h34 M-60 ${by - 8} h34" stroke="#E6EEF5" stroke-width="5" stroke-linecap="round"/>`;
  const legs = sit < .5 ? [[-60, 0], [-30, 0], [34, 0], [60, 0]].map(([x]) => `<rect x="${x - 13}" y="${by + 30}" width="26" height="${n2(66 - 4)}" rx="10" fill="#9FB2C6" ${OL(6)}/><rect x="${x - 17}" y="-14" width="34" height="16" rx="7" fill="#5C6E82" ${OL(5)}/>`).join("")
    : `<ellipse cx="-50" cy="-24" rx="46" ry="26" fill="#9FB2C6" ${OL(6)}/>` + [[34], [60]].map(([x]) => `<rect x="${x - 13}" y="${by + 30}" width="26" height="${n2(-by - 30 - 2)}" rx="10" fill="#9FB2C6" ${OL(6)}/><rect x="${x - 17}" y="-14" width="34" height="16" rx="7" fill="#5C6E82" ${OL(5)}/>`).join("");
  const tail = `<g transform="translate(-90 ${by - 26}) rotate(${n2(-30 + wag)})"><path d="M0 0 L-46 -30" stroke="${INK4}" stroke-width="18" stroke-linecap="round"/><path d="M0 0 L-46 -30" stroke="#9FB2C6" stroke-width="9" stroke-linecap="round"/></g>`;
  const head = `<g transform="translate(70 ${hy})"><path d="M-12 -40 L-2 -86 L22 -46 Z" fill="#9FB2C6" ${OL(6)}/><rect x="-44" y="-56" width="104" height="86" rx="30" fill="#C9D6E3" ${OL(7)}/><rect x="36" y="-14" width="48" height="40" rx="16" fill="#E6EEF5" ${OL(6)}/><circle cx="80" cy="-2" r="9" fill="${INK4}"/>`
    + `<rect x="-4" y="-34" width="34" height="22" rx="9" fill="#14363F"/><circle cx="16" cy="-23" r="${o.led === 0 ? 4 : 7}" fill="${o.led === 0 ? "#3A5A60" : "#7CFFC4"}"/><path d="M0 -60 L-6 -96" stroke="${INK4}" stroke-width="5"/><circle cx="-6" cy="-100" r="8" fill="#E5484D" ${OL(4)}/></g>`;
  return shadowE(120) + tail + legs + body + head + (o.sticker === false ? "" : TF(-20, by - 6, .62, sticker(o.sticker || "LIVING", o.stickerCol))); }
// a pet water bowlA1 (o.water: full)
const bowlA1 = (o = {}) => shadowE(70, 9) + `<path d="M-64 -40 L64 -40 L50 0 L-50 0 Z" fill="#3A8DFF" ${OL(6)}/><ellipse cx="0" cy="-40" rx="64" ry="14" fill="#2B6FD0" ${OL(6)}/>` + (o.water === false ? "" : `<ellipse cx="0" cy="-40" rx="52" ry="9" fill="#9DDCFF"/><path d="M-30 -42 q10 -4 20 0" stroke="#fff" stroke-width="4" fill="none"/>`) + (o.label ? `<rect x="-34" y="-30" width="68" height="22" rx="6" fill="#fff"/>${T(0, -13, o.label, 18, INK4)}` : "");
// a standing fan (front view): o.spin (rad) turns the blades; o.on; o.broken (a bent neck, one blade cracked, a "?" tag); o.sticker
function fanP(t, o = {}) { const spin = o.on ? t * 760 : (o.spin || 18), br = o.broken; let bl = "";
  for (let i = 0; i < 3; i++) bl += `<path d="M0 0 C 30 -30 50 -96 0 -104 C -36 -100 -20 -40 0 0 Z" fill="#9ED8F5" stroke="#3E7EA6" stroke-width="4" transform="rotate(${n2(spin + i * 120)})"/>`;
  const head = `<g transform="translate(0 -330) rotate(${br ? -14 : 0})"><circle r="118" fill="#EAF6FF" opacity=".55" ${OL(6)}/>${bl}${[...Array(10)].map((_, i) => `<path d="M0 0 L${n2(118 * Math.cos(i * .628))} ${n2(118 * Math.sin(i * .628))}" stroke="#7FA9C4" stroke-width="3" opacity=".8"/>`).join("")}<circle r="118" fill="none" ${OL(7)}/><circle r="22" fill="#5A7894" ${OL(5)}/>`
    + (br ? `<path d="M-60 -70 l18 22 l-10 14 l20 18" stroke="${INK4}" stroke-width="5" fill="none"/>` : "") + `</g>`;
  return shadowE(100, 14) + `<ellipse cx="0" cy="-12" rx="96" ry="22" fill="#B9C6D4" ${OL(6)}/><rect x="-14" y="-230" width="28" height="220" rx="10" fill="#C9D6E3" ${OL(6)}/>`
    + `<rect x="-30" y="-120" width="60" height="44" rx="10" fill="#DDE6EF" ${OL(5)}/><circle cx="-12" cy="-98" r="7" fill="#7CC4F5"/><circle cx="12" cy="-98" r="7" fill="#FFB347"/>` + head
    + (o.sticker === false ? "" : TF(0, -170, .55, sticker(o.sticker || "LIVING", o.stickerCol))); }
// a rubber ball (rolls: rot in degrees)
const ballP = (rot = 0, r = 52) => shadowE(r * .9, 9) + `<g transform="translate(0 ${-r}) rotate(${n2(rot)})"><circle r="${r}" fill="#FF6F61" ${OL(6)}/><path d="M${-r} 0 Q0 ${-r * .5} ${r} 0" stroke="#FFD166" stroke-width="${n2(r * .3)}" fill="none"/><path d="M${-r} 0 Q0 ${-r * .5} ${r} 0" stroke="${INK4}" stroke-width="4" fill="none" opacity=".4"/><circle r="${r}" fill="none" ${OL(6)}/><circle cx="${n2(-r * .35)}" cy="${n2(-r * .4)}" r="${n2(r * .16)}" fill="#fff" opacity=".7"/></g>`;
// a cardboard box: o.label, o.tape (a strip of tape over the lid), o.open (flaps up, 0..1), o.plant (leaves poking out: mimosa | mush |
// money | sun | bean | fern | seeds), o.w o.h, o.sticker (a LIVING sticker on a NON-LIVING thing's box)
function boxC(t, o = {}) { const w = o.w || 240, h = o.h || 170, op = o.open || 0, lab = o.label;
  let peek = "";
  if (o.plant === "mimosa") peek = `<g transform="translate(-20 ${-h + 6})">${[[-30, -60, -20], [10, -80, 12], [40, -54, 30]].map(([x, y, a]) => `<g transform="translate(${x} 0) rotate(${a})"><path d="M0 0 V${y}" stroke="${LEAFD}" stroke-width="6"/>${[...Array(6)].map((_, i) => `<ellipse cx="${i % 2 ? 9 : -9}" cy="${n2(y * (i / 6) + 6)}" rx="10" ry="5" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="2"/>`).join("")}</g>`).join("")}</g>`;
  else if (o.plant === "mush") peek = `<g transform="translate(10 ${-h + 8})"><rect x="-8" y="-40" width="16" height="40" fill="#F4E7D2" ${OL(4)}/><path d="M-42 -36 Q0 -86 42 -36 Z" fill="#C8702E" ${OL(5)}/><circle cx="-14" cy="-52" r="6" fill="#F7D9B6"/><rect x="34" y="-28" width="12" height="28" fill="#F4E7D2" ${OL(4)}/><path d="M14 -24 Q40 -60 66 -24 Z" fill="#D9874A" ${OL(5)}/></g>`;
  else if (o.plant === "money" || o.plant === "sun" || o.plant === "bean" || o.plant === "fern") { const c = o.plant === "sun" ? "#F5C518" : LEAFG; peek = `<g transform="translate(0 ${-h + 6})">${[[-46, -70, -24], [0, -96, 0], [46, -66, 24]].map(([x, y, a]) => `<g transform="translate(${x} 0) rotate(${a})"><path d="M0 0 V${y}" stroke="${LEAFD}" stroke-width="7"/><ellipse cx="0" cy="${y}" rx="${o.plant === "sun" && x === 0 ? 26 : 20}" ry="${o.plant === "sun" && x === 0 ? 26 : 30}" fill="${x === 0 ? c : LEAFG}" stroke="${LEAFD}" stroke-width="4"/></g>`).join("")}</g>`; }
  const flaps = op > 0 ? `<path d="M${-w / 2} ${-h} L${n2(-w / 2 - 40 * op)} ${n2(-h - 70 * op)} L${n2(-w * .05)} ${n2(-h - 80 * op)} L0 ${-h} Z" fill="#C79A5E" ${OL(5)}/><path d="M${w / 2} ${-h} L${n2(w / 2 + 40 * op)} ${n2(-h - 70 * op)} L${n2(w * .05)} ${n2(-h - 80 * op)} L0 ${-h} Z" fill="#B9884C" ${OL(5)}/>` : "";
  const lid = op > 0 ? `<path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2 - 16} ${-h - 20} L${-w / 2 + 16} ${-h - 20} Z" fill="#6E4A24" ${OL(5)}/>` : `<path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${w / 2 - 16} ${-h - 22} L${-w / 2 + 16} ${-h - 22} Z" fill="#D7AA6C" ${OL(5)}/>`;
  const tape = o.tape ? `<rect x="-22" y="${-h - 24}" width="44" height="${n2(h * .55 + 24)}" fill="#E8D9A8" opacity=".92" stroke="#B9A56A" stroke-width="3"/>` : "";
  return shadowE(w * .56, 12) + lid + flaps + peek
    + `<rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" fill="#D9A866" ${OL(6)}/><path d="M${-w / 2 + 10} ${-h + 30} H${w / 2 - 10}" stroke="#B98846" stroke-width="4" opacity=".6"/>` + tape
    + (lab ? `<rect x="${n2(-Math.min(w - 30, tw(lab, 30, 700) + 26) / 2)}" y="${n2(-h * .52)}" width="${n2(Math.min(w - 30, tw(lab, 30, 700) + 26))}" height="44" rx="8" fill="${o.labCol || "#fff"}" stroke="${INK4}" stroke-width="4"/>${T(0, n2(-h * .52 + 32), lab, Math.min(30, 30 * (w - 50) / tw(lab, 30, 700)), o.labInk || "#C2410C")}` : "")
    + (o.sticker ? TF(w * .3, -h * .3, .5, sticker(o.sticker)) : ""); }
// a sign on a stand: lines [[text, size], ...], col the board colour
function signBoard(lines, col = "#2FA84F", o = {}) { const w = o.w || 420, h = o.h || 150;
  return shadowE(w * .35, 10) + `<rect x="${-w * .3 - 8}" y="-${h + 80}" width="16" height="${h + 80}" fill="#8A6A4A" ${OL(5)}/><rect x="${w * .3 - 8}" y="-${h + 80}" width="16" height="${h + 80}" fill="#8A6A4A" ${OL(5)}/>`
    + `<rect x="${-w / 2}" y="${-h - 150}" width="${w}" height="${h}" rx="18" fill="${col}" ${OL(7)}/><rect x="${-w / 2 + 10}" y="${-h - 140}" width="${w - 20}" height="${h - 20}" rx="12" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`
    + lines.map(([s, z], i) => T(0, -h - 150 + (i + 1) * h / (lines.length + 1) + z * .36, s, Math.min(z, z * (w - 40) / tw(s, z, 700)), "#fff", { ls: 1 })).join(""); }
// the CLEAN-UP DAY banner (hung on a pillar): CLEAN-UP DAY · RECYCLING TRUCK 5:00 P.M.
const cleanBanner = () => `<rect x="-330" y="-70" width="660" height="140" rx="16" fill="#FFF8EA" ${OL(7)}/><rect x="-330" y="-70" width="660" height="50" rx="16" fill="#2FA84F"/><rect x="-330" y="-40" width="660" height="20" fill="#2FA84F"/><rect x="-330" y="-70" width="660" height="140" rx="16" fill="none" ${OL(7)}/>`
  + T(0, -32, "CLEAN-UP DAY", 40, "#fff", { ls: 3 }) + T(0, 42, "RECYCLING TRUCK 5:00 P.M.", 44, "#C2410C", { ls: 1 }) + `<circle cx="-300" cy="-46" r="9" fill="#fff" ${OL(3)}/><circle cx="300" cy="-46" r="9" fill="#fff" ${OL(3)}/>`;
// a plate of biscuits (round cream biscuits)
const biscuitPlate = (k = 1) => TF(0, 0, k, shadowE(90, 9) + `<ellipse cx="0" cy="-14" rx="96" ry="26" fill="#fff" ${OL(6)}/><ellipse cx="0" cy="-18" rx="70" ry="16" fill="#EEF2F6"/>` + [[-36, -30], [0, -40], [36, -30], [-14, -54], [20, -58]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse rx="30" ry="12" fill="#E0A458" ${OL(4)}/><ellipse cy="-3" rx="22" ry="7" fill="#EEC07E"/>${[-10, 0, 10].map((d) => `<circle cx="${d}" cy="-3" r="2" fill="#B9773A"/>`).join("")}</g>`).join(""));
// a kopi cup (Uncle Lim's)
const kopiCup = () => `<path d="M-22 -50 L22 -50 L18 0 L-18 0 Z" fill="#fff" ${OL(5)}/><rect x="-24" y="-56" width="48" height="10" rx="4" fill="#8A5A3A" ${OL(4)}/>`;

/* ================================================================ THE PLANTS ================================================================ */
// a terracotta pot (w wide, h tall), the origin at its foot
const potT = (w = 150, h = 110, col = "#D9784A") => `<path d="M${-w / 2} ${-h} L${w / 2} ${-h} L${w * .38} 0 L${-w * .38} 0 Z" fill="${col}" ${OL(6)}/><rect x="${-w / 2 - 10}" y="${-h - 22}" width="${w + 20}" height="26" rx="8" fill="${col}" ${OL(6)}/><ellipse cx="0" cy="${-h - 20}" rx="${w / 2}" ry="7" fill="#6B4430"/>`;
// one pinnate mimosa frond: a stalk of length L at angle a; f = fold 0 (open) .. 1 (leaflets folded together, the frond drooping)
function mimFrond(L, a, f, k = 1, nod = false) { const n = 9, droop = nod ? 0 : 34 * f; let s = `<path d="M0 0 L${n2(L)} 0" stroke="${LEAFD}" stroke-width="${n2(5 / k)}" stroke-linecap="round"/>`;
  for (let i = 1; i <= n; i++) { const x = L * i / (n + .6), op = lerp(62, 8, f); for (const sg of [-1, 1]) s += `<ellipse cx="${n2(x)}" cy="${n2(sg * 14 * (1 - f * .8))}" rx="13" ry="6" fill="${f > .5 ? "#3E9E52" : LEAFG}" stroke="${LEAFD}" stroke-width="2" transform="rotate(${n2(sg * (90 - op))} ${n2(x)} 0)"/>`; }
  return `<g transform="rotate(${n2(a + droop * Math.sign(Math.cos(a * Math.PI / 180) || 1))})">${s}</g>`; }
// the mimosa in its pot: f = fold (0 open .. 1 folded and drooping)
function mimosaP(t, f = 0, o = {}) { const sw = Math.sin(t * 1.3) * 1.5;
  const fr = [[-150, 120], [-120, 150], [-60, 140], [-30, 120], [-100, 100]].map(([a, L], i) => `<g transform="translate(${[-10, -4, 6, 12, 0][i]} ${-150 + i * 18})">${mimFrond(L, a + sw, f)}</g>`).join("");
  return shadowE(80, 10) + `<path d="M0 -110 C -6 -180 8 -230 0 -260" stroke="${LEAFD}" stroke-width="9" fill="none"/>` + fr + `<circle cx="-24" cy="-262" r="${n2(12 * (1 - f * .3))}" fill="#F7A8D8" ${OL(3)}/>` + potT(150, 110); }
// a sunflower head (r), seen at an angle a (0 = facing us)
const sunHead = (r = 46) => `${[...Array(16)].map((_, i) => `<ellipse cx="0" cy="${-r * .95}" rx="${r * .24}" ry="${r * .5}" fill="#FFC83A" stroke="#C98A12" stroke-width="3" transform="rotate(${i * 22.5})"/>`).join("")}<circle r="${r * .6}" fill="#7A4A22" ${OL(4)}/><circle r="${r * .38}" fill="#5A3416"/>`;
// two sunflowers in a pot: d = droop 0 (upright) .. 1 (wilting: heads hang, leaves sag)
function sunflowerP(t, d = 0) { const sw = Math.sin(t * 1.1) * 1.2 * (1 - d); let s = shadowE(90, 10);
  for (const [x, hgt, ph] of [[-30, 330, 0], [34, 270, 1]]) { const tipX = x + d * (ph ? 70 : 60) + sw * 3, tipY = -hgt + d * (ph ? 110 : 130), cx = x + d * 10, cy = -hgt - 30 * d;
    s += `<path d="M${x} -120 Q${n2(cx)} ${n2(lerp(-hgt * .7, cy, d))} ${n2(tipX)} ${n2(tipY)}" stroke="${d > .5 ? "#6E9A3A" : LEAFD}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    for (const [ly, sg] of [[-170, -1], [-230, 1]]) if (-ly < hgt) s += `<g transform="translate(${x + sg * 4} ${ly}) rotate(${n2(sg * (40 + 70 * d))})"><path d="M0 0 C 20 -24 70 -18 82 0 C 70 18 20 24 0 0 Z" fill="${d > .5 ? "#8DB04A" : LEAFG}" stroke="${LEAFD}" stroke-width="3"/></g>`;
    // the head: facing us when upright; hanging down (seen from the side, squashed) when wilting
    s += TF(tipX, tipY + 30 * d, ph ? .8 : 1, `<g transform="rotate(${n2(d * 150 + sw)}) scale(${n2(1 - .55 * d)} 1)">${sunHead(44)}</g>`); }
  return s + potT(170, 120); }
// a bean seedling in a small pot: kind "healthy" (green, strong) | "pale" (pale yellow, tall and thin, weak) | "dry" (dry and drooping) | "seed" (just soil)
function beanP(t, kind = "healthy", o = {}) { const sw = Math.sin(t * 1.4 + (o.ph || 0)) * 1.5; let s = shadowE(64, 8);
  if (kind === "healthy") s += `<path d="M0 -84 C -4 -140 6 -190 0 -230" stroke="#2E8A44" stroke-width="9" fill="none"/>` + [[-1, -170], [1, -200], [-1, -228]].map(([sg, y]) => `<g transform="translate(0 ${y}) rotate(${n2(sg * 50 + sw)})"><path d="M0 0 C 18 -26 64 -20 70 0 C 64 20 18 26 0 0 Z" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="3"/></g>`).join("");
  if (kind === "pale") s += `<path d="M0 -84 C 8 -170 -10 -250 6 -320" stroke="#D8D49A" stroke-width="5" fill="none"/>` + [[-1, -300], [1, -318]].map(([sg, y]) => `<g transform="translate(4 ${y}) rotate(${n2(sg * 60 + sw)})"><path d="M0 0 C 10 -12 34 -10 38 0 C 34 10 10 12 0 0 Z" fill="#EDE7A4" stroke="#B9B06A" stroke-width="2"/></g>`).join("");
  if (kind === "dry") s += `<path d="M0 -84 C 0 -130 6 -160 40 -170 C 60 -174 70 -160 74 -140" stroke="#9A8A4A" stroke-width="8" fill="none"/>` + [[50, -168, 120], [74, -140, 150]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0 C 14 -20 52 -14 56 0 C 52 14 14 20 0 0 Z" fill="#B7A060" stroke="#7E6C38" stroke-width="3"/></g>`).join("");
  const soil = kind === "dry" ? "#B89A6A" : "#5A3A24";
  return s + `<path d="M-60 -84 L60 -84 L46 0 L-46 0 Z" fill="${o.potCol || "#E8E1D6"}" ${OL(6)}/><ellipse cx="0" cy="-84" rx="60" ry="10" fill="${soil}" ${OL(4)}/>` + (kind === "dry" ? `<path d="M-30 -86 l12 4 l10 -3 M10 -84 l14 3" stroke="#7E6C38" stroke-width="2"/>` : "")
    + (o.label ? `<rect x="${n2(-tw(o.label, 22, 700) / 2 - 12)}" y="-56" width="${n2(tw(o.label, 22, 700) + 24)}" height="34" rx="8" fill="#fff" stroke="${INK4}" stroke-width="3"/>${T(0, -32, o.label, 22, INK4)}` : ""); }
// Uncle Lim's money plant: heart-shaped leaves on a climbing stem; lean 0..1 bends it towards the window (+x)
function moneyP(t, lean = 0, o = {}) { const sw = Math.sin(t * 1.2) * 1.2; let s = shadowE(80, 10);
  const pts = [...Array(8)].map((_, i) => { const u = i / 7; return [lean * 150 * u * u + Math.sin(i * 1.7) * 12, -120 - u * 260]; });
  s += `<path d="M0 -120 ${pts.map((p) => `L${n2(p[0])} ${n2(p[1])}`).join(" ")}" stroke="${LEAFD}" stroke-width="7" fill="none" stroke-linejoin="round"/>`;
  pts.slice(1).forEach(([x, y], i) => { const sg = i % 2 ? 1 : -1; s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(sg * 40 + lean * 30 + sw)})"><path d="M0 0 C -30 -10 -36 -50 0 -64 C 36 -50 30 -10 0 0 Z" transform="rotate(${sg * 60})" fill="${i % 3 === 0 ? "#9BD66A" : LEAFG}" stroke="${LEAFD}" stroke-width="3"/></g>`; });
  return s + potT(150, 110, "#4E87C9"); }
// a fern (fronds), o.k; the spore dots under the leaflets with o.under
function fernP(t, o = {}) { const sw = Math.sin(t * 1.1) * 2; let s = shadowE(90, 10);
  for (const [a, L] of [[-60, 230], [-30, 270], [0, 290], [30, 260], [60, 220]]) { let fr = `<path d="M0 0 Q${n2(L * .1)} ${n2(-L * .5)} 0 ${-L}" stroke="${LEAFD}" stroke-width="5" fill="none"/>`;
    for (let i = 1; i < 12; i++) { const y = -L * i / 12, w = 46 * (1 - i / 13); for (const sg of [-1, 1]) fr += `<ellipse cx="${n2(sg * w / 2)}" cy="${n2(y)}" rx="${n2(w / 2)}" ry="7" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="2"/>`; }
    s += `<g transform="translate(0 -100) rotate(${n2(a + sw)})">${fr}</g>`; }
  return s + potT(170, 100, "#8B6F5A"); }
// the underside of a fern leaf (close): a frond with rows of brown spore dots (the INSERT)
function fernUnder(t, tr = 0) { let s = `<path d="M-520 0 L520 0" stroke="${LEAFD}" stroke-width="16" stroke-linecap="round"/>`, dots = "";
  for (let i = 0; i < 9; i++) { const x = -460 + i * 115, w = 150 - i * 6; for (const sg of [-1, 1]) { s += `<path d="M${x} 0 C ${x + 20} ${sg * 60} ${x + 70} ${sg * w} ${x + 40} ${sg * (w + 40)} C ${x + 10} ${sg * (w + 10)} ${x - 30} ${sg * 60} ${x} 0 Z" fill="#5DBE6A" stroke="${LEAFD}" stroke-width="5"/>`;
      for (let j = 0; j < 4; j++) dots += `<circle cx="${n2(x + 14 + j * 9)}" cy="${n2(sg * (36 + j * 22))}" r="9" fill="#8A4E22" stroke="#5A2E10" stroke-width="2"/>`; } }
  return s + dots; }
// the mushrooms on a log (living things: they need water, food and air)
const mushLog = () => shadowE(170, 12) + `<rect x="-160" y="-70" width="320" height="70" rx="32" fill="#8A5E3E" ${OL(6)}/><ellipse cx="160" cy="-35" rx="20" ry="34" fill="#C9A27A" ${OL(5)}/><ellipse cx="160" cy="-35" rx="10" ry="18" fill="none" stroke="#8A5E3E" stroke-width="3"/><path d="M-120 -40 h80 M-30 -24 h70 M-100 -16 h40" stroke="#6E4A2E" stroke-width="4"/>`
  + [[-90, -70, 1], [-30, -70, .8], [40, -70, 1.1], [100, -70, .7]].map(([x, y, k]) => TF(x, y, k, `<rect x="-10" y="-50" width="20" height="50" fill="#F4E7D2" ${OL(4)}/><path d="M-48 -44 Q0 -104 48 -44 Z" fill="#C8702E" ${OL(5)}/><circle cx="-16" cy="-62" r="7" fill="#F7D9B6"/><circle cx="14" cy="-70" r="5" fill="#F7D9B6"/>`)).join("");

/* ================================================================ THE STOREROOM (a dark room, code-drawn) ================================================================ */
// a full-frame set: the dark storeroom; o.door 0..1 (opened: a wedge of light from the left); o.light 0..1 (the light let in)
function storeroom(t, o = {}) { const d = o.door === undefined ? 1 : o.door, L = o.light === undefined ? d : o.light;
  return `<rect width="1920" height="1080" fill="#2A2440"/><rect y="760" width="1920" height="320" fill="#3A3354"/><path d="M0 760 H1920" stroke="#1C1830" stroke-width="6"/>`
    + [...Array(5)].map((_, i) => `<rect x="${300 + i * 330}" y="160" width="250" height="20" fill="#4A4266"/>`).join("")
    + `<rect x="1500" y="230" width="300" height="430" fill="#3E3658" stroke="#1C1830" stroke-width="6"/>` + [0, 1, 2].map((i) => `<rect x="1500" y="${330 + i * 110}" width="300" height="14" fill="#2A2440"/>`).join("")
    + (L > 0 ? `<path d="M0 120 L${n2(140 + 1100 * L)} 1080 L0 1080 Z" fill="#FFE9A8" opacity="${n2(.22 * L)}"/>` : "")
    + `<rect x="-40" y="110" width="${n2(70 + 120 * d)}" height="660" fill="${d > 0 ? "#FFE9A8" : "#2A2440"}" opacity="${n2(.6 * d)}"/>`; }

/* ================================================================ THE CARDS ================================================================ */
// a big word card (CLASSIFICATION, DIVERSITY, ...): slams in at t0; a soft sparkle ring; o.sub a small line under it; o.col
function wordCard(t, t0, txt, o = {}) { if (t < t0 - .02) return ""; const k = lerp(1.8, 1, eo((t - t0) / .18)) * (1 + .03 * Math.sin((t - t0) * 3)), size = Math.min(o.size || 150, 150 * 1500 / tw(txt, 150, 700));
  const W0 = Math.max(tw(txt, size, 700), o.sub ? tw(o.sub, 46, 700) + 20 : 0);
  const glow = pulse(t, t0, .02, .8);
  return `<g data-lab="1">` + TF(o.x || 960, o.y || 540, k, `<rect x="${n2(-W0 / 2 - 70)}" y="${n2(-size * .9)}" width="${n2(W0 + 140)}" height="${n2(size * 1.55 + (o.sub ? 70 : 0))}" rx="40" fill="${o.col || "#FFF8EA"}" ${OL(10)} filter="url(#drop)"/>`
    + BIGT(0, size * .36, txt, size, o.ink || P.sun, { sw: .17 }) + (o.sub ? T(0, size * .36 + 82, o.sub, 46, INK4) : "")
    + (glow > 0 ? `<rect x="${n2(-W0 / 2 - 90)}" y="${n2(-size * .9 - 20)}" width="${n2(W0 + 180)}" height="${n2(size * 1.55 + 40 + (o.sub ? 70 : 0))}" rx="50" fill="none" stroke="#FFF2A8" stroke-width="${n2(16 * glow)}" opacity="${n2(glow)}"/>` : "")) + `</g>`; }
// the CLOCK CARD (full frame): a big clock at h (hours), the time in words, the truck pill; o.urgent (red)
function clockCard(t, t0, h, txt, o = {}) { const u = t - t0, k = spring(t, t0, .45), ha = (h % 12) * 30 + 360 * 0, ma = (h % 1) * 360, tickR = Math.sin(Math.floor(u * 2) * Math.PI) ;
  let tk = ""; for (let i = 0; i < 12; i++) tk += `<path d="M0 -150 V${i % 3 ? -134 : -120}" stroke="${INK4}" stroke-width="${i % 3 ? 7 : 12}" stroke-linecap="round" transform="rotate(${i * 30})"/>`;
  const wob = 2 * Math.sin(u * 12) * Math.exp(-u * 2);
  const clock = TF(560, 540, k, `<g transform="rotate(${n2(wob)})"><circle r="200" fill="${o.urgent ? "#E5484D" : "#3A8DFF"}" ${OL(12)}/><circle r="172" fill="#FFF8EA" ${OL(6)}/>${tk}<path d="M0 0 L0 -86" stroke="${INK4}" stroke-width="18" stroke-linecap="round" transform="rotate(${n2(ha + ma / 12)})"/><path d="M0 0 L0 -132" stroke="${INK4}" stroke-width="11" stroke-linecap="round" transform="rotate(${n2(ma)})"/><circle r="16" fill="#E5484D" ${OL(5)}/><path d="M0 0 L0 -150" stroke="#E5484D" stroke-width="4" transform="rotate(${n2(Math.floor(u * 2) * 6 + 30)})"/></g>`
    + `<rect x="-140" y="-252" width="60" height="44" rx="12" fill="#C9D6E3" ${OL(6)}/><rect x="80" y="-252" width="60" height="44" rx="12" fill="#C9D6E3" ${OL(6)}/>`);
  return `<rect width="1920" height="1080" fill="${o.urgent ? "#3A1830" : "#1B2A5C"}"/><g opacity=".2">${[...Array(12)].map((_, i) => `<path d="M560 540 L${n2(560 + 1600 * Math.cos(i * .5236 + u * .08))} ${n2(540 + 1600 * Math.sin(i * .5236 + u * .08))}" stroke="#fff" stroke-width="60"/>`).join("")}</g>` + clock
    + `<g data-lab="1">` + TF(1340, 470, spring(t, t0 + .15, .4), BIGT(0, 0, txt, 140, P.sun, { sw: .16 })) + TF(1340, 640, spring(t, t0 + .35, .4), `<rect x="-330" y="-50" width="660" height="100" rx="50" fill="#E5484D" ${OL(8)}/>${T(0, 18, "TRUCK AT 5:00 P.M.", 52, "#fff", { ls: 2 })}`) + `</g>`
    + (o.cap ? TF(1340, 780, spring(t, t0 + .5, .4), T(0, 0, o.cap, 44, "#fff", { ls: 2 })) : ""); }
// the P3 LOG card (full frame): GLITCH's knowledge log; entry n, the lesson lines, BEATEN BY; typed in as it opens
function logCardP3(t, t0, n, lesson, beaten) { const u = t - t0, k = spring(t, t0, .45), typ = (s, a) => { const c = Math.floor(clamp((u - a) / 1.4) * s.length); return esc(s.slice(0, c)); };
  const L = lesson.length, y0 = 420;
  let body = `<rect x="-760" y="-420" width="1520" height="840" rx="46" fill="#10313A" ${OL(12)}/><rect x="-730" y="-390" width="1460" height="780" rx="32" fill="none" stroke="${G3.trim}" stroke-width="5" opacity=".8"/>`
    + `<rect x="-760" y="-420" width="1520" height="130" rx="46" fill="${G3.trim}"/><rect x="-760" y="-330" width="1520" height="40" fill="${G3.trim}"/><rect x="-760" y="-420" width="1520" height="840" rx="46" fill="none" ${OL(12)}/>`
    + T(-680, -335, "P3 LOG", 64, INK4, { a: "start", ls: 4 }) + T(680, -335, `ENTRY ${n}`, 64, INK4, { a: "end", ls: 4 })
    + T(-680, -210, "LESSON:", 46, "#FFE27A", { a: "start", ls: 3 });
  lesson.forEach((s, i) => { body += T(-680, -130 + i * 78, typ(s, .4 + i * .7), 56, "#E8FFF9", { a: "start" }); });
  body += T(-680, -130 + L * 78 + 50, "BEATEN BY:", 46, "#FFE27A", { a: "start", ls: 3 });
  beaten.forEach((s, i) => { body += T(-680, -130 + L * 78 + 130 + i * 74, typ(s, .5 + (L + i) * .7), 54, "#7CFFC4", { a: "start" }); });
  body += `<rect x="${n2(-690 + 26 * Math.floor(u * 2) % 2)}" y="330" width="40" height="10" fill="#7CFFC4" opacity="${Math.floor(u * 2.5) % 2 ? 0 : .9}"/>`;
  return `<rect width="1920" height="1080" fill="#0A1E26"/><g opacity=".14">${[...Array(28)].map((_, i) => `<path d="M0 ${i * 40 + (u * 30) % 40} H1920" stroke="${G3.trim}" stroke-width="3"/>`).join("")}</g>` + `<g data-lab="1">${TF(960, 560, k, body)}</g>`; }
// PAUSE & PREDICT (full frame, the card before the 4-second Think!)
function ppCard(t, t0) { const k = spring(t, t0, .45);
  return `<rect width="1920" height="1080" fill="#5B3FD9"/><g opacity=".16" transform="translate(960 540) rotate(${n2((t - t0) * 6)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1500 * Math.cos(i * Math.PI / 7))} ${n2(1500 * Math.sin(i * Math.PI / 7))} L${n2(1500 * Math.cos(i * Math.PI / 7 + .12))} ${n2(1500 * Math.sin(i * Math.PI / 7 + .12))} Z" fill="#fff"/>`).join("")}</g>`
    + `<g data-lab="1">` + TF(960, 470, k, BIGT(0, 0, "PAUSE &amp;", 150, "#fff", { sw: .16 }) + BIGT(0, 170, "PREDICT", 170, P.sun, { sw: .16 })) + `</g>`
    + TF(960, 860, spring(t, t0 + .3, .4), `<rect x="-300" y="-50" width="600" height="100" rx="50" fill="#fff" ${OL(8)}/>${T(0, 18, "Think about this first.", 46, "#5B3FD9")}`); }
// the 4-second Think! countdown: the question STAYS on screen (house rule), the picture, a ring counting 4 -> 0
function thinkCard(t, t0, q, pic, o = {}) { const D = 4, rs = ringState(t, t0, D), inT = t >= t0 && t < t0 + D;
  const ring = ringTimer(1640, 640, t < t0 + D ? rs.frac : 0, t < t0 + D ? rs.secs : 0, t, { R: 150, sw: 26, tick: rs.tick, shut: pulse(t, t0 + D, .01, .5), chg: inT ? rs.chg : -9, ns: 1.0 });
  return plainBackdrop({ c0: "#F2EEFF", c1: "#CFC2FF" }) + `<g data-lab="1">${T(960, 170, q, Math.min(66, 66 * 1600 / tw(q, 66, 700)), INK4)}</g>` + pic + ring
    + OP(t >= t0 - .1 ? 1 : 0, `<g data-lab="1">${TF(1640, 400, 1 + .05 * Math.sin(t * 6), BIGT(0, 0, "Think!", 80, P.sun))}</g>`); }

/* ================================================================ THE PICK BOARD ================================================================ */
// a pick card (numbered, readable: the label 2 lines, cap height over 40 px): n, col, the picture (svg centred at 0,0 in a 420 x 300 box), lines
function pkCard(t, n, lines, pic, o = {}) { const col = ["#3A8DFF", "#7B5CF6", "#D9822B"][n - 1], fit = (s, z = 56) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="pkc${n}${o.id || ""}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#pkc${n}${o.id || ""})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -80)">${pic}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (lines[1] ? T(0, 146, lines[0], fit(lines[0]), "#fff") + T(0, 216, lines[1], fit(lines[1]), "#fff") : T(0, 190, lines[0], fit(lines[0], 70), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${INK4}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, INK4);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp) s += TF(40, -292, lerp(2, 1, eo((t - o.stamp) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, "THE ANSWER", 52, "#fff")}</g>`);
  return s; }
// a buddy's round face chip (the sit painting, cropped; the score bar's chip) as a card icon; GLITCH v0.3's little head
const faceChip = (who, r = 90) => s4chip(who, 0, r);
const g3Chip = (t, r = 90) => `<circle r="${r + 5}" fill="${G3.trim}"/><circle r="${r}" fill="#E8F6F2"/><clipPath id="g3c${r}"><circle r="${r}"/></clipPath><g clip-path="url(#g3c${r})"><g transform="translate(0 ${n2(r * 1.55 - 4 * Math.sin(t * 2.6))}) rotate(${n2(2 * Math.sin(t * 1.7))}) scale(${n2(r / 150)}) translate(-250 -560)"><use href="#s_glitch_v3idle"/><g>${g3Face("happy", 0, 0, t)}</g></g></g>`;

/* ================================================================ THE SORTING (pictures, table, organiser) ================================================================ */
// little picture icons (centred, about 160 px): cat, plant, mushroom, fan, ball, toy dog
const ICON = {
  cat: () => `<g transform="translate(0 40)"><path d="M-60 0 Q-64 -70 -30 -86 L-44 -130 L-10 -100 Q0 -104 10 -100 L44 -130 L30 -86 Q64 -70 60 0 Z" fill="#FF9838" ${OL(6)}/><circle cx="-20" cy="-66" r="7" fill="${INK4}"/><circle cx="20" cy="-66" r="7" fill="${INK4}"/><path d="M-6 -50 L6 -50 L0 -42 Z" fill="#FF8FB1"/><path d="M60 -10 Q100 -30 84 -70" stroke="${INK4}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M60 -10 Q100 -30 84 -70" stroke="#FF9838" stroke-width="8" fill="none" stroke-linecap="round"/></g>`,
  plant: () => `<g transform="translate(0 70) scale(.5)">${beanP(0, "healthy")}</g>`,
  mushroom: () => `<g transform="translate(0 60) scale(1.3)"><rect x="-12" y="-60" width="24" height="60" fill="#F4E7D2" ${OL(4)}/><path d="M-58 -52 Q0 -128 58 -52 Z" fill="#C8702E" ${OL(5)}/><circle cx="-20" cy="-76" r="8" fill="#F7D9B6"/><circle cx="18" cy="-88" r="6" fill="#F7D9B6"/></g>`,
  fan: () => `<g transform="translate(0 84) scale(.4)">${fanP(0, { sticker: false })}</g>`,
  ball: () => `<g transform="translate(0 56) scale(1.2)">${ballP(20, 52)}</g>`,
  dog: () => `<g transform="translate(-10 70) scale(.62)">${toyDog(0, { sticker: false, wag: 0 })}</g>`,
};
const ICONNAME = { cat: "CAT", plant: "PLANT", mushroom: "MUSHROOM", fan: "FAN", ball: "BALL", dog: "TOY DOG" };
// a picture card on the floor (or held up): the icon over its name
const picCardA1 = (k) => `<rect x="-120" y="-150" width="240" height="300" rx="22" fill="#fff" ${OL(7)}/><g transform="translate(0 -30)">${ICON[k]()}</g><rect x="-100" y="80" width="200" height="54" rx="12" fill="#F3EEE2"/>${T(0, 120, ICONNAME[k], Math.min(40, 40 * 190 / tw(ICONNAME[k], 40, 700)), INK4)}`;
// the TABLE (two columns), filling in row by row from t0 (TAP TAP!)
function tableCard(t, t0) { const rows = [["CAT", "FAN"], ["PLANT", "BALL"], ["MUSHROOM", "TOY DOG"]];
  let s = `<rect x="-560" y="-330" width="1120" height="660" rx="26" fill="#fff" ${OL(10)}/><rect x="-560" y="-330" width="560" height="130" rx="26" fill="#2FA84F"/><rect x="0" y="-330" width="560" height="130" rx="26" fill="#E36A12"/><rect x="-560" y="-250" width="1120" height="50" fill="none"/>`
    + `<rect x="-560" y="-230" width="560" height="30" fill="#2FA84F"/><rect x="0" y="-230" width="560" height="30" fill="#E36A12"/><path d="M0 -330 V330 M-560 -200 H560" stroke="${INK4}" stroke-width="8"/><rect x="-560" y="-330" width="1120" height="660" rx="26" fill="none" ${OL(10)}/>`
    + T(-280, -242, "LIVING", 62, "#fff", { ls: 3 }) + T(280, -242, "NON-LIVING", 62, "#fff", { ls: 3 });
  rows.forEach((r, i) => { const a = t0 + .35 + i * .45; if (i) s += `<path d="M-540 ${-200 + i * 176} H540" stroke="#D8D0C0" stroke-width="4"/>`;
    r.forEach((w, j) => { if (t >= a + j * .2) s += TF(j ? 280 : -280, -110 + i * 176, spring(t, a + j * .2, .35), T(0, 22, w, 64, INK4)); }); });
  return s; }
// the GRAPHIC ORGANISER (a mind-map style organiser; plain lines, no arrowheads): THINGS AROUND US -> LIVING / NON-LIVING -> the things
function organiser(t, t0) { const ap = (d) => spring(t, t0 + d, .4), box = (x, y, w, txt, fill, size = 50) => `<rect x="${x - w / 2}" y="${y - 50}" width="${w}" height="100" rx="50" fill="${fill}" ${OL(8)}/>` + T(x, y + 18, txt, size, "#fff", { ls: 2 });
  let s = TF(0, -300, ap(0), box(0, 0, 640, "THINGS AROUND US", "#5B3FD9", 52));
  for (const [sx, lab, col, items] of [[-430, "LIVING", "#2FA84F", ["CAT", "PLANT", "MUSHROOM"]], [430, "NON-LIVING", "#E36A12", ["FAN", "BALL", "TOY DOG"]]]) {
    if (t >= t0 + .4) s += `<path d="M0 -250 L${sx} -110" stroke="${INK4}" stroke-width="8" opacity="${n2(clamp((t - t0 - .4) / .3))}"/>`;
    s += TF(sx, -60, ap(.6), box(0, 0, 420, lab, col));
    items.forEach((w, i) => { const d = .9 + i * .25, y = 110 + i * 120, x = sx + (sx < 0 ? -1 : 1) * 40;
      if (t >= t0 + d) s += `<path d="M${sx} -10 L${sx} ${y} L${x} ${y}" stroke="${INK4}" stroke-width="6" fill="none" opacity=".8"/>` + TF(x + (sx < 0 ? -1 : 1) * 130, y, spring(t, t0 + d, .35), `<rect x="-130" y="-42" width="260" height="84" rx="20" fill="#fff" stroke="${col}" stroke-width="7"/>` + T(0, 16, w, Math.min(44, 44 * 230 / tw(w, 44, 700)), INK4)); }); }
  return s; }

/* ================================================================ ACT 2 · THE BEAN TEST, THE LEAF AND LIGHT ================================================================ */
// a photo (a polaroid frame) with a caption, the picture svg centred at (0, -30)
const photoP = (pic, cap, o = {}) => `<g transform="rotate(${o.rot || 0})"><rect x="-200" y="-250" width="400" height="460" rx="12" fill="#fff" ${OL(7)} filter="url(#dropS)"/><rect x="-170" y="-220" width="340" height="320" fill="${o.bg || "#DFF2FF"}"/><clipPath id="ph${o.id || ""}"><rect x="-170" y="-220" width="340" height="320"/></clipPath><g clip-path="url(#ph${o.id || ""})">${pic}</g>`
  + (cap ? T(0, 168, cap, Math.min(38, 38 * 330 / tw(cap, 38, 700)), INK4) : "") + `</g>`;
// a leaf in the sun (the leaf glows softly when there is light): lit 0..1
function sunLeaf(t, lit = 1) { const g = lit * (.6 + .4 * Math.sin(t * 3));
  return `<g transform="translate(-560 -330)"><circle r="120" fill="#FFD23A" ${OL(8)}/>${[...Array(12)].map((_, i) => `<path d="M0 -150 V-200" stroke="#FFB800" stroke-width="14" stroke-linecap="round" transform="rotate(${i * 30 + t * 10})"/>`).join("")}</g>`
    + [...Array(5)].map((_, i) => `<path d="M${-470 + i * 30} ${-240 + i * 40} L${-120 + i * 60} ${-30 + i * 50}" stroke="#FFE27A" stroke-width="18" stroke-linecap="round" opacity="${n2(.55 * lit)}"/>`).join("")
    + `<g transform="translate(160 120) rotate(-20)"><path d="M-380 0 C -200 -230 220 -230 380 0 C 220 230 -200 230 -380 0 Z" fill="${LEAFG}" ${OL(10)}/><path d="M-380 0 C -200 -230 220 -230 380 0 C 220 230 -200 230 -380 0 Z" fill="#E8FF7A" opacity="${n2(.4 * g)}"/><path d="M-360 0 H360" stroke="${LEAFD}" stroke-width="10"/>${[-240, -120, 0, 120, 240].map((x) => `<path d="M${x} 0 L${x + 90} -110 M${x} 0 L${x + 90} 110" stroke="${LEAFD}" stroke-width="6"/>`).join("")}<path d="M-380 0 L-520 30" stroke="${LEAFD}" stroke-width="16" stroke-linecap="round"/></g>`; }
// a clipboard (Pip holds up the class's test)
const clipboardP = (title = "OUR BEAN TEST") => `<rect x="-170" y="-230" width="340" height="440" rx="20" fill="#B98846" ${OL(7)}/><rect x="-146" y="-190" width="292" height="380" rx="8" fill="#fff" ${OL(4)}/><rect x="-60" y="-250" width="120" height="50" rx="14" fill="#9AA6B2" ${OL(6)}/>`
  + T(0, -140, title, 30, INK4) + [0, 1, 2].map((i) => `<rect x="-120" y="${-110 + i * 96}" width="80" height="78" rx="6" fill="#DFF2FF" stroke="${INK4}" stroke-width="3"/><path d="M-20 ${-80 + i * 96} H110 M-20 ${-56 + i * 96} H80" stroke="#BBB" stroke-width="6" stroke-linecap="round"/>`).join("");
// a watering can (Momo's): tilt (deg) and water drops while pouring
function canP(t, tilt = 0, pour = 0) { let s = `<g transform="rotate(${n2(tilt)})"><path d="M-70 -110 L60 -110 L50 0 L-60 0 Z" fill="#43C6A8" ${OL(6)}/><path d="M50 -80 L150 -150" stroke="${INK4}" stroke-width="22" stroke-linecap="round"/><path d="M50 -80 L150 -150" stroke="#43C6A8" stroke-width="12" stroke-linecap="round"/><ellipse cx="156" cy="-154" rx="18" ry="10" fill="#2E9C86" ${OL(4)} transform="rotate(-35 156 -154)"/><path d="M-60 -110 Q-110 -70 -60 -30" stroke="${INK4}" stroke-width="12" fill="none"/></g>`;
  if (pour > 0) for (let i = 0; i < 9; i++) { const u = ((t * 2.2 + i / 9) % 1); s += `<ellipse cx="${n2(150 + 20 * Math.sin(i) + u * 30)}" cy="${n2(-130 + u * 200)}" rx="6" ry="10" fill="#6FC3FF" opacity="${n2(pour * (1 - u))}"/>`; }
  return s; }
// a water bottle (Pip's)
const bottleP = () => `<rect x="-26" y="-120" width="52" height="120" rx="16" fill="#9DDCFF" ${OL(5)}/><rect x="-26" y="-70" width="52" height="40" fill="#3A8DFF" opacity=".5"/><rect x="-14" y="-142" width="28" height="26" rx="6" fill="#3A8DFF" ${OL(4)}/>`;

/* ================================================================ ACT 3 · GROW, RESPOND, REPRODUCE ================================================================ */
// the kindergarten's height chart on the wall (two marks: JAN and NOW); o.mark1, o.mark2 (0..1 shown)
function heightChart(t, o = {}) { let s = `<rect x="-130" y="-760" width="260" height="760" rx="20" fill="#FFF8EA" ${OL(8)}/>`;
  for (let i = 0; i <= 14; i++) s += `<path d="M-130 ${-40 - i * 50} h${i % 2 ? 40 : 70}" stroke="${INK4}" stroke-width="5"/>` + (i % 2 ? "" : T(-30, -30 - i * 50, String(60 + i * 5), 28, INK4, { a: "start" }));
  s += `<path d="M110 -720 Q80 -600 116 -480 T110 -240" stroke="#FF8FB1" stroke-width="16" fill="none" opacity=".5"/>` + T(0, -700, "HOW TALL?", 32, "#E5484D");
  if (o.mark1) s += OP(o.mark1, `<path d="M-130 -360 H130" stroke="#3A8DFF" stroke-width="10"/><g data-lab="1">${tpill(200, -360, "JANUARY", 34, "#3A8DFF", "#fff")}</g>`);
  if (o.mark2) s += OP(o.mark2, `<path d="M-130 -560 H130" stroke="#E36A12" stroke-width="10"/><g data-lab="1">${tpill(200, -560, "NOW", 34, "#E36A12", "#fff")}</g>`);
  return s; }
// a growing plant at stage i: 0 seed, 1 seedling, 2 young plant with leaves, 3 plant with flowers (bigger and more complex)
function growStage(i) { if (i === 0) return `<ellipse cx="0" cy="-30" rx="46" ry="30" fill="#C9A06A" ${OL(6)}/><path d="M-20 -36 q20 -12 40 0" stroke="#8A6A3A" stroke-width="4" fill="none"/>`;
  const H = [0, 120, 240, 360][i]; let s = `<path d="M0 0 C -6 ${-H * .4} 6 ${-H * .7} 0 ${-H}" stroke="${LEAFD}" stroke-width="${6 + i * 2}" fill="none"/>`;
  const leaves = [0, 2, 6, 10][i]; for (let j = 0; j < leaves; j++) { const y = -H * (.3 + .6 * j / Math.max(1, leaves)), sg = j % 2 ? 1 : -1; s += `<g transform="translate(0 ${n2(y)}) rotate(${sg * 55})"><path d="M0 0 C 14 -22 54 -16 58 0 C 54 16 14 22 0 0 Z" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="3"/></g>`; }
  if (i === 1) s += `<g transform="translate(0 ${-H})"><path d="M0 0 C -30 -30 -60 -10 -50 10 C -30 14 -10 8 0 0 Z M0 0 C 30 -30 60 -10 50 10 C 30 14 10 8 0 0 Z" fill="${LEAFL}" stroke="${LEAFD}" stroke-width="3"/></g>`;
  if (i === 3) for (const [x, y] of [[0, -H], [-50, -H * .75], [50, -H * .8]]) s += `<g transform="translate(${x} ${y})">${[...Array(6)].map((_, k) => `<ellipse cy="-16" rx="10" ry="16" fill="#FF8FB1" stroke="#C2457A" stroke-width="2" transform="rotate(${k * 60})"/>`).join("")}<circle r="9" fill="#FFC83A"/></g>`;
  return s; }
// a row of photos: seed, seedling, young plant, plant with flowers
function growRow(t, t0, o = {}) { const caps = ["SEED", "SEEDLING", "YOUNG PLANT", "WITH FLOWERS"];
  return [0, 1, 2, 3].map((i) => t < t0 + i * .35 - .02 ? "" : TF(-630 + i * 420, 0, spring(t, t0 + i * .35, .4) * .9, photoP(`<rect x="-170" y="40" width="340" height="80" fill="#8A6A4A"/><g transform="translate(0 50) scale(${[1.2, 1, .8, .62][i]})">${growStage(i)}</g>`, caps[i], { id: "g" + i + (o.id || ""), rot: [-3, 2, -2, 3][i] }))).join(""); }
// the seed tray: 12 seeds, labelled SMALL STONES (GLITCH's mistake) or SEEDS
const seedTray = (lab = "SMALL STONES", o = {}) => shadowE(200, 12) + `<rect x="-200" y="-70" width="400" height="70" rx="12" fill="#6E8B6A" ${OL(6)}/><rect x="-184" y="-60" width="368" height="40" rx="8" fill="#5A3A24"/>`
  + [...Array(12)].map((_, i) => `<ellipse cx="${-160 + (i % 6) * 64}" cy="${-48 + Math.floor(i / 6) * 18}" rx="16" ry="10" fill="#C9A06A" stroke="#7A5A30" stroke-width="3"/>`).join("")
  + `<g transform="translate(0 -100) rotate(-4)"><rect x="${n2(-tw(lab, 34, 700) / 2 - 22)}" y="-30" width="${n2(tw(lab, 34, 700) + 44)}" height="60" rx="10" fill="#fff" ${OL(5)}/>${T(0, 12, lab, 34, o.labCol || "#C2410C")}</g>`;
// a pot of soil with shoots pushing up (u 0..1 the time-lapse)
function shootPot(t, u, o = {}) { let s = shadowE(110, 10);
  for (const [x, d] of [[-50, 0], [0, .15], [50, .3]]) { const g = clamp((u - d) / .6); if (g <= 0) continue; const H = 40 + 150 * g;
    s += `<path d="M${x} -110 C ${x - 4} ${-110 - H * .5} ${x + 4} ${-110 - H * .8} ${x} ${-110 - H}" stroke="${LEAFD}" stroke-width="7" fill="none"/><g transform="translate(${x} ${-110 - H})">${g > .4 ? `<path d="M0 0 C -24 -26 -50 -8 -42 8 C -26 12 -8 6 0 0 Z M0 0 C 24 -26 50 -8 42 8 C 26 12 8 6 0 0 Z" fill="${LEAFL}" stroke="${LEAFD}" stroke-width="3" transform="scale(${n2(clamp((g - .4) / .4))})"/>` : `<path d="M0 0 q-10 10 0 18" stroke="${LEAFD}" stroke-width="7" fill="none"/>`}</g>`; }
  return s + `<path d="M-130 -110 L130 -110 L104 0 L-104 0 Z" fill="#D9784A" ${OL(6)}/><ellipse cx="0" cy="-110" rx="130" ry="16" fill="#5A3A24" ${OL(4)}/>`; }
// a picture-book page: "cat" (a cat with her kittens) or "hen" (a hen, eggs, a chick hatching: crack 0..1)
function bookPage(t, kind, crack = 0) { let p = `<rect x="-600" y="-360" width="1200" height="720" rx="18" fill="#FFF3DC" ${OL(10)}/><path d="M0 -360 V360" stroke="#D9C7A6" stroke-width="10"/>`;
  if (kind === "cat") { const kit = (x, y, k, c) => TF(x, y, k, `<ellipse cx="0" cy="-30" rx="56" ry="34" fill="${c}" ${OL(5)}/><circle cx="46" cy="-58" r="30" fill="${c}" ${OL(5)}/><path d="M30 -82 L36 -104 L50 -86 M54 -86 L66 -104 L70 -80" fill="${c}" stroke="${INK4}" stroke-width="5"/><circle cx="54" cy="-60" r="4" fill="${INK4}"/>`);
    p += TF(-280, 120, 1.6, `<ellipse cx="0" cy="-60" rx="120" ry="70" fill="#FF9838" ${OL(6)}/><circle cx="100" cy="-120" r="56" fill="#FF9838" ${OL(6)}/><path d="M66 -160 L76 -206 L104 -170 M114 -170 L140 -206 L146 -160" fill="#FF9838" stroke="${INK4}" stroke-width="6"/><path d="M90 -120 q8 6 16 0 M120 -122 q8 6 16 0" stroke="${INK4}" stroke-width="5" fill="none"/><path d="M-120 -60 Q-170 -100 -150 -150" stroke="${INK4}" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M-120 -60 Q-170 -100 -150 -150" stroke="#FF9838" stroke-width="10" fill="none" stroke-linecap="round"/>`)
      + kit(200, 160, 1.1, "#FFB870") + kit(380, 120, 1, "#F2E3CF") + kit(300, 250, .95, "#FF9838") + T(300, -260, "KITTENS", 54, INK4); }
  else { p += TF(-300, 170, 1.4, `<ellipse cx="0" cy="-90" rx="110" ry="84" fill="#fff" ${OL(6)}/><circle cx="80" cy="-180" r="44" fill="#fff" ${OL(6)}/><path d="M70 -226 q10 -22 24 0 q10 -20 22 2" fill="#E5484D" stroke="${INK4}" stroke-width="4"/><path d="M122 -180 L150 -170 L122 -160 Z" fill="#FFC83A" ${OL(4)}/><circle cx="92" cy="-186" r="6" fill="${INK4}"/><path d="M-40 -100 q40 30 80 0" stroke="#D8D0C0" stroke-width="6" fill="none"/>`)
      + [[160, 230], [270, 240]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="44" ry="56" fill="#F7E7C8" ${OL(6)}/>`).join("")
      + (crack < 1 ? `<g transform="translate(400 220)"><ellipse rx="54" ry="68" fill="#F7E7C8" ${OL(6)}/>${crack > 0 ? `<path d="M-40 -6 l14 -12 l12 12 l14 -14 l14 12 l14 -10" stroke="${INK4}" stroke-width="5" fill="none"/>` : ""}</g>` : "")
      + (crack > .3 ? TF(400, 190 - 40 * clamp((crack - .3) / .7), 1, `<circle r="44" fill="#FFE27A" ${OL(5)}/><circle cx="14" cy="-8" r="5" fill="${INK4}"/><path d="M36 0 L56 6 L36 12 Z" fill="#FF9838" ${OL(3)}/>`) + (crack >= 1 ? `<path d="M346 250 q54 50 108 0 L446 280 L354 280 Z" fill="#F7E7C8" ${OL(5)}/>` : "") : "")
      + T(300, -260, "EGGS AND A CHICK", 50, INK4); }
  return p; }
// a museum sign: EXTINCT, a dodo outline
const extinctSign = () => `<rect x="-520" y="-330" width="1040" height="660" rx="24" fill="#2B2147" ${OL(10)}/><rect x="-490" y="-300" width="980" height="600" rx="16" fill="none" stroke="#D9B45A" stroke-width="5"/>`
  + `<g transform="translate(-180 150) scale(1.5)"><path d="M-80 0 Q-110 -90 -40 -130 Q-10 -150 20 -130 Q40 -200 80 -190 Q120 -180 110 -140 L150 -130 Q130 -110 100 -110 Q90 -80 80 -50 Q60 0 -10 10 Z" fill="none" stroke="#F3E3C2" stroke-width="7" stroke-linejoin="round"/><path d="M-20 10 L-26 50 M20 6 L24 50" stroke="#F3E3C2" stroke-width="7"/><circle cx="84" cy="-160" r="6" fill="#F3E3C2"/></g>`
  + T(240, -150, "THE DODO", 60, "#F3E3C2", { ls: 3 }) + BIGT(240, 10, "EXTINCT", 110, P.sun, { sw: .14 }) + T(240, 110, "They all died out.", 44, "#F3E3C2");
// the three words with icons (GROW · RESPOND TO CHANGES · REPRODUCE)
function threeWords(t, t0s) { const W = [["GROW", (k) => `<g transform="translate(0 60) scale(.42)">${growStage(3)}</g>`], ["RESPOND", (k) => `<g transform="translate(0 70) scale(.45)">${mimosaP(t, .2)}</g>`], ["REPRODUCE", (k) => `<g transform="translate(0 66) scale(.55)">${shootPot(t, 1)}</g>`]];
  return W.map(([w, ic], i) => t < t0s[i] - .02 ? "" : TF(-560 + i * 560, 0, spring(t, t0s[i], .4), `<rect x="-240" y="-280" width="480" height="560" rx="34" fill="#fff" ${OL(10)}/><rect x="-220" y="-260" width="440" height="330" rx="24" fill="#E4F6EA"/>${ic()}${T(0, 170, w, Math.min(76, 76 * 420 / tw(w, 76, 700)), P.leafDeep)}${i === 1 ? T(0, 232, "TO CHANGES", 44, P.leafDeep) : ""}`)).join(""); }
// the recycling truck (side view, facing LEFT: it reverses to the right, the back of the truck at the right); rev = reversing lights
function truckP(t, o = {}) { const wr = (t * 200) % 360;
  const wheel = (x) => `<g transform="translate(${x} -48)"><circle r="48" fill="#333A44" ${OL(6)}/><circle r="22" fill="#9AA6B2"/><path d="M-22 0 H22 M0 -22 V22" stroke="#5A6470" stroke-width="5" transform="rotate(${n2(o.moving ? wr : 0)})"/></g>`;
  return shadowE(330, 16) + `<rect x="-330" y="-300" width="180" height="210" rx="24" fill="#2FA84F" ${OL(7)}/><rect x="-310" y="-280" width="120" height="90" rx="12" fill="#BFE6FF" ${OL(5)}/>`
    + `<rect x="-160" y="-360" width="500" height="270" rx="16" fill="#2E9C55" ${OL(7)}/>${[0, 1, 2, 3].map((i) => `<path d="M${-120 + i * 110} -340 V-120" stroke="#25803F" stroke-width="10"/>`).join("")}`
    + `<g transform="translate(90 -235)"><circle r="56" fill="#fff" ${OL(5)}/><path d="M-22 -20 L0 -40 L22 -20 M30 6 L40 32 L10 34 M-30 6 L-40 32 L-10 34" stroke="#2FA84F" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`
    + T(90, -140, "RECYCLING", 40, "#fff", { ls: 2 }) + `<rect x="-340" y="-100" width="690" height="20" fill="#5A6470" ${OL(5)}/>` + wheel(-240) + wheel(150) + wheel(260)
    + (o.rev ? `<rect x="334" y="-200" width="20" height="40" rx="6" fill="${Math.floor(t * 4) % 2 ? "#FFF3B0" : "#FFC83A"}" ${OL(4)}/>` : ""); }
// the climax checklist card: NEEDS water · food · air / CAN grow · respond · reproduce; marks [[t, ok], ...] for each of the six
function checkCard(t, marks = []) { const items = [["NEEDS", "WATER"], ["NEEDS", "FOOD"], ["NEEDS", "AIR"], ["CAN", "GROW"], ["CAN", "RESPOND"], ["CAN", "REPRODUCE"]];
  let s = `<rect x="-560" y="-400" width="1120" height="800" rx="30" fill="#FFF8EA" ${OL(10)}/><rect x="-560" y="-400" width="1120" height="110" rx="30" fill="#5B3FD9"/><rect x="-560" y="-330" width="1120" height="40" fill="#5B3FD9"/><rect x="-560" y="-400" width="1120" height="800" rx="30" fill="none" ${OL(10)}/>`
    + T(0, -326, "CHECK EVERY CLUE", 58, "#fff", { ls: 3 }) + T(-270, -230, "IT NEEDS...", 46, "#5B3FD9") + T(270, -230, "IT CAN...", 46, "#5B3FD9");
  items.forEach(([a, b], i) => { const col = i < 3 ? 0 : 1, row = i % 3, x = col ? 270 : -270, y = -110 + row * 160;
    s += `<rect x="${x - 240}" y="${y - 56}" width="480" height="112" rx="22" fill="#fff" stroke="#C9BEEA" stroke-width="6"/>` + T(x + 40, y + 20, b, Math.min(58, 58 * 300 / tw(b, 58, 700)), INK4) + `<rect x="${x - 220}" y="${y - 36}" width="72" height="72" rx="14" fill="#F3EEFF" stroke="#C9BEEA" stroke-width="4"/>`;
    const m = marks[i]; if (m && t >= m[0]) s += markIn(t, m[0], x - 184, y, .95, m[1]); });
  return s; }
// a battery (the toy's batteries are not food)
const batteryP = () => `<rect x="-60" y="-150" width="120" height="260" rx="20" fill="#2B2147" ${OL(7)}/><rect x="-26" y="-178" width="52" height="30" rx="8" fill="#9AA6B2" ${OL(5)}/><rect x="-60" y="-150" width="120" height="90" rx="20" fill="#FFC83A"/><rect x="-60" y="-80" width="120" height="20" fill="#FFC83A"/><rect x="-60" y="-150" width="120" height="260" rx="20" fill="none" ${OL(7)}/>${T(0, -90, "+", 70, INK4)}${T(0, 70, "–", 70, "#fff")}`;
// the Clean-Up Day sheet with the MISSION COMPLETE! stamp (THUNK!) at ts
function missionSheet(t, ts) { let s = `<rect x="-640" y="-420" width="1280" height="840" rx="18" fill="#fff" ${OL(10)}/><rect x="-640" y="-420" width="1280" height="120" rx="18" fill="#2FA84F"/><rect x="-640" y="-330" width="1280" height="30" fill="#2FA84F"/><rect x="-640" y="-420" width="1280" height="840" rx="18" fill="none" ${OL(10)}/>`
    + T(0, -340, "CLEAN-UP DAY · BLOCK 214", 54, "#fff", { ls: 2 }) + [0, 1, 2, 3, 4].map((i) => `<rect x="-560" y="${-250 + i * 60}" width="36" height="36" rx="6" fill="none" stroke="${INK4}" stroke-width="4"/>${tickA1(-542, -232 + i * 60, .55)}<path d="M-500 ${-232 + i * 60} H${100 + (i % 3) * 120}" stroke="#D0D0D0" stroke-width="10" stroke-linecap="round"/>`).join("");
  if (t >= ts) { const k = lerp(2.4, 1, eo((t - ts) / .14)) * (1 + .04 * wob(t, ts + .14, .4));
    s += TF(0, 160, k, `<g transform="rotate(-6)"><rect x="-600" y="-180" width="1200" height="380" rx="30" fill="#FFF3F0" stroke="#E5484D" stroke-width="14" opacity=".96"/>${BIGT(0, -70, "MISSION COMPLETE!", 104, "#E5484D", { sw: .12 })}${T(0, 10, "WE WON WITH:", 46, INK4, { ls: 3 })}`
      + T(0, 80, "SORT BY SAME AND DIFFERENT", 50, "#C2410C") + T(0, 140, "TEST IT AND WATCH · CHECK EVERY CLUE", 46, "#C2410C") + `</g>`); }
  return s; }
// the charging dock at dusk (GLITCH's sting): a little round pad with a cable, the three log cards glowing in turn
const dockP = (t) => shadowE(150, 12) + `<ellipse cx="0" cy="-16" rx="150" ry="34" fill="#9AA6B2" ${OL(6)}/><ellipse cx="0" cy="-24" rx="120" ry="22" fill="${G3.trim}" opacity="${n2(.6 + .3 * Math.sin(t * 2))}"/><path d="M150 -16 Q260 0 300 -60" stroke="${INK4}" stroke-width="10" fill="none"/>`;
// the camera lens (the blooper): a big lens filling the frame with a LIVING sticker on it
const lensP = (t, st) => `<rect width="1920" height="1080" fill="#1A1A22"/><circle cx="960" cy="540" r="470" fill="#2A2E38" stroke="#000" stroke-width="20"/><circle cx="960" cy="540" r="360" fill="#141820"/><circle cx="960" cy="540" r="250" fill="#1E3550"/><circle cx="880" cy="450" r="70" fill="#fff" opacity=".18"/><circle cx="1060" cy="640" r="30" fill="#fff" opacity=".1"/>`;
// the kindergarten box (the toy goes back): a cheerful plastic box with KINDERGARTEN on it
const kinderBox = () => shadowE(170, 12) + `<path d="M-170 -180 L170 -180 L150 0 L-150 0 Z" fill="#FF8FB1" ${OL(7)}/><rect x="-180" y="-196" width="360" height="30" rx="10" fill="#FF6F9A" ${OL(6)}/>` + T(0, -80, "KINDERGARTEN", 34, "#fff", { ls: 2 }) + [[-110, -130], [100, -40], [-60, -30]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="14" fill="${["#FFC83A", "#3A8DFF", "#43BF6C"][i]}"/>`).join("");
// a bench (Basil asleep on it in the blooper)
const benchP = () => shadowE(300, 14) + `<rect x="-300" y="-150" width="600" height="40" rx="12" fill="#B98846" ${OL(7)}/><rect x="-280" y="-110" width="30" height="110" fill="#8A6A4A" ${OL(5)}/><rect x="250" y="-110" width="30" height="110" fill="#8A6A4A" ${OL(5)}/>`;
// the "A FEW MINUTES LATER" / "ONE WEEK LATER" caption card (a cream strip with a little clock); o.small a second line
const laterCap = (t, t0, txt, o = {}) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(960, o.y || 150, spring(t, t0, .4), `<rect x="${n2(-tw(txt, 64, 700) / 2 - 110)}" y="-60" width="${n2(tw(txt, 64, 700) + 170)}" height="120" rx="60" fill="#FFF8EA" ${OL(8)}/><g transform="translate(${n2(-tw(txt, 64, 700) / 2 - 50)} 0)"><circle r="34" fill="#fff" ${OL(6)}/><path d="M0 0 V-22 M0 0 L${n2(16 * Math.cos(t * 6))} ${n2(16 * Math.sin(t * 6))}" stroke="${INK4}" stroke-width="6" stroke-linecap="round"/></g>${T(30, 22, txt, 64, INK4)}` + (o.small ? T(30, 100, o.small, 40, "#fff", { x: `stroke="${INK4}" stroke-width="10" paint-order="stroke"` }) : ""))}</g>`;
