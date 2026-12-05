// basil_det.js (P4 EP3 "Parts of a Leaf", 29 Nov 2026; the teacher on the live 3B: "Why is basil's hat like this? need to do something about it.
// Attached is the correct hat."): Basil is drawn ONLY with the teacher's painted deerstalker poses (spr/basil_det_*: idle, smile, think,
// happy, wave, cheer, shocked; cut out by characters/sprites/poses.py, copied by det_poses.py). No code-drawn hat, no badge, anywhere.
//   - every other Basil painting name the scenes or lib.js may ask for is pointed at a painted pose (sit -> idle, arms_crossed / pointing ->
//     smile, thinking -> think, surprised / oops -> shocked, laughing -> happy, cheer -> cheer, waving -> wave), so no old sprite can show;
//   - TALKING: the talking states (basil_sit_closed / half / wide, + _blink) are the idle painting with a painted-style mouth flap (half, wide)
//     and eyelids (blink) drawn on it, at the painting's own mouth and eyes (measured on the idle cut-out, poses px x .75 = spr px);
//   - itemsOf draws nothing else on Basil (the deerstalker is painted; these paintings have no badge); the score bar's face chip uses idle.
// Loaded after ep3art.js (it wraps itemsOf last) and before main.js (which makes one image per SPR entry).
(function () {
  const D = (p) => SPR["basil_det_" + p];
  const MAP = { arms_crossed: "smile", pointing: "smile", thinking: "think", surprised: "shocked", oops: "shocked", laughing: "happy", cheer: "cheer",
    waving: "wave", worried: "think", hero: "smile", deadpan: "idle", shrug: "shocked", shocked: "shocked", laugh: "happy", watch_closed: "idle", watch_ooh: "shocked" };
  for (const k of Object.keys(SPR)) {
    if (!k.startsWith("basil_") || /^basil_(det|doc|run|back|c_|v2)/.test(k)) continue;
    const pose = k.slice(6), p = pose.startsWith("sit") ? "idle" : MAP[pose] || "idle"; if (D(p)) SPR[k] = { ...D(p) }; }
  for (const k of ["deadpan", "shocked", "laugh", "shrug", "hero"]) SPR["basil_" + k] = { ...D(MAP[k]) };   // the new emotion names too
  window.CAP = () => null;   // no code-drawn hat (ep3art.js detHat) anywhere
  if (typeof S4FACE !== "undefined") S4FACE.basil = [375, 140, 165];   // the score bar's face chip: the idle painting's face (with the hat)
  const K = .75, ink = "#23323F", skin = "#7CA59D";
  // the mouth flap: opens down from the painted smile line (o = 1 half, 2 wide)
  const mouth = (o) => { const h = o === 1 ? 15 : 27, cx = 560, cy = 262;
    return `<g transform="translate(${cx} ${cy}) rotate(-9)"><path d="M-74 -4 Q0 ${8 + h * 2.1} 74 -4 Q0 6 -74 -4Z" fill="#6B2232" stroke="${ink}" stroke-width="6" stroke-linejoin="round"/>`
      + `<path d="M-30 ${n2(h * .9)} Q0 ${n2(h * 1.7)} 30 ${n2(h * .9)} Q0 ${n2(h * .55)} -30 ${n2(h * .9)}Z" fill="#E86F7E"/></g>`; };
  // the eyelids for a blink: skin over each eye, a dark closed-eye arc
  const lids = () => [[420, 182, 52, 50], [642, 160, 30, 50]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${skin}"/><path d="M${x - rx * .9} ${y + 4} Q${x} ${y + ry * .55} ${x + rx * .9} ${y + 4}" stroke="${ink}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join("");
  const prev = itemsOf;
  itemsOf = function (who, name, fl, o) { if (who !== "basil") return prev(who, name, fl, o);
    if (!name.startsWith("basil_sit_")) return "";
    const st = name.slice(10), m = st.startsWith("half") ? 1 : st.startsWith("wide") ? 2 : 0;
    return `<g data-flap="1" transform="scale(${K})">${m ? mouth(m) : ""}${st.endsWith("blink") ? lids() : ""}</g>`; };
})();
