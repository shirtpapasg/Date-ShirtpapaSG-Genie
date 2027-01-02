// glitch3.js: LITTLE GLITCH v0.3, A CODE STAND-IN (Adventure S1 EP1, 1 Dec 2026) until the teacher's paintings arrive (vault
// Plans/videos/Adventure/pose_painting_brief_s1.md: "smaller, rounder and newer-looking than P4 GLITCH (same family look: a screen for a face;
// the face stays in code so it can change)"). Every frame he is in carries the corner tag "GLITCH v0.3: stand-in until the paintings arrive".
// THE LOOK: a round, egg-shaped glossy white shell (newer than P4 GLITCH's scuffed box), a mint trim band, a fresh "v0.3" sticker, little
// ear pods, a short antenna with a glowing mint bulb, short arms with round mitten hands, one ball wheel under him. About 0.62 of a buddy's
// height. His SCREEN FACE is code (eyes, mouth, blinks, lip-sync on his lines); readouts go on his HEADER ROW above the eyes or on a sign
// over his head, never over his eyes (data-geyes / data-gscr, qa/shot_rules.py).
// HOW HE IS DRAWN: the body poses (idle, up, out, proud, droop, point, hold) are SVG below, BAKED once to PNG (bake_glitch3.js ->
// art/glitch_v3<pose>.png) so that the checks (kit/shot_check.js) see him like a painted sprite ("glitch_*": his body box, the frozen-pose
// signature); the screen face is drawn live on top in the same units. Canvas 500 x 600 units, the feet (wheel bottom) at (250, 590).
const G3 = { W: 500, H: 600, AX: 250, AY: 590, shell: "#F6FAFC", shell2: "#D9E6EE", trim: "#43C6A8", trim2: "#2E9C86", ink: "#203047", glass: "#14363F", glass2: "#1F5560", led: "#B8FFF0" };
const G3POSES = ["idle", "up", "out", "proud", "droop", "point", "hold", "bare"];   // bare = no arms (they are drawn live: e7props.js g3Arms)
// his hand: a collar, a palm block and two sturdy jointed fingers with rubber pads (the same gripper e7props.js g3Grip draws live)
const G3GRIP = (() => { const ink = "#203047", o5 = `stroke="${ink}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`, gap = 5, fin = (s) => { const d = `M22 ${s * 14} L48 ${s * (20 + gap * .5)} L72 ${s * (gap + 5)}`; return `<path d="${d}" stroke="${ink}" stroke-width="21" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#43C6A8" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="${s * (20 + gap * .5)}" r="4.5" fill="#E9EEF2" stroke="${ink}" stroke-width="2.5"/>`; };
  return `<rect x="-16" y="-17" width="14" height="34" rx="5" fill="#43C6A8" ${o5}/><rect x="-4" y="-21" width="32" height="42" rx="10" fill="#E9EEF2" ${o5}/><circle cx="12" cy="0" r="6" fill="#43C6A8" stroke="${ink}" stroke-width="3"/>` + fin(-1) + fin(1); })();
// the arm (a short tube from the shoulder s through an elbow e to the hand h) and its round mitten hand
function g3Arm(s, e, h) { const d = `M${s[0]} ${s[1]} Q${e[0]} ${e[1]} ${h[0]} ${h[1]}`;
  return `<path d="${d}" stroke="${G3.ink}" stroke-width="34" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${G3.shell2}" stroke-width="22" fill="none" stroke-linecap="round"/>`
    + `<path d="${d}" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".7" transform="translate(-3 -4)"/>`
    + `<g transform="translate(${h[0]} ${h[1]}) rotate(${Math.round(Math.atan2(h[1] - e[1], h[0] - e[0]) * 180 / Math.PI)}) scale(.9)">${G3GRIP}</g>`; }   // round 7 (EP7): a gripper, not a ball (the teacher: nothing was really held)
