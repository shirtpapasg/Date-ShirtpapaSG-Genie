// adv1v3.js: TheOneApp, ADVENTURE S1 EP1, the script v3 additions (teacher, 2 Dec 2026: "When Glitch mentioned a misconception, make
// sure a pet buddy immediately question him back with a counter example... Then another pet buddy can come up with another hypothesis.
// make this interaction obvious so students who pause and stop watching the front part of the show does not walk away with a
// misconception"). Loaded after adv1v2.js.
//  * THE ORANGE "?": each of GLITCH's wrong rules gets a big orange ? the moment a buddy's counter-example lands (RULES[].q), and keeps it
//    until the rule is beaten (RULES[].beat); then the rule shows ✗ at its start and the right idea in green under it.
//      - on his own header signs (g3Sign, wrapped below: found by the rule's text),
//      - as a floating orange ? badge above his head in every shot he is in while any rule is open (g3, wrapped below),
//      - as a rule tag at the top of the counter-example and new-idea shots (ruleTag), where GLITCH is not in the frame.
//  * BUT WAIT! (the counter-example) and NEW IDEA! (the buddy's hypothesis) tags, so the turn is obvious on screen.
//  * The new props: Grandpa Chinchilla asleep in his armchair (code drawing, no painting needed), a steaming cup with a paw that jumps back,
//    a pebble pot beside a bean seedling, a toy car.
// an invisible mark a speech bubble keeps clear of (kit/bubble_layout.js reads data-obst)
const OB = (x, y, w, h) => `<rect data-obst="v3" x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" fill="none" stroke="none"/>`;
const RQ = (id) => LA(id) + 1.0;   // the ? pops one second into the counter-example line (as the example lands)
const RULES = () => window._RULES || (window._RULES = [
  { id: "r2", txt: "RULE 2 · IT IS STILL = NON-LIVING", q: RQ("c09a"), beat: MK("coin1"), right: "SORT BY SAME AND DIFFERENT" },
  { id: "r1", txt: "RULE 1 · IT MOVES = LIVING", q: RQ("a103b"), beat: MK("coin1"), right: "SORT BY SAME AND DIFFERENT" },
  { id: "r3", txt: "RULE 3 · LIVING THINGS EAT: PLANTS NEED BISCUITS", q: RQ("b03"), beat: LA("a215") + .6, right: "PLANTS DO NOT EAT" },
  { id: "r4", txt: "RULE 4 · IT FOLDS = BROKEN", q: RQ("d01b"), beat: LA("a308") + .4, right: "IT RESPONDS TO CHANGES" },
  { id: "r5", txt: "RULE 5 · A SEED IS A SMALL STONE", q: RQ("d03"), beat: LA("a327") + .3, right: "A SEED IS A LIVING THING" },
  { id: "dog", txt: "IT SITS WHEN I CLAP = LIVING", q: RQ("a317b"), beat: MK("coin4"), right: "THE ROBOT DOG IS NON-LIVING" },
]);
const ruleById = (id) => RULES().find((r) => r.id === id);
const rulesOpen = (t) => RULES().filter((r) => t >= r.q && t < r.beat);
// the big orange ? (a badge): springs in at t0 with a little wobble that keeps going (never frozen)
const qBadge = (t, t0, x, y, k = 1) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(x, y, k * spring(t, t0, .35) * (1 + .05 * Math.sin((t - t0) * 5)), OB(-50, -50, 100, 100) + `<circle r="46" fill="#FF8A1F" stroke="${INK4}" stroke-width="8"/><text x="0" y="22" font-family="Fredoka" font-weight="700" font-size="66" text-anchor="middle" fill="#fff" stroke="${INK4}" stroke-width="3" paint-order="stroke">?</text>`, 8 * Math.sin((t - t0) * 2.2))}</g>`;
// GLITCH's header sign, with the rule's state: the ? from q (on the sign's right end); from beat: ✗ at the start (g3Sign's cross) and the
// right idea in a green pill under it
{ const _s = g3Sign; g3Sign = function (t, t0, x, y, txt, o = {}) { const r = RULES().find((R) => R.txt === txt); if (!r) return _s(t, t0, x, y, txt, o);
    const beaten = t >= r.beat, w = tw(txt, 44, 700) + 70, k = o.k || 1;
    return (t >= t0 ? TF(x, y, k, OB(-w / 2 - 10, -50, w + 20, 100)) : "") + _s(t, t0, x, y, txt, o) + (beaten && t >= t0 ? TF(x - (w / 2 + 44) * k, y, k * spring(t, r.beat, .3), `<circle r="38" fill="#fff" stroke="${INK4}" stroke-width="7"/><path d="M-16 -16 L16 16 M16 -16 L-16 16" stroke="#E1251B" stroke-width="11" stroke-linecap="round"/>` + OB(-42, -42, 84, 84)) : "") + (t >= t0 && !beaten && t >= r.q ? qBadge(t, Math.max(r.q, t0), x + (w / 2 + 52) * k, y, 1.35 * k) : "")
      + (beaten && t >= t0 && !o.noRight ? chipIn(t, r.beat + .15, x, y + 84 * k, "✓ " + r.right, 44 * k, P.leafDeep, "#fff") : ""); }; }
// the rule tag at the top of a shot where GLITCH is not in the frame (the counter-example / new-idea shots): his header sign itself
const ruleTag = (t, id, t0, x = 960, y = 92, o = {}) => { const r = ruleById(id), k = o.k || .82, hw = (tw(r.txt, 44, 700) + 70) * k / 2; return g3Sign(t, t0, clamp(x, 420 + hw + 90 * k, 1920 - hw - 110 * k), y, r.txt, { k, noRight: o.noRight }); };
// a floating orange ? above GLITCH's head while any rule is open (his screen face is never covered: it sits above the antenna, to the side)
{ const _g = g3; g3 = function (t, x, y, h, o = {}) { const s = _g(t, x, y, h, o); if (o.noq) return s; const op = rulesOpen(t); if (!op.length) return s;
    const q0 = Math.max(...op.map((r) => r.q)), fl = o.flip ? -1 : 1, zx = o.zip ? 900 * eio(clamp(o.zip)) * (o.zipDir || 1) : 0;
    return s + qBadge(t, q0, x + zx + fl * .42 * h, y - 1.02 * h, Math.max(.45, Math.min(1.1, h / 520))); }; }
// BUT WAIT! (the counter-example) and NEW IDEA! (the hypothesis, with a light bulb): pills that spring in at t0
const butWait = (t, t0, x, y, k = 1) => t < t0 - .02 ? "" : TF(x, y, k, OB(-160, -45, 320, 90)) + chipIn(t, t0, x, y, "BUT WAIT!", 50 * k, "#FF8A1F", "#fff");
const ideaTag = (t, t0, x, y, txt, k = 1) => t < t0 - .02 ? "" : `<g data-lab="1">${TF(x, y, k * spring(t, t0, .4), `<g transform="translate(${n2(-tw("NEW IDEA: " + txt, 44, 700) / 2 - 112)} 0)">`
  + `<circle cx="0" cy="-8" r="34" fill="#FFE27A" stroke="${INK4}" stroke-width="6"/><rect x="-14" y="22" width="28" height="18" rx="5" fill="#C9D6E3" stroke="${INK4}" stroke-width="5"/>`
  + [0, 1, 2, 3, 4].map((i) => `<path d="M0 -58 V-74" stroke="#FFC83A" stroke-width="7" stroke-linecap="round" transform="rotate(${-60 + i * 30} 0 -8)" opacity="${n2(.6 + .4 * Math.sin(t * 6 + i))}"/>`).join("") + `</g>`
  + OB(-tw("NEW IDEA: " + txt, 44, 700) / 2 - 110, -90, tw("NEW IDEA: " + txt, 44, 700) + 160, 150) + tpill(28, 0, "NEW IDEA: " + txt, 44, "#FFF8EA", INK4, { w: 700 }))}</g>`;

/* ---------------- the props ---------------- */
// Grandpa Chinchilla asleep in his armchair (a code drawing: an older grey chinchilla, round ears, white eyebrows and whiskers, little
// glasses pushed up, a cardigan; breathing slowly, ZZZ rising)
function grandpaChair(t) { const br = 1 + .025 * Math.sin(t * 1.6);
  let s = shadowE(230, 16) + `<rect x="-210" y="-330" width="420" height="300" rx="70" fill="#B5523A" ${OL(8)}/><rect x="-240" y="-170" width="90" height="170" rx="36" fill="#C9643F" ${OL(8)}/><rect x="150" y="-170" width="90" height="170" rx="36" fill="#C9643F" ${OL(8)}/>`
    + `<rect x="-160" y="-110" width="320" height="100" rx="30" fill="#D97A48" ${OL(7)}/><rect x="-200" y="-14" width="20" height="30" fill="#6B3A22"/><rect x="180" y="-14" width="20" height="30" fill="#6B3A22"/>`;
  s += `<g transform="translate(0 -110) scale(1 ${n2(br)}) translate(0 110)">`
    + `<ellipse cx="0" cy="-150" rx="118" ry="96" fill="#9DA3AE" ${OL(7)}/><path d="M-118 -160 Q0 -110 118 -160 L118 -110 Q0 -60 -118 -110 Z" fill="#7F9DBF"/><path d="M-30 -230 L-10 -110 M30 -230 L10 -110" stroke="#5E7A99" stroke-width="6"/>`
    + `<ellipse cx="0" cy="-150" rx="58" ry="40" fill="#E9EBEF"/>`
    + `<circle cx="-92" cy="-330" r="62" fill="#A9AFB9" ${OL(7)}/><circle cx="-92" cy="-330" r="36" fill="#E8B9C2"/><circle cx="92" cy="-330" r="62" fill="#A9AFB9" ${OL(7)}/><circle cx="92" cy="-330" r="36" fill="#E8B9C2"/>`
    + `<ellipse cx="0" cy="-262" rx="104" ry="88" fill="#B2B8C2" ${OL(7)}/>`
    + `<path d="M-52 -262 q14 12 28 0 M24 -262 q14 12 28 0" stroke="${INK4}" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + `<path d="M-60 -290 q18 -14 34 -4 M26 -294 q16 -10 34 4" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>`
    + `<g transform="translate(0 -318)"><circle cx="-26" cy="0" r="18" fill="none" stroke="#6B4A2A" stroke-width="5"/><circle cx="26" cy="0" r="18" fill="none" stroke="#6B4A2A" stroke-width="5"/><path d="M-8 0 h16" stroke="#6B4A2A" stroke-width="5"/></g>`
    + `<ellipse cx="0" cy="-236" rx="12" ry="9" fill="#D98A9A"/><path d="M-8 -222 q8 8 16 0" stroke="${INK4}" stroke-width="4" fill="none"/>`
    + `<path d="M-20 -232 L-92 -244 M-20 -228 L-92 -224 M20 -232 L92 -244 M20 -228 L92 -224" stroke="#fff" stroke-width="3"/>`
    + `<ellipse cx="-70" cy="-80" rx="34" ry="22" fill="#A9AFB9" ${OL(5)}/><ellipse cx="70" cy="-80" rx="34" ry="22" fill="#A9AFB9" ${OL(5)}/></g>`;
  for (let i = 0; i < 3; i++) { const u = ((t * .45) + i / 3) % 1; s += `<text x="${n2(110 + 70 * u)}" y="${n2(-360 - 190 * u)}" font-family="Fredoka" font-weight="700" font-size="${n2(44 + 34 * u)}" fill="#fff" stroke="${INK4}" stroke-width="7" paint-order="stroke" opacity="${n2(Math.sin(Math.PI * u))}">Z</text>`; }
  return s; }
