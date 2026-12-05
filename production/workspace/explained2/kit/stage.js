// kit/stage.js: STAGED SHOTS (teacher, 29 Nov 2026, P4 EP3: "the crop in and crop out doesnt seems to function well in some of the
// scenes" and "Do not change the scenes midway when the character is still speaking"). Replaces the crop director (kit/director.js +
// kit/plan_shots.py, which filmed ONE wide master frame through zoom 1.00-1.80 crops: heads, hats and bubbles were cut off, 1.0 -> 1.2
// "wide (closer)" cuts read as jump cuts, and some cuts framed the wrong character).
//
// THE METHOD. Every shot is COMPOSED, like a storyboard panel, not cut out of a master frame:
//   - a shot list per scene: stageShots([...]) with { t0, kind, subj, label, render(t, sh) } in time order; kind is one of
//     WIDE (establishing: everyone, the set readable), MED (medium / one or two characters from about the knees up), TWO (two-shot),
//     CU (close-up: ONE character, the full head + ears / hat inside the frame, headroom about 8-12 % of the height, the bubble inside the
//     frame), INS (insert: an object, a diagram, a card; a speaking buddy may stand at its side as the HOST, Dr Binocs style), REACT
//     (a silent reaction), CARD (a title or game card), MOVE (one of the episode's at most 2 camera moves).
//   - each shot draws its own BACKGROUND LAYER (stageBG: the set behind the shot's subject at the shot's own scale, blurred for a close-up:
//     depth of field) and then its CAST in screen coordinates at the shot's own size (stageCast: the painting itself drawn large for a
//     close-up; nothing is a scaled finished frame). Only the shot's cast is drawn (no slivers of a neighbour at the edge).
//   - a cut only in a GAP between voiced lines (after one line's last word, before the next line's first word); the same speaker going on
//     keeps the same shot unless there is a pause of at least 0.4 s; consecutive shots differ clearly (a new subject, or a shot size at least
//     one step apart in WIDE > MED/TWO > CU, or an insert); every scene opens on its WIDE (or an INS/CARD for a full-frame scene); no shot
//     over 10 s (a long speaker gets acting, a prop or a label pop inside the SAME shot); at most 2 MOVEs in the episode.
//   - checks: kit/shot_check.js (samples the page: faces, hats, bubbles, sound-words, who is in each shot) -> qa/shot_rules.py (the six
//     rules, plus the near-duplicate test on the rendered video).
// window.SHOTLIST() is the shot list the checks and the cut sheet read.

window.STAGE = { shots: [] };
function stageShots(list) { STAGE.shots = list.filter(Boolean).sort((a, b) => a.t0 - b.t0);
  window.SHOTLIST = () => STAGE.shots.map((s, i) => ({ i: i + 1, t0: s.t0, t1: i + 1 < STAGE.shots.length ? STAGE.shots[i + 1].t0 : TL.END, kind: s.kind,
    subj: s.subj || [], label: s.label, scene: s.scene || "", move: s.kind === "MOVE" })); }
function stageAt(t) { const L = STAGE.shots; let i = 0; for (let k = 0; k < L.length; k++) if (t >= L[k].t0) i = k; return { i, s: L[i] }; }
// the shot being filmed: its render(t, sh) plus a marker the checks read (data-shot)
function stageRender(t) { const { i, s } = stageAt(t); if (!s) return ""; window._SHOT = s; return `<g data-shot="${i + 1}" data-kind="${s.kind}">${s.render(t, s)}</g>`; }

/* ---------------- the background layer ---------------- */
// the baked set behind the shot: world point wp at screen point sp, scale z; o.world(c) draws world things (props, the desk) through the
// same camera; o.blur (px) = depth of field for close-ups (2..10); o.dim a soft dark wash. The camera is held inside the baked picture
// (world -192..2112 x -108..1188), so no edge of the set ever shows.
function stageCam(wp, z, sp = [960, 540]) { let c = camOn(wp, z, sp[0], sp[1]); if (z <= 1.0001) return [1, 960, 540];
  // visible world x range: (0 - (1 - z) * cx) / z .. ; keep it inside the bake
  const wx0 = (0 + (z - 1) * c[1]) / z, wx1 = (1920 + (z - 1) * c[1]) / z, wy0 = (0 + (z - 1) * c[2]) / z, wy1 = (1080 + (z - 1) * c[2]) / z;
  let dx = 0, dy = 0; if (wx0 < -192) dx = -192 - wx0; if (wx1 > 2112) dx = 2112 - wx1; if (wy0 < -108) dy = -108 - wy0; if (wy1 > 1188) dy = 1188 - wy1;
  if (dx || dy) { const k = z / (z - 1); c = [z, c[1] + dx * k, c[2] + dy * k]; } return c; }
function stageBG(set, wp, z, sp, o = {}) { const c = stageCam(wp, z, sp); const inner = bg(set) + (o.world ? o.world(c) : "");
  return `<g data-layer="bg"${o.blur ? ` filter="url(#stB${o.blur})"` : ""}>${CAM(inner, c[0], c[1], c[2])}</g>` + (o.dim ? `<rect width="1920" height="1080" fill="#1A1440" opacity="${o.dim}"/>` : ""); }