// the arms of each pose: [shoulder, elbow, hand] for the arm at the picture's left (L) and right (R)
const G3ARMS = {
  idle: [[[112, 360], [70, 400], [74, 448]], [[388, 360], [430, 400], [426, 448]]],
  up: [[[110, 330], [52, 268], [60, 168]], [[390, 330], [448, 268], [440, 168]]],
  out: [[[108, 340], [44, 330], [26, 270]], [[392, 340], [456, 330], [474, 270]]],
  proud: [[[112, 352], [34, 384], [106, 432]], [[388, 352], [466, 384], [394, 432]]],
  droop: [[[118, 372], [96, 430], [100, 486]], [[382, 372], [404, 430], [400, 486]]],
  point: [[[112, 360], [70, 400], [74, 448]], [[390, 334], [440, 318], [462, 298]]],
  hold: [[[112, 356], [110, 430], [178, 450]], [[388, 356], [390, 430], [322, 450]]],
};
// the whole body of a pose (no face): wheel, shell, trim, screen glass (empty), ears, antenna, arms, sticker
function g3Body(pose) { const [aL, aR] = G3ARMS[pose] || G3ARMS.idle, droop = pose === "droop";
  const ant = droop ? `<path d="M250 168 Q256 128 284 120" stroke="${G3.ink}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M250 168 Q256 128 284 120" stroke="${G3.shell2}" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="292" cy="122" r="17" fill="${G3.trim}" stroke="${G3.ink}" stroke-width="6"/>`
    : `<path d="M250 168 V112" stroke="${G3.ink}" stroke-width="16" stroke-linecap="round"/><path d="M250 168 V112" stroke="${G3.shell2}" stroke-width="7" stroke-linecap="round"/><circle cx="250" cy="100" r="19" fill="${G3.trim}" stroke="${G3.ink}" stroke-width="6"/><circle cx="244" cy="94" r="6" fill="#fff" opacity=".8"/>`;
  const behind = pose === "hold" || pose === "bare" ? "" : g3Arm(...aL) + g3Arm(...aR);
  return `<defs><radialGradient id="g3sh" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".6" stop-color="${G3.shell}"/><stop offset="1" stop-color="${G3.shell2}"/></radialGradient>`
    + `<radialGradient id="g3wh" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#7E8C9C"/><stop offset="1" stop-color="#3C4756"/></radialGradient></defs>`
    // the ball wheel and its little fork
    + `<rect x="222" y="470" width="56" height="60" rx="14" fill="${G3.shell2}" stroke="${G3.ink}" stroke-width="7"/>`
    + `<circle cx="250" cy="548" r="40" fill="url(#g3wh)" stroke="${G3.ink}" stroke-width="7"/><path d="M222 540 Q250 520 278 540" stroke="#A9B6C4" stroke-width="6" fill="none" stroke-linecap="round"/>`
    + behind + ant
    // the ear pods
    + `<ellipse cx="96" cy="296" rx="26" ry="40" fill="${G3.trim}" stroke="${G3.ink}" stroke-width="7"/><ellipse cx="404" cy="296" rx="26" ry="40" fill="${G3.trim}" stroke="${G3.ink}" stroke-width="7"/>`
    // the round egg shell
    + `<path d="M250 160 C362 160 412 236 412 316 C412 420 344 486 250 486 C156 486 88 420 88 316 C88 236 138 160 250 160 Z" fill="url(#g3sh)" stroke="${G3.ink}" stroke-width="9"/>`
    + `<path d="M150 214 Q190 182 240 178" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".9"/>`
    // the mint trim band and the fresh v0.3 sticker
    + `<path d="M96 384 Q250 430 404 384 L398 410 Q250 458 102 410 Z" fill="${G3.trim}" stroke="${G3.ink}" stroke-width="6" stroke-linejoin="round"/>`
    // the screen bezel and the dark glass (the face is drawn live on it)
    + `<rect x="130" y="206" width="240" height="176" rx="70" fill="${G3.shell2}" stroke="${G3.ink}" stroke-width="8"/>`
    + `<rect x="144" y="218" width="212" height="152" rx="60" fill="${G3.glass}"/>`
    + (pose === "hold" ? g3Arm(...aL) + g3Arm(...aR) : ""); }
