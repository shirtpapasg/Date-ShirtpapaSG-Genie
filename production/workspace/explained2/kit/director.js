// kit/director.js: THE DIRECTOR camera, runtime half (series rule 6y, the 10-second rule; teacher, 28 Nov 2026: "not to have still frames
// or same scene for more than 10 seconds"). The same method as P4 EP3 v2 (p4ep03/main.js dirAt + lib.js DHUD), made shareable for P4 EP1/EP2.
//
// window.DIRSHOTS (director_p<part>.js, written by kit/plan_shots.py from a census of the BASE staging, kit/census.js) is a sorted list of
// [t0, t1, z0, cx0, cy0, z1, cx1, cy1]: inside a shot the whole scene is seen through a camera of zoom z centred on (cx, cy) of the base
// frame, eased from the first set to the second (a push-in, a pan, a rack between two characters, a pull-back); a new shot is a hard cut.
// A shot with z <= 1 everywhere draws the base frame as it is. ?nodir switches the director off (the census of the base staging).
// What belongs to the screen and not the world (the logo, the score bar, the key-word shelf, speech bubbles, the place chip, small print,
// the "speeded up" tag) is drawn through DHUD(): the inverse of the director camera, so it stays exactly where it was in the base frame.
//
// Use (an episode's page.html loads director_p1.js and this file just before main.js; main.js's render calls dirFrame):
//   window.render = (t) => { ...; const body = dirFrame(t, () => <the scene's svg>); dyn.innerHTML = body + OVER + autoSay + GRADE; }
//   dirWrapHud(["logo", "scoreboard", "shelf", "say", "lowerPill"])      global FUNCTIONS whose output is screen-fixed (call once, on load)
//   consts (arrow functions) cannot be re-bound: write them as  const finePrint = (...) => DHUD(...)  in the episode's own code.
// census.js reads data-hud="1" (screen-fixed things) and data-dir="1" (the director group).
(function () {
  const n2 = (v) => Math.round(v * 100) / 100, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, u) => a + (b - a) * u;
  const eio = (u) => (u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const OFF = typeof location !== "undefined" && location.search.includes("nodir");
  // the director camera at time t: [z, cx, cy] or null (the base frame)
  function dirAt(t) { const L = window.DIRSHOTS; if (!L || OFF) return null;
    let lo = 0, hi = L.length - 1, S = null; while (lo <= hi) { const m = (lo + hi) >> 1; if (L[m][0] <= t) { if (t < L[m][1]) { S = L[m]; break; } lo = m + 1; } else hi = m - 1; }
    if (!S) return null; const u = S[1] > S[0] ? eio(clamp((t - S[0]) / (S[1] - S[0]))) : 0, z = lerp(S[2], S[5], u); if (z <= 1.001) return null;
    const cx = clamp(lerp(S[3], S[6], u), 960 / z, 1920 - 960 / z), cy = clamp(lerp(S[4], S[7], u), 540 / z, 1080 - 540 / z); return [z, cx, cy]; }
  // screen-fixed content: under a director shot it is drawn through the inverse camera; always marked data-hud (census.js reads it)
  const DHUD = (s) => !s ? s : window._DINV ? `<g data-hud="1" transform="${window._DINV}">${s}</g>` : `<g data-hud="1">${s}</g>`;
  function dirFrame(t, bodyFn) { const D = dirAt(t); window._DIR = D;
    window._DINV = D ? `translate(${n2(D[1])} ${n2(D[2])}) scale(${(1 / D[0]).toFixed(5)}) translate(-960 -540)` : null;
    let body; try { body = bodyFn(); } finally { window._DINV = null; }
    return D ? `<g data-dir="1" transform="translate(960 540) scale(${D[0].toFixed(5)}) translate(${n2(-D[1])} ${n2(-D[2])})">${body}</g>` : body; }
  // a director cut (a shot starting or ending) in (a, b]: a speech bubble whose line has ended is not carried across a cut (lib.js say())
  function dirCutBetween(a, b) { const L = window.DIRSHOTS; if (!L || OFF || !(b > a)) return false; for (const S of L) { if ((S[0] > a && S[0] <= b) || (S[1] > a && S[1] <= b)) return true; if (S[0] > b) break; } return false; }
  function dirWrapHud(names) { for (const nm of names) { const f = window[nm]; if (typeof f !== "function" || f._dhud) continue; const g = function (...a) { return DHUD(f.apply(this, a)); }; g._dhud = 1; window[nm] = g; } }
  Object.assign(window, { dirAt, DHUD, dirFrame, dirWrapHud, dirCutBetween });
})();
