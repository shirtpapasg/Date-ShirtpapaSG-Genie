// kit/director.js: THE DIRECTOR camera, runtime half. CUT-BASED (teacher, 28 Nov 2026, on P4 EP2/EP3: "I do not like the panning camera
// shots. They are terrible. ... either zoom in immediately to show the characters speaking, or at most, 2 scene doing the panning camera
// shots"; SERIES_FORMAT.md 6y, MOTION_GUIDE.md 3, the vault's House-Rules): every shot is a STILL framing and a new shot is an instant cut.
// Also the 10-second rule (no still frame / same shot > 10 s): met with cuts.
//
// window.DIRSHOTS (director_p<part>.js, written by kit/plan_shots.py) is a sorted list covering the whole episode:
//   [t0, t1, z0, cx0, cy0, z1, cx1, cy1, flags, tf]
//   - the shot is seen through a camera of zoom z centred on (cx, cy) of the (frozen) base frame; z <= 1 = the base frame as it is;
//   - DEFAULT (flags & 1 == 0): STILL. The first framing (z0, cx0, cy0) for the whole shot; the second set is ignored. AND the base staging's
//     own camera (every camOn / camMix result in the episode's art22.js goes through CAMHOOK) is FROZEN at its value at time tf (default t0)
//     for the whole shot, so a scene's own slow push-ins, pull-backs and pans become still framings; they change only on the cuts;
//   - flags & 1: a deliberate MOVE (at most 2 in an episode, listed in shots_cfg.py MOVES with their purpose): eased from the first framing
//     to the second, and the base camera plays live;
//   - the 8-value lists of the old director (P4 EP1 v3 / EP2 v4 / EP3 v2) read as STILL shots.
// ?nodir switches the director off (the base staging as it was built, base camera live). ?dirlive keeps the director framings but the base
// camera live (no freeze; for comparisons).
// What belongs to the screen and not the world (the logo, the score bar, the key-word shelf, speech bubbles, the place chip, small print,
// the "speeded up" tag) is drawn through DHUD(): the inverse of the director camera, so it stays exactly where it was in the base frame.
//
// Use (an episode's page.html loads director_p1.js and this file just before main.js):
//   window.render = (t) => { ...; dirPrepare(t, (tt) => <the scene's svg at time tt>);  (before the per-frame state is reset)
//                           const body = dirFrame(t, () => <the scene's svg>); dyn.innerHTML = body + OVER + autoSay + GRADE; }
//   dirWrapHud(["logo", "scoreboard", "shelf", "say", "lowerPill"])      global FUNCTIONS whose output is screen-fixed (call once, on load)
//   consts (arrow functions) cannot be re-bound: write them as  const finePrint = (...) => DHUD(...)  in the episode's own code.
// census.js reads data-hud="1" (screen-fixed things), data-dir="1" (the director group), window._DIR (the director camera) and
// window._CAMLOG (the base camera values applied in the frame: kit/motion_check.py measures camera motion inside every shot from them).
(function () {
  const n2 = (v) => Math.round(v * 100) / 100, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (u) => (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const Q = typeof location !== "undefined" ? location.search : "", OFF = Q.includes("nodir"), LIVE = Q.includes("dirlive");
  function shotAt(t) { const L = window.DIRSHOTS; if (!L || OFF) return null; let lo = 0, hi = L.length - 1;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (L[m][0] <= t) { if (t < L[m][1]) return L[m]; lo = m + 1; } else hi = m - 1; } return null; }
  const isMove = (S) => !!(S && (S[8] | 0) & 1);
  // the director camera at time t: [z, cx, cy] or null (the base frame)
  function dirAt(t) { const S = shotAt(t); if (!S) return null;
    const u = isMove(S) && S[1] > S[0] ? eio(clamp((t - S[0]) / (S[1] - S[0]))) : 0, z = lerp(S[2], S[5], u); if (z <= 1.001) return null;
    const cx = clamp(lerp(S[3], S[6], u), 960 / z, 1920 - 960 / z), cy = clamp(lerp(S[4], S[7], u), 540 / z, 1080 - 540 / z); return [z, cx, cy]; }

  // ---- the base-camera freeze. CAMHOOK(v) is called with every camOn / camMix result. Keyed by its call site (file:line:col of the caller)
  // and the how-manieth call from that site in this frame. REC: the values at a shot's freeze time; FRZ: the shot being drawn.
  let MODE = 0, FRZ = null, REC = null, CNT = null; const CACHE = new Map();
  window._CAMLOG = [];
  function site() { const st = new Error().stack.split("\n"); for (let i = 2; i < st.length; i++) if (!/director\.js|art22\.js/.test(st[i])) return st[i].trim(); return "?"; }   // the first caller outside the camera helpers
  function CAMHOOK(v) {
    if (typeof _BCAP !== "undefined" && _BCAP) return v;   // inside lib.js capBuddies (a melt's captured frame): always live
    if (MODE === 0 && !FRZ && !window._CAMPROBE) { window._CAMLOG.push(v); return v; }
    const k = site(), n = CNT[k] = (CNT[k] || 0) + 1, key = k + "#" + n;
    if (MODE === 0) { window._CAMLOG.push([key, ...v]); return v; }   // kit/camprobe.js: where the base camera is, frame by frame
    if (MODE === 1) { REC[key] = v.slice(); REC["~last"] = v.slice(); return v; }
    // a call that did not happen at the freeze time: a camera that comes on LATER in the shot (an inset panel's own camera) takes its value on
    // the first frame after the freeze time where it happens (found once per shot, the same in every render worker); a camera that was
    // switched off by the freeze time (a move that ends on the plain base frame, `F ? camMix(...) : [1, 960, 540]`) takes the scene's camera
    // at the freeze time (the last value recorded there; the base frame when there was none)
    const r = REC[key] || resolve(key); const out = r.slice(); window._CAMLOG.push(out); return out; }
  let SCENEFN = null;
  function resolve(key) {
    if (REC["!" + key]) return REC["!" + key];
    const S = FRZ, keep = {}, sv = [MODE, REC, CNT]; for (const g of ["_S", "_BP", "_SAID", "_BUBAT", "_POSE", "_STAYS", "_noHud", "_noAuto", "_T", "_DIR", "_DINV", "_CAMLOG"]) keep[g] = window[g];
    let found = null;
    const tf = S.length > 9 && S[9] !== null && S[9] !== undefined ? S[9] : S[0];
    try { for (let k = Math.ceil(tf * 30 - 1e-6); k < S[1] * 30 && !found; k++) { const R2 = {}; MODE = 1; REC = R2; CNT = {}; try { SCENEFN(k / 30); } catch (e) { } if (R2[key]) found = R2[key]; } }
    finally { [MODE, REC, CNT] = sv; Object.assign(window, keep); }
    REC["!" + key] = found || REC["~last"] || [1, 960, 540]; return REC["!" + key]; }
  // call at the very start of window.render(t), before the frame's own state is reset: records the base camera at the shot's freeze time
  function dirPrepare(t, sceneFn) { const S = shotAt(t); FRZ = null; CNT = {}; window._CAMLOG = [];
    if (!S || LIVE || isMove(S)) return; const tf = S.length > 9 && S[9] !== null && S[9] !== undefined ? S[9] : S[0], ck = S[0] + "|" + tf;
    let R = CACHE.get(ck);
    if (!R) { const keep = {}; for (const g of ["_S", "_BP", "_SAID", "_BUBAT", "_POSE", "_STAYS", "_noHud", "_noAuto", "_T", "_DIR", "_DINV"]) keep[g] = window[g];
      R = {}; MODE = 1; REC = R; CNT = {}; try { sceneFn(tf); } catch (e) { console.error("dirPrepare", e.message); } finally { MODE = 0; Object.assign(window, keep); }
      CACHE.set(ck, R); }
    REC = R; CNT = {}; FRZ = S; MODE = 2; SCENEFN = sceneFn; }
  // screen-fixed content: under a director shot it is drawn through the inverse camera; always marked data-hud (census.js reads it)
  const DHUD = (s) => !s ? s : window._DINV ? `<g data-hud="1" transform="${window._DINV}">${s}</g>` : `<g data-hud="1">${s}</g>`;
  function dirFrame(t, bodyFn) { const D = dirAt(t); window._DIR = D;
    window._DINV = D ? `translate(${n2(D[1])} ${n2(D[2])}) scale(${(1 / D[0]).toFixed(5)}) translate(-960 -540)` : null;
    let body; try { body = bodyFn(); } finally { window._DINV = null; MODE = 0; FRZ = null; }
    return D ? `<g data-dir="1" transform="translate(960 540) scale(${D[0].toFixed(5)}) translate(${n2(-D[1])} ${n2(-D[2])})">${body}</g>` : body; }
  // a director cut (a shot starting or ending) in (a, b]: a speech bubble whose line has ended is not carried across a cut (lib.js say())
  function dirCutBetween(a, b) { const L = window.DIRSHOTS; if (!L || OFF || !(b > a)) return false; for (const S of L) { if ((S[0] > a && S[0] <= b) || (S[1] > a && S[1] <= b)) return true; if (S[0] > b) break; } return false; }
  function dirWrapHud(names) { for (const nm of names) { const f = window[nm]; if (typeof f !== "function" || f._dhud) continue; const g = function (...a) { return DHUD(f.apply(this, a)); }; g._dhud = 1; window[nm] = g; } }
  Object.assign(window, { dirAt, shotAt, DHUD, dirFrame, dirPrepare, dirWrapHud, dirCutBetween, CAMHOOK });
})();