// the bake list (bake_glitch3.js reads it) and the sprite entries (main.js makes <image id="s_glitch_v3<pose>">)
window.G3BAKE = G3POSES.map((p) => ({ name: "glitch_v3" + p, svg: g3Body(p) }));
for (const p of G3POSES) SPR["glitch_v3" + p] = { file: `art/glitch_v3${p}.png`, w: G3.W, h: G3.H, ax: G3.AX, ay: G3.AY, bh: 470 };

/* ---------------- the screen face (code, live) ---------------- */
// faces: happy | talk | oops | proud | curious | sad | surprised | think | sleepy. m = mouth 0..2 (lip-sync), b = blink 0..1
function g3Face(face, m, b, t) { const c = G3.led, ey = 288, ex = [204, 296];
  const eye = (x, f) => {
    if (b > .5 && !["happy", "proud"].includes(f)) return `<path d="M${x - 20} ${ey} Q${x} ${ey + 8} ${x + 20} ${ey}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    if (f === "happy" || f === "proud") return `<path d="M${x - 22} ${ey + 8} Q${x} ${ey - 22} ${x + 22} ${ey + 8}" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    if (f === "sad") return `<ellipse cx="${x}" cy="${ey + 6}" rx="16" ry="20" fill="${c}"/><path d="M${x - 24} ${ey - 26} L${x + 22} ${ey - 14}" stroke="${G3.glass}" stroke-width="14" transform="${x > 250 ? `translate(${2 * x} 0) scale(-1 1)` : ""}"/>`;
    if (f === "oops" || f === "surprised") return `<circle cx="${x}" cy="${ey}" r="${f === "surprised" ? 25 : 22}" fill="${c}"/><circle cx="${x + 6}" cy="${ey - 7}" r="7" fill="#fff"/>`;
    if (f === "think") return `<ellipse cx="${x + 6}" cy="${ey - 6}" rx="15" ry="20" fill="${c}"/><circle cx="${x + 11}" cy="${ey - 14}" r="5" fill="#fff"/>`;
    if (f === "curious") return x < 250 ? `<ellipse cx="${x}" cy="${ey}" rx="15" ry="19" fill="${c}"/>` : `<ellipse cx="${x}" cy="${ey - 2}" rx="20" ry="25" fill="${c}"/><circle cx="${x + 6}" cy="${ey - 10}" r="6" fill="#fff"/>`;
    return `<ellipse cx="${x}" cy="${ey}" rx="17" ry="23" fill="${c}"/><circle cx="${x + 6}" cy="${ey - 9}" r="6" fill="#fff"/>`; };
  const my = 336; let mouth;
  if (m > 0) mouth = `<ellipse cx="250" cy="${my}" rx="${m > 1 ? 22 : 18}" ry="${m > 1 ? 15 : 9}" fill="${c}"/><ellipse cx="250" cy="${my + (m > 1 ? 6 : 3)}" rx="${m > 1 ? 12 : 9}" ry="${m > 1 ? 6 : 3}" fill="${G3.glass2}"/>`;
  else if (face === "sad") mouth = `<path d="M228 ${my + 8} Q250 ${my - 8} 272 ${my + 8}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  else if (face === "oops") mouth = `<path d="M226 ${my} q6 -7 12 0 t12 0 t12 0 t12 0" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else if (face === "surprised") mouth = `<ellipse cx="250" cy="${my + 2}" rx="13" ry="15" fill="${c}"/>`;
  else if (face === "think" || face === "curious") mouth = `<path d="M234 ${my + 2} Q250 ${my + 6} 268 ${my - 4}" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  else if (face === "proud") mouth = `<path d="M222 ${my - 6} Q250 ${my + 26} 278 ${my - 6} Z" fill="${c}"/>`;
  else mouth = `<path d="M226 ${my - 4} Q250 ${my + 18} 274 ${my - 4}" stroke="${c}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  const cheeks = ["happy", "proud", "talk"].includes(face) ? `<ellipse cx="172" cy="324" rx="14" ry="8" fill="#FF9DB0" opacity=".55"/><ellipse cx="328" cy="324" rx="14" ry="8" fill="#FF9DB0" opacity=".55"/>` : "";
  return cheeks + `<g data-geyes="1"><rect x="176" y="258" width="148" height="60" fill="none" stroke="none"/>${eye(ex[0], face)}${eye(ex[1], face)}</g>` + mouth; }