// a picture-in-picture inset (a rounded white frame with a soft backdrop): inner svg drawn in a 600 x 400 box centred on (0, 0)
const inset = (t, t0, x, y, k, inner, bgc = "#FFF1D6") => t < t0 - .02 ? "" : `<g data-lab="1">${TF(x, y, k * spring(t, t0, .4), OB(-320, -220, 640, 440) + `<g filter="url(#drop)"><rect x="-318" y="-218" width="636" height="436" rx="30" fill="#fff" ${OL(8)}/></g><clipPath id="insC${Math.round(x)}"><rect x="-300" y="-200" width="600" height="400" rx="20"/></clipPath><g clip-path="url(#insC${Math.round(x)})"><rect x="-300" y="-200" width="600" height="400" fill="${bgc}"/>${inner}</g>`)}</g>`;
// a steaming cup and a grey paw that jumps back from it at tj (YIPE!)
function hotCup(t, tj) { const u = clamp((t - tj) / .18), back = t < tj ? 0 : eo(u) * (1 - .15 * clamp((t - tj - .6) / .8)), wob = t > tj ? 6 * Math.sin((t - tj) * 30) * Math.exp(-(t - tj) * 4) : 0;
  let s = `<rect x="-300" y="120" width="600" height="80" fill="#C99A6A"/><path d="M-120 120 L-104 -10 L104 -10 L120 120 Z" fill="#fff" ${OL(7)}/><path d="M104 20 q60 0 60 40 q0 40 -64 40" fill="none" stroke="${INK4}" stroke-width="12"/><path d="M104 20 q60 0 60 40 q0 40 -64 40" fill="none" stroke="#fff" stroke-width="5"/><ellipse cx="0" cy="-10" rx="104" ry="20" fill="#8A5A3A" ${OL(5)}/>`;
  for (let i = 0; i < 3; i++) s += `<path d="M${-50 + i * 50} -40 q-20 -30 0 -60 q20 -30 0 -60" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity="${n2(.55 + .35 * Math.sin(t * 3 + i))}" transform="translate(${n2(6 * Math.sin(t * 2 + i))} 0)"/>`;
  const px = lerp(-150, -280, back), py = lerp(-40, -150, back);
  s += `<g transform="translate(${n2(px)} ${n2(py)}) rotate(${n2(-20 - 20 * back + wob)})"><rect x="-260" y="-36" width="230" height="72" rx="34" fill="#B9BFC9" ${OL(6)}/><ellipse cx="0" cy="0" rx="62" ry="50" fill="#C9CED6" ${OL(6)}/>${[-26, 0, 26].map((d) => `<circle cx="40" cy="${d}" r="16" fill="#E8B9C2" ${OL(4)}/>`).join("")}</g>`;
  return s; }
