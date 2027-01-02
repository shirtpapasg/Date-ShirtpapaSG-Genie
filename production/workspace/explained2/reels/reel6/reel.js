// reel.js: Instagram Reel 6 "Ice in a towel" (Basil, Momo, Pip). The look follows the teacher's reel-6-towel.mp4: the sky-blue gradient,
// bare ice with heat arrows ("melts fast") vs ice wrapped in a pink towel ("melts slowly"). Shared parts: ../common/core.js.
window.REEL = { bg: ["#1482B3", "#0D5B8A", "#083461"] };
const X6 = { p: 200, b: 540, m: 880 };
const ice = (x, y, s = 1, melt = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})"><ellipse cx="0" cy="62" rx="${n2(60 + 50 * melt)}" ry="${n2(10 + 6 * melt)}" fill="#7FD0F5" opacity="${n2(.3 + .5 * melt)}"/>`
  + `<rect x="-52" y="${n2(-52 + 30 * melt)}" width="104" height="${n2(110 - 30 * melt)}" rx="18" fill="#D8F3FF" stroke="${C.ink}" stroke-width="5"/><path d="M-30 ${n2(-34 + 30 * melt)} h30" stroke="#FFFFFF" stroke-width="9" stroke-linecap="round"/></g>`;
// ice wrapped in a towel (pink with stripes), the towel's folds show trapped air dots
const towel = (x, y, s = 1, air = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})"><ellipse cx="0" cy="66" rx="70" ry="11" fill="#7FD0F5" opacity=".3"/>`
  + `<path d="M-92 60 q-10 -90 20 -120 q40 -30 72 -10 q32 -20 72 10 q30 30 20 120 z" fill="#F5A3C2" stroke="${C.ink}" stroke-width="5"/><path d="M-72 -10 q72 26 144 0 M-80 30 q80 22 160 0" stroke="#FFFFFF" stroke-width="7" fill="none" opacity=".75"/>`
  + `<path d="M-6 -70 q6 -18 20 -6" stroke="${C.ink}" stroke-width="5" fill="none"/>`
  + (air ? OP(air, [[-50, 10], [-20, -30], [28, -24], [54, 16], [-6, 40], [30, 46], [-56, 46]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="7" fill="#FFFFFF" stroke="#C04A7A" stroke-width="3"/>`).join("")) : "") + `</g>`;
const heatIn = (x, y, ang, t, ph, L = 70) => { const u = ((t * .8 + ph) % 1), a = Math.sin(Math.PI * u), r = 130 - 40 * u;
  const cx = x + Math.cos(ang) * r, cy = y + Math.sin(ang) * r, rot = ang * 180 / Math.PI + 180;
  return `<g transform="translate(${n2(cx)} ${n2(cy)}) rotate(${n2(rot)})" opacity="${n2(a)}"><path d="M-${L / 2} 0 H${L / 2 - 10}" stroke="${C.red}" stroke-width="9" stroke-linecap="round"/><path d="M${L / 2 - 26} -14 L${L / 2} 0 L${L / 2 - 26} 14" stroke="${C.red}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`; };
function diagram(t) { const y0 = DY, P1 = LN.p1; let s = "";
  const melt = ss(B.why + .5, B.exam, t) * .6, w = t >= P1.t ? ss(P1.t, P1.t + .5, t) : 0;
  const pill = (cx, txt, col) => `<rect x="${cx - 110}" y="${y0 + 28}" width="220" height="58" rx="29" fill="${col}"/>` + TX(cx, y0 + 70, txt, 34, "#FFFFFF", { w: 800 });
  s += pill(290, "Bare ice", "#3E9BCF") + pill(790, "In a towel", "#D9628F");
  s += ice(290, y0 + 260, 1.15, melt);
  [-150, -90, -30, 30].forEach((d, i) => { s += heatIn(290, y0 + 260, d * Math.PI / 180 + Math.PI * (i % 2 ? 1.1 : 0), t, i * .25); });
  s += ice(790, y0 + 196, .85, melt * .2) + towel(790, y0 + 260, 1.2, w);
  [-150, -30].forEach((d, i) => { s += OP(1 - .6 * w, heatIn(790, y0 + 260, d * Math.PI / 180, t * .5, i * .5, 56)); });
  s += TX(290, y0 + 470, "melts fast", 38, "#D8353F", { w: 800 }) + TX(790, y0 + 470, "melts slowly", 38, "#1F7A9A", { w: 800 });
  s += OP(ss(P1.sents[1][0], P1.sents[1][0] + .4, t), `<rect x="${790 - 120}" y="${y0 + 100}" width="240" height="48" rx="24" fill="#FFFFFF" stroke="#C04A7A" stroke-width="4"/>` + TX(790, y0 + 134, "trapped air", 32, "#C04A7A", { w: 800 }));
  return s; }

window.SCENE = (t) => { let s = "";
  const bh = lerp(640, 400, ss(B.many - .25, B.many + .2, t)) - 50 * ss(B.buddies - .3, B.buddies, t);
  s += OP(1 - ss(B.many - .3, B.many, t), ice(230, 1258, 1.3) + towel(230, 1360, 1.6));
  const bP = [[0, "cheer"], [B.many - .1, "pointing"], [B.cross + .1, "surprised"], [B.cross + .9, "thinking"], [LN.b2.t - .05, "oops"], [LN.b2.end + .1, "thinking"], [LN.p1.t + 2.4, "surprised"], [B.exam + .1, "cheer"]];
  s += buddy("basil", X6.b, 1500, bh, t, { poses: bP, out: B.teaser - .2 });
  s += coverWords(t, "FASTER OR", "SLOWER?");
  s += hookQuestion(t, "HEAT", "Wrap ice in a towel. Does it melt **faster or slower?**");
  if (t >= B.many - .2 && t < B.buddies) { const card = manyCard(t, "b1"); s += fadeOut(t, B.buddies - .35, .25, card.svg + crossFix(t, "The towel **slows it down!**", card.bottom)); }
  s += hereWhy(t, B.why, diagram(t));
  s += buddy("momo", X6.m, 1500, 340, t, { poses: [[B.buddies, "thinking"], [LN.m1.end + .05, "sit"], [LN.p1.t + 1, "surprised"], [B.exam + .1, "cheer"]], flip: 1, in: B.buddies - .05, out: B.teaser - .2 });
  s += buddy("pip", X6.p, 1500, 340, t, { poses: [[B.buddies, "sit"], [LN.p1.t - .05, "pointing"], [LN.p1.end + .1, "sit"], [B.exam + .1, "cheer"]], in: B.buddies + .12, out: B.teaser - .2 });
  s += say(t, "m1", 690, 925, X6.m, 1135);
  s += say(t, "b2", 540, 925, X6.b, 1135, { maxW: 820 });
  s += say(t, "p1", 540, 925, X6.p, 1135, { maxW: 900, size: 44 });
  s += exam(t, "The towel traps air, which is a **poor conductor of heat**. The ice **gains heat** from the surroundings **more slowly**, so it melts more slowly.");
  s += teaser(t, "Do plants take in oxygen in the daytime?", [["pip", X6.p, 0], ["basil", X6.b, 0], ["momo", X6.m, 1]]);
  return s; };