// the header row (above the eyes, inside the glass): a small readout: "?" | "..." | a tick | a battery; never over the eyes
function g3Header(h) { if (!h) return `<g data-gscr="1"></g>`; let s = "";
  if (h === "?") s = `<text x="250" y="252" font-family="Fredoka" font-weight="700" font-size="34" text-anchor="middle" fill="#FFE27A">?</text>`;
  else if (h === "...") s = [0, 1, 2].map((i) => `<circle cx="${232 + i * 18}" cy="242" r="5" fill="#FFE27A"/>`).join("");
  else if (h === "!") s = `<text x="250" y="252" font-family="Fredoka" font-weight="700" font-size="34" text-anchor="middle" fill="#FFE27A">!</text>`;
  else s = `<text x="250" y="250" font-family="Fredoka" font-weight="700" font-size="20" text-anchor="middle" fill="#FFE27A">${esc(h)}</text>`;
  return `<g data-gscr="1">${s}</g>`; }
// lip-sync and blinks for GLITCH (his lines in the timeline)
const g3Mouth = (t) => { const sp = speaking("glitch", t); return sp && sp.who === "glitch" ? mouthOf("glitch", t) : 0; };
const g3Blink = (t) => { const p = (t + .7) % 3.4; return p < .12 ? 1 : 0; };
// BZZT! (the update): the screen flickers, at most 3 flashes a second (2.5 here: on 0.2 s, off 0.2 s), for d seconds from t0
const g3Flick = (t, t0, d = 1.1) => t >= t0 && t < t0 + d && Math.floor((t - t0) / .2) % 2 === 0;

/* ---------------- drawing him ---------------- */
// g3(t, x, y, h, o): GLITCH v0.3 with his feet (wheel bottom) at screen (x, y), h = his height in px (the whole sprite canvas is h / .983 tall)
//   o.pose (idle|up|out|proud|droop|point|hold) or o.poses [[t, pose], ...]; o.face or o.faces [[t, face], ...]; o.head (header readout);
//   o.flip (mirror: face the other way); o.hop [t, ...] small hops; o.bzzt t0 (the flicker); o.still (no bob, only for the bake); o.held
//   (an svg drawn in front, in his units, between his hands); o.zip (0..1 slide off sideways: ZOOM!)
function g3(t, x, y, h, o = {}) { window._G3ON = true;
  const pick = (L, d) => { let v = d; for (const [tp, p] of (L || [])) if (t >= tp) v = p; return v; };
  const pose = o.poses ? pick(o.poses, "idle") : (o.pose || "idle"), face0 = o.faces ? pick(o.faces, "happy") : (o.face || "happy");
  const m = g3Mouth(t), face = m > 0 && !["sad", "oops"].includes(face0) ? "talk" : face0, bl = g3Blink(t);
  const k = h / 470, fl = o.flip ? -1 : 1;
  let lift = 0, rot = 0; if (!o.still) { lift = -7 * (.5 + .5 * Math.sin(t * 2.6)) * k * 2; rot = 1.4 * Math.sin(t * 1.7 + .6); }
  for (const th of o.hop || []) lift -= hop(t, th, .4) * 46 * k * 2;
  { const sp = speaking("glitch", t); if (sp && sp.who === "glitch") rot += .8 * Math.sin(t * 9) * ss(sp.t - .04, sp.t + .3, t) * (1 - ss(sp.end - .25, sp.end + .05, t)); }   // the talking sway eases in and out over the whole line (it used to switch on and off with every open mouth: a sideways snap)
  const flick = o.bzzt !== undefined && g3Flick(t, o.bzzt);
  const scr = flick ? `<path d="M204 218 H296 A60 60 0 0 1 356 278 V310 A60 60 0 0 1 296 370 H204 A60 60 0 0 1 144 310 V278 A60 60 0 0 1 204 218 Z" fill="#E8FFF9"/><path d="M150 250 H350 M150 290 H350 M150 330 H350" stroke="#9FE9D8" stroke-width="10"/>` : g3Face(face, m, bl, t) + g3Header(o.head);
  const bulb = `<circle cx="${pose === "droop" ? 292 : 250}" cy="${pose === "droop" ? 122 : 100}" r="${n2(11 + 3 * Math.sin(t * 5))}" fill="${G3.led}" opacity="${n2(.55 + .35 * Math.sin(t * 5))}"/>`;
  const gloss = `<rect x="160" y="226" width="80" height="22" rx="11" fill="#fff" opacity=".1"/>`;
  // the fresh "v0.3" sticker, drawn live so it never reads mirrored when he faces the other way
  const stk = `<g transform="translate(250 452) rotate(-4)"><rect x="-46" y="-17" width="92" height="34" rx="10" fill="#FFE27A" stroke="${G3.ink}" stroke-width="5"/><text x="0" y="10" font-family="Fredoka" font-weight="700" font-size="26" text-anchor="middle" fill="${G3.ink}">v0.3</text></g>`;
  const zx = o.zip ? 900 * eio(clamp(o.zip)) * (o.zipDir || 1) : 0;
  return `<ellipse cx="${n2(x + zx)}" cy="${n2(y - 2)}" rx="${n2(110 * k * (1 + lift / 300 / k))}" ry="${n2(18 * k)}" fill="${P.ink}" opacity=".25" filter="url(#b4)"/>`
    + `<g data-g3="1" transform="translate(${n2(x + zx)} ${n2(y + lift)}) rotate(${n2(rot)}) scale(${n2(k * fl)} ${n2(k)}) translate(${-G3.AX} ${-G3.AY})"><use href="#s_glitch_v3${pose}"/>${bulb}${glitchFaceBox(144, 218, 212, 152)}<g transform="translate(${o.flip ? 500 : 0} 0) scale(${fl} 1)">${scr}${gloss}${pose === "hold" ? "" : stk}</g>${o.held ? o.held : ""}</g>`; }
