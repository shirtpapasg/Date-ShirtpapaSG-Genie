// reel.js: Instagram Reel 2 "Torch and shadow" (GLITCH, Basil, Momo). The look follows the teacher's reel-2-shadow.mp4: the teal
// gradient, the torch / teddy / screen diagram ("Torch near", "Bigger shadow"). The shared parts are ../common/core.js.
window.REEL = { bg: ["#0B7682", "#075969", "#063B50"] };
const R2 = { gx: 680, bx: 280, mx: 790 };

// a teddy bear (the toy), centre (x, y), s = 1: about 120 px tall
const bear = (x, y, s, fill = "#C98A4B", line = C.ink) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})" stroke="${line}" stroke-width="${n2(4 / s > 6 ? 6 : 4)}" fill="${fill}">`
  + `<circle cx="-26" cy="-50" r="13"/><circle cx="26" cy="-50" r="13"/><circle cx="0" cy="-30" r="30"/><ellipse cx="0" cy="26" rx="34" ry="36"/>`
  + `<circle cx="-34" cy="54" r="13"/><circle cx="34" cy="54" r="13"/><circle cx="-38" cy="12" r="11"/><circle cx="38" cy="12" r="11"/></g>`;
const bearShadow = (x, y, sy, sx) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(sx)} ${n2(sy)})" fill="#161034" opacity=".92"><circle cx="-26" cy="-50" r="13"/><circle cx="26" cy="-50" r="13"/><circle cx="0" cy="-30" r="30"/><ellipse cx="0" cy="26" rx="34" ry="36"/><circle cx="-34" cy="54" r="13"/><circle cx="34" cy="54" r="13"/><circle cx="-38" cy="12" r="11"/><circle cx="38" cy="12" r="11"/></g>`;
// the torch, lens at (x, y), pointing right
const torch = (x, y, s = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)})"><rect x="-150" y="-22" width="104" height="44" rx="12" fill="#5C6B7A" stroke="${C.ink}" stroke-width="5"/><path d="M-50 -22 L0 -40 L0 40 L-50 22 Z" fill="#8796A5" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/><rect x="-4" y="-40" width="10" height="80" rx="4" fill="#FFE27A" stroke="${C.ink}" stroke-width="4"/><rect x="-118" y="-30" width="26" height="10" rx="4" fill="${C.red}" stroke="${C.ink}" stroke-width="3"/></g>`;
function diagram(t) { const y0 = DY, cy = y0 + 230, u = eio(clamp((t - B.move0) / (B.move1 - B.move0))), lx = lerp(250, 470, u), tx = 640, sx = 900, th = 64;
  let s = "";
  // the light: a cone from the lens to the screen, then the two straight rays past the top and the bottom of the toy
  const k = (sx - lx) / (tx - lx), top = cy - th * k, bot = cy + th * k;
  s += `<path d="M${n2(lx)} ${cy - 30} L${sx} ${y0 + 60} L${sx} ${y0 + 400} L${n2(lx)} ${cy + 30} Z" fill="#FFE27A" opacity=".38"/>`;
  s += `<path d="M${sx} ${y0 + 50} L${sx + 62} ${y0 + 22} L${sx + 62} ${y0 + 438} L${sx} ${y0 + 410} Z" fill="#EDE6D6" stroke="${C.ink}" stroke-width="5" stroke-linejoin="round"/>`;
  s += bearShadow(sx + 30, cy, k * 1.0, .42 * Math.sqrt(k));
  s += `<path d="M${n2(lx)} ${cy} L${sx} ${n2(top)} M${n2(lx)} ${cy} L${sx} ${n2(bot)}" stroke="#F08A24" stroke-width="5" stroke-dasharray="14 10" fill="none"/>`;
  s += bear(tx, cy, 1.07);
  s += torch(lx, cy, 1);
  // Momo's paw pushes the torch while it moves
  if (t > B.move0 - .2 && t < B.move1 + .5) s += OP(ss(B.move0 - .2, B.move0, t) * (1 - ss(B.move1 + .2, B.move1 + .5, t)), `<g transform="translate(${n2(lx - 175)} ${cy})"><ellipse cx="0" cy="0" rx="34" ry="28" fill="#F08A4B" stroke="${C.ink}" stroke-width="5"/><circle cx="20" cy="-14" r="8" fill="#FFC9A8"/><circle cx="24" cy="4" r="8" fill="#FFC9A8"/><circle cx="16" cy="20" r="8" fill="#FFC9A8"/></g>`);
  const near = u > .5;
  s += TX(lerp(250, 470, u) - 60, y0 + 455, near ? "Torch near" : "Torch far", 40, C.ink, { w: 800 });
  s += TX(770, y0 + 455, near ? "Bigger shadow" : "Small shadow", 40, near ? "#D8353F" : C.ink, { w: 800 });
  return s; }

window.SCENE = (t) => { let s = "";
  // GLITCH: big on the cover, shrinking in place (feet fixed) as the "Many people say" card comes in; facing Basil (screen-left)
  const gh = lerp(760, 440, ss(B.many - .25, B.many + .2, t));
  if (t < B.buddies) s += glitchBot(t, R2.gx, 1500, gh, { left: 1, out: B.buddies - .3, face: t > B.cross ? "error" : "smug" });
  s += coverWords(t, "SMALLER", "SHADOW?");
  s += hookQuestion(t, "LIGHT", "Move a torch **closer.** Does the shadow get **bigger or smaller?**");
  let card = { bottom: 620 };
  if (t >= B.many - .2 && t < B.buddies) { card = manyCard(t, "g1"); s += fadeOut(t, B.buddies - .35, .25, card.svg + crossFix(t, "Try it tonight. It **grows!**", card.bottom)); }
  // Basil agrees with GLITCH, then is not so sure
  const bP = [[B.cross + .1, "surprised"], [B.cross + .9, "thinking"], [LN.m1.end + .05, "surprised"], [LN.b2.end + .1, "pointing"], [B.exam + .1, "cheer"]];
  s += buddy("basil", R2.bx, 1500, 400 - 40 * ss(B.buddies - .3, B.buddies, t), t, { poses: bP, in: LN.b1.t - .35, out: B.teaser - .2 });
  s += say(t, "b1", 360, 925, R2.bx + 20, 1125);
  // the buddies work it out: Momo moves the torch closer and the shadow grows
  s += hereWhy(t, B.why, diagram(t));
  s += buddy("momo", R2.mx, 1500, 360, t, { poses: [[B.buddies, "pointing"], [LN.m1.end + .05, "sit"], [LN.b2.end + .1, "thinking"], [B.exam + .1, "cheer"]], flip: 1, in: B.buddies + .05, out: B.teaser - .2 });
  s += say(t, "m1", 700, 925, R2.mx, 1125);
  s += say(t, "b2", 420, 925, R2.bx + 10, 1125, { maxW: 820 });
  s += exam(t, "Light travels in **straight lines**. When the torch moves **closer**, the object **blocks more light**, so the shadow becomes **bigger**.");
  s += teaser(t, "A metal spoon feels colder than a wooden one. Is it really colder?", [["basil", R2.bx, 0], ["momo", R2.mx, 1]]);
  return s; };