// world props drawn in front of the cast through the shot's camera (the desk in front of Basil)
const stageFG = (c, inner) => CAM(inner, c[0], c[1], c[2]);
window.XDEFSE4B = ((prev) => () => (prev ? prev() : "") + [2, 3, 4, 6, 8].map((b) => `<filter id="stB${b}" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="${b}"/></filter>`).join(""))(window.XDEFSE4B);

/* ---------------- the cast ---------------- */
// a buddy drawn at the shot's own size, in screen coordinates (x = the feet's centre, y = the feet, h = the body height in px); no name tag
const stageCast = (who, x, y, h, t, o = {}) => buddy(who, x, y, h, t, { notag: true, ...o });

/* ---------------- the Dr Binocs look: ZOOM IN! ---------------- */
// the clean backdrop of a ZOOM IN! (the subject big on a plain field): a warm cream with a soft light in the middle and a faint dot grid
const plainBackdrop = (o = {}) => `<defs><radialGradient id="pbG" cx=".5" cy=".46" r=".75"><stop offset="0" stop-color="${o.c0 || "#FFFBEF"}"/><stop offset="1" stop-color="${o.c1 || "#F3E3C2"}"/></radialGradient>`
  + `<pattern id="pbD" width="48" height="48" patternUnits="userSpaceOnUse"><circle cx="24" cy="24" r="2.4" fill="#C9B48A" opacity=".45"/></pattern></defs>`
  + `<rect width="1920" height="1080" fill="url(#pbG)"/><rect width="1920" height="1080" fill="url(#pbD)"/>`;
// a RED TRACE along a path d (the path's own units; it draws itself from 0 to u of its length): white under-stroke, red line, never scaled
const TRACE_RED = "#E1251B";
// k = the scale the path is drawn at (stroke widths stay w px on screen). (29 Nov: a non-scaling stroke with pathLength drew only the two
// ends of a trace on a scaled leaf in Chromium, so the stroke is scaled by hand instead.) u >= 1 draws the whole line without a dash.
const redTrace = (d, u, w = 12, k = 1) => { if (u <= 0) return ""; const da = u >= 1 ? "" : ` pathLength="1" stroke-dasharray="${n2(u)} 2"`;
  return `<path d="${d}"${da} stroke="#fff" stroke-width="${n2((w + 8) / k)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="${d}"${da} stroke="${TRACE_RED}" stroke-width="${n2(w / k)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
// a part label: a white card with a coloured border, the part's name in that colour (dark enough to read), one plain line under it;
// joined to the part by a plain line ending in a small dot (the house rule: plain lines, no arrowheads, no numbers)
function partTag(t, t0, x, y, title, line, col, px, py, o = {}) { if (t < t0 - .02) return ""; const k = spring(t, t0, .45), size = o.size || 52, ls = o.lsize || 36;
  const w = Math.max(tw(title, size, 700), line ? tw(line, ls, 600) : 0) + 70, h = line ? size + ls + 66 : size + 44;
  const lead = px === undefined ? "" : `<path d="M${n2(px)} ${n2(py)} L${n2(x)} ${n2(y)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round" opacity="${n2(clamp(k))}"/><circle cx="${n2(px)}" cy="${n2(py)}" r="10" fill="${P.ink}" opacity="${n2(clamp(k))}"/>`;
  return lead + TF(x, y, k, `<g filter="url(#dropS)"><rect x="${n2(-w / 2)}" y="${n2(-h / 2)}" width="${n2(w)}" height="${n2(h)}" rx="26" fill="#fff" stroke="${col}" stroke-width="9"/></g>`
    + T(0, line ? -h / 2 + size + 14 : size * .35, title, size, o.tcol || col, { ls: 2 }) + (line ? T(0, h / 2 - 26, line, ls, P.ink, { w: 600 }) : "")); }
// a comic sound-word in the air, marked for the checks (data-sfx): never on a face, wholly inside the frame
const sfxWord = (t, t0, x, y, txt, o = {}) => { const s = comicWord(t, t0, x, y, txt, o); return s ? `<g data-sfx="${esc(txt)}">${s}</g>` : ""; };

/* ---------------- the one move: ZOOM IN! through a point ---------------- */
// MOVE: the source shot rushes towards the point (x, y) while an iris opens there on the destination; u 0..1 (eased by the caller)
function zoomThrough(u, x, y, src, dst) { const e = eio(clamp(u)), s = lerp(1, 7, e * e), r = lerp(40, 1300, Math.pow(e, 1.6)), cx = lerp(x, 960, e), cy = lerp(y, 540, e), q = lerp(.12, 1, e);
  return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(s)}) translate(${n2(-x)} ${n2(-y)})">${src}</g>`
    + `<clipPath id="ztC"><circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}"/></clipPath><g clip-path="url(#ztC)"><g transform="translate(${n2(cx)} ${n2(cy)}) scale(${n2(q)}) translate(-960 -540)">${dst}</g></g>`
    + `<circle cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}" fill="none" stroke="${P.ink}" stroke-width="${n2(lerp(10, 30, e))}"/>`; }