// the corner tag on every frame with GLITCH v0.3 (stageRender appends it when g3 drew him: window._G3ON)
const g3Tag = () => DHUD(`<g transform="translate(36 1030)"><rect x="0" y="-24" width="${n2(tw("GLITCH v0.3: stand-in until the paintings arrive", 25, 600) + 40)}" height="44" rx="22" fill="#FFF8EA" stroke="${INK4}" stroke-width="3" opacity=".94"/>${T(20, 7, "GLITCH v0.3: stand-in until the paintings arrive", 25, INK4, { w: 600, a: "start" })}</g>`);
// a header SIGN over his head (his rules: RULE 1 · IT MOVES = LIVING): a bright LED strip on two thin posts from his antenna; shown from t0
function g3Sign(t, t0, x, y, txt, o = {}) { if (t < t0 - .02) return ""; const k = spring(t, t0, .4) * (o.k || 1), w = tw(txt, 44, 700, "Fredoka", 2) + 76, col   /* S1 EP6 QA round 2: + the letter-spacing */ = o.cross ? "#E1251B" : "#FFE27A";
  const cross = o.cross && t >= o.cross ? `<g transform="translate(${n2(-w / 2 + 40)} 0)">${TF(0, 0, spring(t, o.cross, .3), `<path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#fff" stroke-width="20" stroke-linecap="round"/><path d="M-22 -22 L22 22 M22 -22 L-22 22" stroke="#E1251B" stroke-width="12" stroke-linecap="round"/>`)}</g>` : "";
  return `<g data-lab="1">` + TF(x, y, k, `<rect x="${n2(-w / 2)}" y="-42" width="${n2(w)}" height="84" rx="20" fill="${G3.glass}" stroke="${G3.ink}" stroke-width="8"/><rect x="${n2(-w / 2 + 8)}" y="-34" width="${n2(w - 16)}" height="68" rx="14" fill="none" stroke="${G3.trim}" stroke-width="3" opacity=".7"/>`
    + T(o.cross && t >= o.cross ? 22 : 0, 15, txt, 44, o.cross && t >= o.cross ? "#9FB3BF" : "#FFE27A", { ls: 2 }) + cross) + `</g>`; }
