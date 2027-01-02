// e8look.js: S1 EP8: THE GUESTS' LOOKS, copied from the teacher's reference pictures (ref/higgsfield_2026-12-29/): hairstyles (HAIR8, used by
// head6 / headSide through the identity's h8), clothes drawn on the v2 body (OUTFIT8, through the identity's fit), feet (b2foot) and the
// small things worn or carried. The v2 BUILD IS NOT CHANGED: the same body, hips, legs, arms and hands; these are colours and layers on it.
const L8 = (d, col, w = 5) => `<path d="${d}" fill="${col}" ${OL(w)}/>`;
const S8 = (d, col, w = 3, op = 1) => `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`;
const C8 = (x, y, r, col, w = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${OL(w)}/>`;
const lt8 = (hex, f = 1.9) => "#" + [1, 3, 5].map((i) => Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * f + 18))).toString(16).padStart(2, "0")).join("");
// a curly mass: circles whose inner outlines are covered, so only the scalloped outside edge shows
const sc8 = (list, col) => list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" ${OL(5)}/>`).join("") + list.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1.5}" fill="${col}"/>`).join("");
// a plait from (x0, y0) down to (x1, y1): n overlapping beads, a tuft at the end; tie = the colour of a band above the tuft
const plait8 = (x0, y0, x1, y1, n, r, col, tie) => { let s = ""; const tx = x1 + (x1 - x0) / n * .9, ty = y1 + (y1 - y0) / n * .9; s += `<path d="M${x1 - r * .7} ${y1} Q${tx - r} ${ty + r} ${tx} ${ty + r * 1.8} Q${tx + r} ${ty + r} ${x1 + r * .7} ${y1} Z" fill="${col}" ${OL(4)}/>`;
  for (let i = n - 1; i >= 0; i--) { const u = n > 1 ? i / (n - 1) : 0, x = x0 + (x1 - x0) * u + (i % 2 ? 2.5 : -2.5), y = y0 + (y1 - y0) * u; s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${r}" ry="${n2(r * .82)}" fill="${col}" ${OL(4)}/><path d="M${n2(x - r * .5)} ${n2(y - r * .3)} q${n2(r * .5)} ${n2(r * .5)} ${r} 0" stroke="${lt8(col)}" stroke-width="2" fill="none" opacity=".55"/>`; }
  if (tie) s += `<rect x="${n2(x1 - r * .8)}" y="${n2(y1 - 2)}" width="${n2(r * 1.6)}" height="7" rx="3" fill="${tie}" ${OL(3)}/>`; return s; };
const bow8 = (x, y, col = "#D9342F") => `<path d="M${x} ${y} l-15 -9 v18 Z M${x} ${y} l15 -9 v18 Z" fill="${col}" ${OL(3)}/><circle cx="${x}" cy="${y}" r="4.5" fill="${col}" ${OL(3)}/>`;
const star8 = (x, y, r, col = "#F6D02F") => { let d = ""; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; d += `${i ? "L" : "M"}${n2(x + Math.cos(a) * q)} ${n2(y + Math.sin(a) * q)} `; } return `<path d="${d}Z" fill="${col}" ${OL(3)}/>`; };
const flw8 = (x, y) => [[0, -5], [5, 3], [-5, 3]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="5.2" fill="#FFFFFF" stroke="${INK4}" stroke-width="2"/><circle cx="${x + a}" cy="${y + b}" r="1.6" fill="#F2C230"/>`).join("");
const strand8 = (d, col) => `<path d="${d}" stroke="${INK4}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${col}" stroke-width="8.5" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${lt8(col)}" stroke-width="2.4" fill="none" stroke-dasharray="2 9" opacity=".7"/>`;
const CAPF8 = "M-53 -10 Q-60 -80 0 -82 Q60 -80 53 -10 Q50 -40 30 -53 Q10 -59 0 -67 Q-10 -59 -30 -53 Q-50 -40 -53 -10 Z";   // front: a centre parting
const CAPS8 = "M-52 6 Q-58 -52 -12 -62 Q26 -66 41 -40 Q20 -44 4 -30 Q-12 -10 -22 24 Q-42 30 -52 6 Z";   // side: smooth hair drawn back
const CAPD8 = "M-50 -6 Q-50 -46 -12 -54 Q24 -58 38 -38 Q30 -32 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 18 Q-40 20 -50 -6 Z";   // side: the plain short cap
/* each style: ft = front view, over the face's top; fb = front view, behind the face; fa = front view, things on top (clips, flowers);
   st / sb / sa = the same for the side view (the head faces +x); noEar = the hair covers the ear side-on */
const HAIR8 = {
  quiff: { ft: (c) => L8("M-53 -12 Q-62 -78 -6 -82 Q28 -86 46 -72 L60 -78 Q60 -62 54 -52 Q58 -32 53 -12 Q48 -30 42 -42 Q24 -34 4 -46 Q-18 -38 -40 -44 Q-48 -30 -53 -12 Z", c) + S8("M-22 -66 Q4 -76 32 -62", lt8(c), 3, .5),
    st: (c) => L8("M-52 2 Q-60 -54 -14 -64 Q22 -72 44 -58 L56 -62 Q54 -46 46 -38 Q36 -30 26 -38 Q2 -40 -12 -24 Q-26 -6 -26 20 Q-42 26 -52 2 Z", c, 4) + S8("M-10 -52 Q14 -60 36 -50", lt8(c), 3, .5) },
  side: { ft: (c) => L8("M-53 -12 Q-62 -80 0 -82 Q62 -80 53 -12 Q50 -34 42 -44 Q14 -30 -18 -54 Q-34 -46 -44 -34 Q-50 -24 -53 -12 Z", c) + S8("M-18 -54 Q-10 -68 2 -76", lt8(c), 3, .5),
    st: (c) => L8("M-52 2 Q-58 -52 -12 -62 Q26 -66 43 -42 Q34 -30 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 20 Q-44 26 -52 2 Z", c, 4) },
  buzz: { ft: (c) => L8("M-52 -20 Q-58 -78 0 -80 Q58 -78 52 -20 Q50 -42 40 -50 Q0 -58 -40 -50 Q-50 -42 -52 -20 Z", c), st: (c) => L8(CAPD8, c, 4) },
  grey: { ft: (c) => L8("M-52 -22 Q-58 -76 0 -78 Q58 -76 52 -22 Q50 -46 38 -54 Q0 -62 -38 -54 Q-50 -46 -52 -22 Z", c) + S8("M-24 -72 l-6 12 M0 -76 v13 M24 -72 l6 12", lt8(c, 1.25), 3, .7),
    st: (c) => L8(CAPD8, c, 4) + S8("M-30 -44 l-8 12 M-10 -52 l-6 12 M12 -54 l-2 12", lt8(c, 1.25), 3, .7) },
  plaits: { fb: (c) => plait8(-58, 4, -64, 62, 4, 11, c) + plait8(58, 4, 64, 62, 4, 11, c) + bow8(-66, 66) + bow8(66, 66),
    ft: (c) => L8("M-54 -8 Q-62 -80 0 -82 Q62 -80 54 -8 Q50 -30 44 -40 Q32 -34 22 -46 Q10 -36 0 -46 Q-10 -36 -22 -46 Q-32 -34 -44 -40 Q-50 -30 -54 -8 Z", c),
    sb: (c) => plait8(-32, 26, -40, 92, 5, 11, c) + bow8(-41, 96),
    st: (c) => L8("M-52 2 Q-58 -52 -12 -62 Q26 -66 42 -42 L41 -29 Q31 -36 22 -29 Q0 -40 -14 -24 Q-28 -6 -28 20 Q-44 26 -52 2 Z", c, 4) },
  curlybob: { fb: (c) => sc8([[-54, -24, 18], [-62, 2, 18], [-58, 28, 18], [-44, 46, 15], [54, -24, 18], [62, 2, 18], [58, 28, 18], [44, 46, 15]], c),
    ft: (c) => sc8([[-46, -48, 18], [-25, -64, 18], [0, -70, 18], [25, -64, 18], [46, -48, 18]], c) + L8("M-50 -28 Q-52 -62 0 -66 Q52 -62 50 -28 Q40 -40 30 -31 Q20 -42 10 -31 Q0 -42 -10 -31 Q-20 -42 -30 -31 Q-40 -40 -50 -28 Z", c),
    fa: () => S8("M-52 -50 Q0 -92 52 -50", INK4, 11) + S8("M-52 -50 Q0 -92 52 -50", "#3D55A8", 6.5),
    sb: (c) => sc8([[-48, -24, 18], [-56, 0, 18], [-54, 26, 18], [-40, 44, 16], [-20, 50, 13]], c),
    st: (c) => sc8([[-42, -44, 18], [-22, -58, 18], [2, -62, 18], [24, -54, 16]], c) + L8("M-50 -6 Q-50 -46 -12 -54 Q24 -58 40 -38 L39 -27 Q30 -35 22 -28 Q0 -40 -14 -24 Q-28 -6 -28 18 Q-40 20 -50 -6 Z", c, 4),
    sa: () => S8("M12 -68 Q0 -46 -8 -22", INK4, 10) + S8("M12 -68 Q0 -46 -8 -22", "#3D55A8", 6) },
  plait: { fb: (c) => `<ellipse cx="-38" cy="38" rx="14" ry="12" fill="${c}" ${OL(4)}/><ellipse cx="38" cy="38" rx="14" ry="12" fill="${c}" ${OL(4)}/>`, ft: (c) => L8(CAPF8, c) + S8("M0 -81 V-66", lt8(c), 3, .6),
    fa: () => `<circle cx="0" cy="-37" r="3.4" fill="#C2283A"/><circle cx="-52" cy="10" r="4.6" fill="#E8B93A" ${OL(2.5)}/><circle cx="52" cy="10" r="4.6" fill="#E8B93A" ${OL(2.5)}/>` + flw8(-47, -45) + flw8(47, -45),
    sb: (c) => plait8(-42, 30, -50, 168, 10, 12, c, "#E79AAA"), st: (c) => L8(CAPS8, c, 4), sa: () => flw8(-26, -36) + `<circle cx="-12" cy="25" r="4.6" fill="#E8B93A" ${OL(2.5)}/>` },
  lowbun: { ft: (c) => L8(CAPF8, c) + S8("M0 -81 V-66 M-20 -74 Q-36 -60 -42 -40 M20 -74 Q36 -60 42 -40", "#9A9AA0", 3, .7),
    sb: (c) => C8(-54, 30, 20, c) + S8("M-64 22 q10 8 6 18 M-52 14 q8 10 2 26", "#9A9AA0", 3, .7) + `<rect x="-40" y="16" width="8" height="22" rx="4" fill="#7A5A7A" ${OL(3)}/>`, st: (c) => L8(CAPS8, c, 4) + S8("M26 -52 Q-14 -56 -38 -16 M34 -42 Q-4 -40 -30 6", "#9A9AA0", 3, .7) },
  bob: { fb: (c) => L8("M-58 -30 Q-68 20 -60 49 L60 49 Q68 20 58 -30 Z", c), ft: (c) => L8("M-57 47 Q-67 -82 0 -84 Q67 -82 57 47 L43 47 Q46 0 43 -35 L-43 -35 Q-46 0 -43 47 Z", c), fa: () => star8(-44, -57, 14),
    st: (c) => L8("M-56 42 Q-64 -54 -12 -64 Q28 -68 43 -42 L41 -28 L20 -28 Q22 10 18 46 Q-20 54 -56 42 Z", c, 4), sa: () => star8(2, -46, 13), noEar: 1 },
  spiky: { ft: (c) => L8("M-52 -16 Q-56 -60 -44 -70 L-37 -86 L-24 -75 L-12 -92 L0 -77 L14 -92 L24 -75 L39 -84 L44 -68 Q56 -56 52 -16 Q44 -40 30 -46 Q0 -52 -30 -46 Q-44 -40 -52 -16 Z", c),
    st: (c) => L8("M-52 2 Q-58 -40 -46 -54 L-48 -70 L-31 -62 L-25 -80 L-9 -66 L3 -84 L16 -66 L34 -78 L38 -58 L52 -60 L44 -40 Q34 -30 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 20 Q-44 26 -52 2 Z", c, 4) },
  braids: { fb: (c) => [-1, 1].map((s) => [0, 1, 2].map((j) => strand8(`M${s * (46 + j * 8)} -16 Q${s * (56 + j * 9)} 30 ${s * (48 + j * 10)} ${96 + j * 5}`, c)).join("")).join(""),
    ft: (c) => L8(CAPF8, c) + [1, 2, 3, 4].map((k) => S8(`M${-2 - k * 3} -78 Q${-10 - k * 9} -70 ${-14 - k * 9} ${-52 + k * 4} M${2 + k * 3} -78 Q${10 + k * 9} -70 ${14 + k * 9} ${-52 + k * 4}`, lt8(c, 2.6), 2.6, .5)).join(""),
    sb: (c) => [0, 1, 2].map((j) => strand8(`M-46 24 Q${-62 + j * 8} 60 ${-58 + j * 11} ${112 - j * 5}`, c)).join(""),
    st: (c) => L8(CAPS8, c, 4) + S8("M30 -52 Q-18 -60 -46 -8 M36 -43 Q-8 -46 -40 12 M14 -61 Q-30 -58 -50 -22 M22 -34 Q-6 -30 -28 20", lt8(c, 2.6), 2.6, .5), sa: () => `<rect x="-54" y="18" width="16" height="9" rx="4" fill="#3D55A8" ${OL(3)}/>` },
  wavybun: { fb: (c) => L8("M-54 -30 Q-74 0 -62 26 Q-76 50 -60 74 Q-50 90 -34 80 L-30 20 L30 20 L34 80 Q50 90 60 74 Q76 50 62 26 Q74 0 54 -30 Z", c) + S8("M-58 4 Q-50 30 -56 56 M58 4 Q50 30 56 56", lt8(c, 1.5), 3, .6),
    ft: (c) => C8(0, -88, 20, c) + `<rect x="-9" y="-76" width="18" height="8" rx="4" fill="#7A5AA8" ${OL(3)}/>` + L8(CAPF8, c) + S8("M0 -81 V-66 M-24 -70 Q-40 -56 -44 -38 M24 -70 Q40 -56 44 -38", lt8(c, 1.5), 3, .6),
    sb: (c) => C8(-28, -64, 18, c) + L8("M-44 -32 Q-70 -4 -58 24 Q-74 50 -58 78 Q-44 94 -26 82 Q-14 60 -20 20 Z", c) + S8("M-52 0 Q-44 30 -50 62", lt8(c, 1.5), 3, .6),
    st: (c) => L8(CAPS8, c, 4) + S8("M26 -52 Q-14 -56 -38 -16", lt8(c, 1.5), 3, .6), sa: () => `<rect x="-30" y="-56" width="14" height="8" rx="4" fill="#7A5AA8" ${OL(3)}/>` },
  curly: { ft: (c) => sc8([[-50, -26, 17], [-56, -48, 18], [-41, -68, 18], [-19, -80, 18], [6, -84, 18], [30, -78, 18], [48, -62, 18], [56, -42, 17], [52, -24, 15]], c)
      + `<path d="M-50 -24 Q-54 -66 0 -70 Q54 -66 50 -24 Q40 -44 26 -40 Q12 -50 0 -42 Q-14 -50 -28 -40 Q-40 -44 -50 -24 Z" fill="${c}"/>` + S8("M-50 -24 Q-40 -44 -28 -40 Q-14 -50 0 -42 Q12 -50 26 -40 Q40 -44 50 -24", INK4, 4) + S8("M-30 -62 q8 -8 14 0 M4 -68 q8 -8 14 0 M28 -56 q8 -6 12 2", lt8(c, 1.6), 3, .6),
    st: (c) => sc8([[-44, 14, 14], [-48, -6, 17], [-52, -28, 18], [-40, -48, 18], [-20, -62, 18], [4, -66, 18], [26, -58, 17], [40, -45, 13]], c)
      + `<path d="${CAPD8}" fill="${c}"/>` + S8("M38 -38 Q30 -32 24 -38 Q0 -40 -14 -24 Q-28 -6 -28 18", INK4, 3.5) + S8("M-34 -40 q8 -8 14 0 M-6 -52 q8 -8 14 0", lt8(c, 1.6), 3, .6) },
};
const tacheF8 = (c) => `<path d="M-27 17 Q-14 4 0 12 Q14 4 27 17 Q16 27 0 19 Q-16 27 -27 17 Z" fill="${c}" ${OL(3)}/>`, tacheS8 = (c) => `<path d="M33 17 Q46 11 56 24 Q46 30 33 24 Z" fill="${c}" ${OL(3)}/>`;
/* ---- feet: bare, sandals, flip-flops, socks under school shoes, trainers. f = the sole's point on the ground */
function b2foot(f, dir, shoe, front, o, sk) { const k = o.foot, x = f[0], y = f[1], d = dir; if (!k) return b2shoe(f, dir, shoe, front);
  if (k === "sock") return (front ? `<rect x="${n2(x - 20)}" y="${n2(y - 64)}" width="40" height="20" rx="5" fill="#F7F8F4" ${B2OL()}/>` : `<rect x="${n2(x - 21)}" y="${n2(y - 64)}" width="42" height="20" rx="5" fill="#F7F8F4" ${B2OL()}/>`) + b2shoe(f, dir, shoe, front);
  if (k === "sneak") return b2shoe(f, dir, shoe, front) + (front ? `<path d="M${n2(x - 24)} ${n2(y - 5)} H${n2(x + 24)}" stroke="#F7F8F4" stroke-width="6" stroke-linecap="round"/><path d="M${n2(x - 9)} ${n2(y - 34)} h18 M${n2(x - 10)} ${n2(y - 26)} h20" stroke="#F7F8F4" stroke-width="3" stroke-linecap="round"/>` : `<path d="M${n2(x - 20 * d)} ${n2(y - 5)} H${n2(x + 34 * d)}" stroke="#F7F8F4" stroke-width="6" stroke-linecap="round"/><path d="M${n2(x + 6 * d)} ${n2(y - 40)} l${10 * d} 8 M${n2(x + 14 * d)} ${n2(y - 44)} l${10 * d} 8" stroke="#F7F8F4" stroke-width="3" stroke-linecap="round"/>`);
  const foot = front ? `<path d="M${n2(x - 25)} ${n2(y)} Q${n2(x - 29)} ${n2(y - 33)} ${n2(x)} ${n2(y - 35)} Q${n2(x + 29)} ${n2(y - 33)} ${n2(x + 25)} ${n2(y)} Z" fill="${sk}" ${B2OL()}/><path d="M${n2(x - 9)} ${n2(y - 2)} v-8 M${n2(x)} ${n2(y - 2)} v-9 M${n2(x + 9)} ${n2(y - 2)} v-8" stroke="${INK4}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`
    : `<path d="M${n2(x - 21 * d)} ${n2(y)} Q${n2(x - 29 * d)} ${n2(y - 33)} ${n2(x - 3 * d)} ${n2(y - 35)} Q${n2(x + 22 * d)} ${n2(y - 33)} ${n2(x + 39 * d)} ${n2(y - 14)} Q${n2(x + 45 * d)} ${n2(y)} ${n2(x + 32 * d)} ${n2(y)} Z" fill="${sk}" ${B2OL()}/><path d="M${n2(x + 31 * d)} ${n2(y - 3)} v-7 M${n2(x + 37 * d)} ${n2(y - 3)} v-5" stroke="${INK4}" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>`;
  if (k === "bare") return foot;
  const sole = front ? `<path d="M${n2(x - 27)} ${n2(y - 1)} H${n2(x + 27)}" stroke="${INK4}" stroke-width="10" stroke-linecap="round"/><path d="M${n2(x - 27)} ${n2(y - 1)} H${n2(x + 27)}" stroke="${shoe}" stroke-width="5.5" stroke-linecap="round"/>` : `<path d="M${n2(x - 24 * d)} ${n2(y - 1)} H${n2(x + 42 * d)}" stroke="${INK4}" stroke-width="10" stroke-linecap="round"/><path d="M${n2(x - 24 * d)} ${n2(y - 1)} H${n2(x + 42 * d)}" stroke="${shoe}" stroke-width="5.5" stroke-linecap="round"/>`;
  const st = (dd) => `<path d="${dd}" stroke="${INK4}" stroke-width="9" fill="none" stroke-linecap="round"/><path d="${dd}" stroke="${shoe}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  if (k === "flip") return foot + sole + (front ? st(`M${n2(x - 20)} ${n2(y - 8)} Q${n2(x - 8)} ${n2(y - 24)} ${n2(x)} ${n2(y - 9)} Q${n2(x + 8)} ${n2(y - 24)} ${n2(x + 20)} ${n2(y - 8)}`) : st(`M${n2(x + 30 * d)} ${n2(y - 6)} Q${n2(x + 16 * d)} ${n2(y - 26)} ${n2(x - 2 * d)} ${n2(y - 12)}`));
  return foot + sole + (front ? st(`M${n2(x - 24)} ${n2(y - 12)} Q${n2(x)} ${n2(y - 22)} ${n2(x + 24)} ${n2(y - 12)}`) + st(`M${n2(x - 20)} ${n2(y - 24)} Q${n2(x)} ${n2(y - 34)} ${n2(x + 20)} ${n2(y - 24)}`) : st(`M${n2(x + 30 * d)} ${n2(y - 6)} Q${n2(x + 26 * d)} ${n2(y - 22)} ${n2(x + 18 * d)} ${n2(y - 27)}`) + st(`M${n2(x + 6 * d)} ${n2(y - 6)} Q${n2(x + 4 * d)} ${n2(y - 26)} ${n2(x - 4 * d)} ${n2(y - 33)}`) + st(`M${n2(x - 18 * d)} ${n2(y - 8)} Q${n2(x - 22 * d)} ${n2(y - 20)} ${n2(x - 20 * d)} ${n2(y - 28)}`)); }
/* ---- clothes on the v2 body. c = { at(a, b): a point a units up the body from the hem and b units across (side view: + = the front; front
   view: + = screen right), front, q3, H, sk, sh, pa, o }. Returns { on: drawn on the body and cut to its shape, back: behind the body,
   top: over the body, uncut }. The body's own outline is drawn again over "on". */
const fit8 = (c) => { const q = (a, b) => { const v = c.at(a, b); return `${n2(v[0])} ${n2(v[1])}`; }, pl = (pts) => "M" + pts.map((p) => q(p[0], p[1])).join(" L") + " Z", ln = (pts) => "M" + pts.map((p) => q(p[0], p[1])).join(" L"),
  F = (pts, col, w = 3) => `<path d="${pl(pts)}" fill="${col}" ${w ? B2OL(w) : ""}/>`, K = (pts, w = 3, col = INK4, op = 1) => `<path d="${ln(pts)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${op}"/>`,
  E = (a, b, rx, ry, col, w = 3) => { const v = c.at(a, b); return `<ellipse cx="${n2(v[0])}" cy="${n2(v[1])}" rx="${n2(rx * c.H)}" ry="${n2(ry * c.H)}" fill="${col}" ${w ? B2OL(w) : ""}/>`; }; return { q, pl, ln, F, K, E }; };
const collar8 = (c, g, col) => c.front ? g.F([[1.36, -.24], [1.13, 0], [1.36, .24], [1.5, .2], [1.5, -.2]], col) + g.K([[1.13, 0], [1.36, 0]], 2.4, INK4, .6) + g.K([[1.1, 0], [.3, 0]], 2.2, INK4, .25) : g.F([[1.46, 0], [1.2, .32], [1.3, .02]], col);
const OUTFIT8 = {
  shirt: (c) => { const g = fit8(c); return { on: collar8(c, g, c.sh) }; },
  tee: (c) => { const g = fit8(c); return { on: c.front ? `<path d="M${g.q(1.38, -.2)} Q${g.q(1.16, 0)} ${g.q(1.38, .2)}" fill="${c.sk}" ${B2OL(3)}/>` : "" }; },
  pinafore: (c) => { const g = fit8(c), N = c.pa; return { on: c.front ? g.F([[-.3, -.8], [1.04, -.8], [1.04, .8], [-.3, .8]], N, 0) + g.F([[1.02, -.33], [1.7, -.33], [1.7, -.17], [1.02, -.17]], N) + g.F([[1.02, .33], [1.7, .33], [1.7, .17], [1.02, .17]], N) + g.K([[1.04, -.8], [1.04, .8]]) + g.K([[.44, -.8], [.44, .8]], 2.4, INK4, .5) + collar8(c, g, c.sh)
      : g.F([[-.3, -.8], [1.04, -.8], [1.04, .8], [-.3, .8]], N, 0) + g.F([[1.02, -.1], [1.7, -.1], [1.7, .1], [1.02, .1]], N) + g.K([[1.04, -.8], [1.04, .8]]) + g.K([[.44, -.8], [.44, .8]], 2.4, INK4, .5) + collar8(c, g, c.sh) }; },
  vest: (c) => { const g = fit8(c), O = "#F28A2E", Y = "#F2C230"; return { on: c.front ? g.F([[-.3, -.8], [1.7, -.8], [1.7, -.2], [1.02, -.035], [-.3, -.035]], O) + g.F([[-.3, .8], [1.7, .8], [1.7, .2], [1.02, .035], [-.3, .035]], O)
        + [-1, 1].map((s) => g.F([[.2, s * .34], [.48, s * .34], [.48, s * .1], [.2, s * .1]], b2tone(O, .93), 2.6) + g.K([[.41, s * .34], [.41, s * .1]], 2.4) + g.K([[.98, s * .32], [.98, s * .14]], 2.6)).join("") + g.K([[1.32, -.15], [.86, .03], [1.32, .15]], 2.6, Y) + g.E(.8, .03, .055, .075, Y, 2.6)
      : g.F([[-.3, -.8], [1.7, -.8], [1.7, .8], [-.3, .8]], O, 0) + g.F([[.2, .02], [.48, .02], [.48, .3], [.2, .3]], b2tone(O, .93), 2.6) + g.K([[.41, .02], [.41, .3]], 2.4) + g.K([[1.3, .2], [.9, .32]], 2.6, Y) + g.E(.84, .33, .05, .07, Y, 2.6) }; },
  cardigan: (c) => { const g = fit8(c), W = "#F4F1EA", badge = (b) => g.K([[1.36, b - .1], [.92, b], [1.36, b + .1]], 2.4, "#8A949C") + g.F([[.66, b - .09], [.92, b - .09], [.92, b + .09], [.66, b + .09]], "#FFFFFF", 2.6) + g.F([[.71, b - .05], [.83, b - .05], [.83, b + .05], [.71, b + .05]], "#5E9A6E", 0);
    return { on: c.front ? g.F([[-.3, -.15], [1.7, -.15], [1.7, .15], [-.3, .15]], W) + badge(0) + g.K([[.12, -.8], [.12, -.15]], 2.4, INK4, .5) + g.K([[.12, .15], [.12, .8]], 2.4, INK4, .5) : g.F([[-.3, .2], [1.7, .2], [1.7, .8], [-.3, .8]], W) + g.K([[.12, -.8], [.12, .2]], 2.4, INK4, .5) + g.K([[1.34, .24], [.94, .3]], 2.4, "#8A949C") + g.F([[.7, .24], [.94, .24], [.94, .38], [.7, .38]], "#FFFFFF", 2.6) }; },
  raincoat: (c) => { const g = fit8(c); return { back: c.front ? "" : g.E(1.36, -.3, .15, .2, c.sh, 3.6),
    on: c.front ? g.F([[1.5, -.14], [1.36, -.14], [1.18, 0], [1.36, .14], [1.5, .14]], "#F4F1EA", 0) + g.K([[1.5, -.3], [1.16, 0], [1.5, .3]]) + g.K([[1.16, 0], [-.1, 0]]) + g.K([[.52, -.32], [.42, -.14]]) + g.K([[.52, .32], [.42, .14]]) : g.K([[.52, .08], [.42, .26]]) + g.K([[1.5, .16], [-.1, .34]], 2.4, INK4, .45) }; },
  hoodie: (c) => { const g = fit8(c); return { back: c.front ? "" : g.E(1.34, -.3, .15, .2, c.sh, 3.6),
    on: c.front ? g.F([[1.5, -.2], [1.4, -.2], [1.16, 0], [1.4, .2], [1.5, .2]], b2tone(c.sh, .78), 0) + g.K([[1.5, -.32], [1.14, 0], [1.5, .32]]) + g.F([[.2, -.28], [.5, -.2], [.5, .2], [.2, .28]], b2tone(c.sh, .93), 2.6) + g.K([[.1, -.8], [.1, .8]], 2.4, INK4, .5) + g.K([[1.1, -.05], [.92, -.06]], 2.4, "#F4F1EA") + g.K([[1.1, .05], [.92, .06]], 2.4, "#F4F1EA")
      : g.K([[.5, .06], [.24, .3]], 2.6) + g.K([[.1, -.8], [.1, .8]], 2.4, INK4, .5) }; },
  blouse: (c) => { const g = fit8(c), col = "#D5E2C5"; return { on: c.front ? g.E(1.27, -.11, .11, .1, col, 2.8) + g.E(1.27, .11, .11, .1, col, 2.8) + g.K([[1.12, 0], [.4, 0]], 2.2, INK4, .25) : g.E(1.33, .2, .11, .09, col, 2.8) }; },
  kameez: (c) => { const g = fit8(c), D = "#F8D3D8"; return c.front ? { back: g.F([[1.34, -.44], [1.3, -.62], [-.5, -.7], [-.56, -.5]], D) + g.F([[1.34, .44], [1.3, .62], [-.5, .7], [-.56, .5]], D),
      on: `<path d="M${g.q(1.6, -.5)} L${g.q(1.3, -.5)} Q${g.q(.72, 0)} ${g.q(1.3, .5)} L${g.q(1.6, .5)} L${g.q(1.6, .3)} L${g.q(1.4, .3)} Q${g.q(1.1, 0)} ${g.q(1.4, -.3)} L${g.q(1.6, -.3)} Z" fill="${D}" ${B2OL(3)}/>` + `<path d="M${g.q(1.24, -.36)} Q${g.q(.92, 0)} ${g.q(1.24, .36)}" fill="none" stroke="${INK4}" stroke-width="2.2" opacity=".35"/>` }
    : { back: c.bent ? "" : g.F([[1.44, -.16], [1.36, -.44], [-.52, -.66], [-.6, -.42], [.3, -.34]], D) + g.K([[1.2, -.34], [-.4, -.52]], 2.2, INK4, .3), on: g.F([[1.7, -.6], [1.7, .7], [1.02, .7], [1.26, -.6]], D) + g.K([[1.14, .6], [1.36, -.5]], 2.2, INK4, .3) }; },
  fisher: (c) => { const g = fit8(c), W = "#F7F8F4", B = "#4E6FB0"; return { on: c.front ? g.F([[1.5, -.16], [1.36, -.16], [1.14, 0], [1.36, .16], [1.5, .16]], c.sk) + g.F([[1.7, .1], [1.7, .34], [.72, .36], [.72, .12]], W) + g.K([[.8, .12], [.8, .36]], 3, B) + g.K([[.87, .12], [.87, .36]], 3, B)
      : g.F([[1.7, .12], [1.7, .34], [.7, .38], [.7, .16]], W) + g.K([[.78, .16], [.78, .38]], 3, B) + g.K([[.85, .16], [.85, .38]], 3, B) }; },
};
// Paolo's toy truck, in his hand (0, 0 = the hand's centre)
const truck8 = `<g transform="translate(-4 12)"><rect x="-36" y="-17" width="40" height="21" rx="3" fill="#3F8FD6" ${B2OL(3)}/><path d="M6 -21 h17 q9 2 11 13 v12 h-28 Z" fill="#D9483A" ${B2OL(3)}/><rect x="12" y="-16" width="12" height="9" rx="2" fill="#CFE8F6"/><circle cx="-24" cy="7" r="8.5" fill="#22242A" ${B2OL(2.5)}/><circle cx="22" cy="7" r="8.5" fill="#22242A" ${B2OL(2.5)}/><circle cx="-24" cy="7" r="3" fill="#C9CED6"/><circle cx="22" cy="7" r="3" fill="#C9CED6"/></g>`;
// a convex outline round a set of points (the skirt over both legs)
const hull8 = (P) => { const p = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), lo = [], up = []; for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); } for (const q of p.slice().reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); } return lo.slice(0, -1).concat(up.slice(0, -1)); };
/* ---- THE IDENTITIES (they replace the plain stand-in entries of e8art.js PPL). Ages and sizes come from the script, not the pictures:
   Arun 16, Kuya Jun about 30, Ms Lakshmi about 40, Ms Okafor and Mrs Diaz adults, Lola Nena about 70 (small, a little stooped), Leo 12,
   Bea 10, Paolo 6, the pupils 8 to 10, the fisherman about 50. Keys: h8 = hairstyle, fit = clothes, slv = how much of the arm the sleeve
   covers, cut = how far down the leg the shorts / skirt / lungi / tunic reaches (build units), skirt = it is one piece round both legs (its
   flare), shin = the lower leg's colour ("skin" = bare), foot = bare / sandal / flip / sock / sneak, stoop = degrees. */
const SET8 = (k, v) => { const keep = { name: PPL[k].name, who: PPL[k].who, uid: PPL[k].uid, mood: PPL[k].mood }; for (const q of Object.keys(PPL[k])) delete PPL[k][q]; Object.assign(PPL[k], keep, { hairS: "short" }, v); };
const UNI8 = { shirt: "#F7F6F0", pants: "#2E3A66", shin: "skin", foot: "sock", shoe: "#22222A" };
SET8("arun", { skin: "#B5764E", hair: "#1E1B20", h8: "quiff", shirt: "#F7F6F0", fit: "shirt", slv: .45, pants: "#2F4A7C", shoe: "#5A3A2A", foot: "sandal" });
SET8("lakshmi", { skin: "#B5764E", hair: "#1E1B20", h8: "plait", woman: 1, shirt: "#E79AAA", fit: "kameez", slv: .5, pants: "#E79AAA", cut: .62, skirt: .05, shin: "#F8D3D8", shoe: "#8A5A3A", foot: "sandal" });
SET8("kidA", { ...UNI8, skin: "#C08A60", hair: "#1E1B20", h8: "plaits", fit: "pinafore", slv: .4, cut: .5, skirt: .12 });
SET8("kidB", { ...UNI8, skin: "#B5764E", hair: "#1E1B20", h8: "side", fit: "shirt", slv: .45, cut: .42, skirt: 0, shorts: 1 });
SET8("kidC", { ...UNI8, skin: "#B07850", hair: "#1E1B20", h8: "curlybob", shirt: "#EEF0FA", fit: "shirt", slv: .4, cut: .48, skirt: .13, pleat: 1 });
SET8("kidD", { ...UNI8, skin: "#A0683F", hair: "#1E1B20", h8: "buzz", fit: "shirt", slv: .45, cut: .42, skirt: 0, shorts: 1 });
SET8("fisher", { skin: "#8E5E42", hair: "#8C8C90", h8: "grey", tache: "#8C8C90", shirt: "#6FA79E", fit: "fisher", slv: .5, pants: "#4E6FB0", cut: .8, skirt: .04, check: "#DDE6F5", shin: "skin", foot: "bare" });
SET8("fisher2", { skin: "#9C6B48", hair: "#3A3640", h8: "buzz", shirt: "#C98A4A", fit: "tee", slv: .5, pants: "#7A4A52", cut: .8, skirt: .04, check: "#E9D9C0", shin: "skin", foot: "bare" });
SET8("jun", { skin: "#E8B88A", hair: "#1E1B20", h8: "buzz", shirt: "#34406A", fit: "vest", slv: .42, pants: "#4A4038", cut: .72, shin: "#22242A", shoe: "#22242A" });
SET8("lola", { skin: "#E0A47C", hair: "#C9C9CC", h8: "lowbun", woman: 1, old: 1, shirt: "#A9C290", fit: "blouse", slv: .8, pants: "#A27AA0", cut: .95, skirt: .07, shin: "skin", shoe: "#8A5A8A", foot: "flip", stoop: 7 });
SET8("bea", { skin: "#EBC29A", hair: "#1E1B20", h8: "bob", shirt: "#E87C96", fit: "tee", slv: .42, pants: "#5A7CC0", cut: .45, skirt: 0, shorts: 1, shin: "skin", shoe: "#D9483A", foot: "flip" });
SET8("paolo", { skin: "#D9A074", hair: "#1E1B20", h8: "spiky", shirt: "#F2D44A", fit: "tee", slv: .42, pants: "#5FA050", cut: .45, skirt: 0, shorts: 1, shin: "skin", foot: "bare", heldN: truck8 });
SET8("okafor", { skin: "#7A4E38", hair: "#1A1820", h8: "braids", woman: 1, shirt: "#5E9A6E", fit: "cardigan", pants: "#2E3440", shoe: "#3A4250", foot: "sneak" });
SET8("diaz", { skin: "#D9A27E", hair: "#6B4A3A", h8: "wavybun", woman: 1, shirt: "#8E78B4", fit: "raincoat", pants: "#4A6E9A", shoe: "#9A9AA4", foot: "sneak" });
SET8("leo", { skin: "#D9A074", hair: "#5A4030", h8: "curly", shirt: "#C8524A", fit: "hoodie", pants: "#7E858C", shoe: "#E9E6DE", foot: "sneak" });
Object.assign(PPL.fog, { poncho: "#4E6B55", shirt: "#4E6B55", pants: "#1E1E22", glove: "#6A6A6E", shoe: "#7A5A40" });
// the other pupils and the third boatman: the same four designs, other skins (each needs its own name in the body scans)
[["kidE", "kidA", "#B07850"], ["kidF", "kidB", "#C08A60"], ["kidG", "kidC", "#A0683F"], ["kidH", "kidD", "#B5764E"]].forEach(([k, s, skin]) => { for (const q of Object.keys(PPL[k])) delete PPL[k][q]; Object.assign(PPL[k], PPL[s], { who: k, uid: k, skin }); });
for (const q of Object.keys(PPL.fisher3)) delete PPL.fisher3[q]; Object.assign(PPL.fisher3, PPL.fisher2, { who: "fisher3", uid: "fisher3", shirt: "#7A8C5A", pants: "#4A6A5A", hair: "#6E6A70" });