// a pebble in a pot (nothing comes up) beside a bean seedling in a pot (a little plant came up)
function pebbleVsSeed(t) { const pot = (x) => `<path d="M${x - 90} 60 L${x + 90} 60 L${x + 70} 180 L${x - 70} 180 Z" fill="#C9683A" ${OL(6)}/><rect x="${x - 100}" y="44" width="200" height="26" rx="8" fill="#D97A48" ${OL(5)}/><ellipse cx="${x}" cy="56" rx="88" ry="12" fill="#6B4A2A"/>`;
  const sw = 3 * Math.sin(t * 1.5);
  return pot(-150) + `<ellipse cx="-150" cy="46" rx="34" ry="22" fill="#9AA0A8" ${OL(5)}/><path d="M-164 40 q10 -8 22 -2" stroke="#fff" stroke-width="4" fill="none"/>`
    + pot(150) + `<g transform="translate(150 50) rotate(${n2(sw)})"><path d="M0 0 C -4 -50 6 -90 0 -130" stroke="${LEAFD}" stroke-width="8" fill="none"/><path d="M0 -130 C -26 -156 -60 -146 -56 -128 C -34 -120 -12 -124 0 -130 Z M0 -130 C 26 -156 60 -146 56 -128 C 34 -120 12 -124 0 -130 Z" fill="${LEAFL}" stroke="${LEAFD}" stroke-width="4"/></g>`
    + T(-150, -60, "A PEBBLE", 34, INK4, { ls: 2 }) + T(150, -150, "A SEED", 34, INK4, { ls: 2 }); }
// a toy car (red, four wheels turning with its travel d px)
const toyCar = (d = 0) => { const r = d / 34; return shadowE(110, 12) + `<path d="M-120 -40 L-100 -90 L-30 -120 L50 -120 L100 -80 L130 -70 L130 -30 L-120 -30 Z" fill="#E5484D" ${OL(7)}/><path d="M-80 -86 L-30 -108 L10 -108 L10 -84 Z M24 -108 L48 -108 L84 -82 L24 -82 Z" fill="#BFE6FF" stroke="${INK4}" stroke-width="5"/>`
  + [-70, 80].map((x) => `<g transform="translate(${x} -26) rotate(${n2(r * 57.3)})"><circle r="30" fill="#2B2147" ${OL(5)}/><circle r="12" fill="#C9D6E3"/><path d="M0 -24 V24 M-24 0 H24" stroke="#5A5170" stroke-width="5"/></g>`).join(""); };
