// subscribe_end.js: THE LIKE AND SUBSCRIBE END BEAT for TheOneApp, Explained (30 Nov 2026; the teacher: "yes, add the subscribe line", then
// "do some amazing animation for the like and subscribe line too"). Shared by every episode from P4 EP17 on: load it in page.html after
// ../kit/stage.js and before the scene files; how an episode uses it: ../SUBSCRIBE.md.
//
// One staged shot (a WIDE, about 4.5 s of animation inside one shot, under Heart's line "Grown-ups, if this helped, like and subscribe for
// the next adventure!"), three beats, one per buddy, each in their plain PAINTED poses only (sprites hop, squash and stretch; nothing redrawn):
//   1 LIKE       a giant thumbs-up button bounces in above Pip; Pip hops up and boops it (pointing pose): it squashes, turns blue, a
//                sparkle ring bursts (one soft glow)
//   2 THE BELL   a big gold bell drops in above Momo; Momo hops and taps it (pointing pose): it swings and rings, music notes float up
//   3 SUBSCRIBE  a big red SUBSCRIBE button pops in above Basil; Basil hops and pushes it (pointing pose): it squashes, turns to a grey
//                SUBSCRIBED ✓, confetti stars burst; then all three cheer (cheer bursts that end in a wave, never a held raised arm)
// Everything keeps moving (the burst behind, breathing buttons, the bell's swing dying away, the notes); one glow per beat (well under 3 a
// second, never red); every icon sits above the heads (faces never covered: run qa/face_cover_scan.js as usual).
//   SUBX.render(t, o)   the picture (o.like, o.bell, o.sub: the three beat times, e.g. MK("klike"), ..., MK("ksub"); o.bg(t): an episode
//                       background, default a turning teal burst; o.xs: the three columns, default [480, 960, 1440])
//   SUBX.shot(t0, o)    a ready staged shot { t0, kind: "WIDE", subj, scene: o.scene, label, render } for stageShots (+ the logo)
//   SUBX.cues(o)        the sound events [{ t, k, v }] for sound_cues.js (E(c.t, c.k, c.v)): the series' own synth one-shots
//                       (softpop, cheerhit, bellting, tagpop, click, confetti), which every Explained song.js has
(function () {
  const SUBX = window.SUBX = {};
  const OFF = { boop: .55, done: .7 };   // after each beat time: the buddy boops it, it changes
  const times = (o) => { const like = o.like, sub = o.sub, bell = o.bell !== undefined ? o.bell : (like + sub) / 2; return { like, bell, sub }; };
  const burstBG = (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/><g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`;
  // the pop-in scale: a spring from t0, a squash when it is booped (tb), then a slow breathing pulse
  const popK = (t, t0, tb) => { if (t < t0 - .02) return [0, 0]; let k = spring(t, t0, .45) * (1 + .02 * Math.sin((t - t0) * 4.1)), sx = k, sy = k;
    if (t >= tb) { const u = t - tb, w = Math.exp(-u * 7) * Math.cos(u * 26); sx *= 1 + .16 * w; sy *= 1 - .2 * w; } return [sx, sy]; };
  const glowRing = (x, y, t, t0, col) => { const u = t - t0; if (u < 0 || u > .6) return ""; const e = eo(u / .6);
    let s = `<circle cx="${x}" cy="${y}" r="${n2(90 + 170 * e)}" fill="none" stroke="${col}" stroke-width="${n2(14 * (1 - e))}" opacity="${n2(1 - e)}"/>`;
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + .3, r = 110 + 160 * e; s += `<path d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4Z" fill="#FFF6B0" transform="translate(${n2(x + Math.cos(a) * r)} ${n2(y + Math.sin(a) * r)}) scale(${n2(1.3 - e)}) rotate(${n2(u * 300)})"/>`; }
    return s + `<circle cx="${x}" cy="${y}" r="${n2(120 * (1 - e))}" fill="#FFF8D8" opacity="${n2(.35 * (1 - e))}"/>`; };
  // 1 the LIKE button: a white disc, a thumbs-up; turns blue when booped
  function likeBtn(t, t0, tb, x, y) { const [sx, sy] = popK(t, t0, tb); if (!sx) return ""; const on = t >= tb + .05;
    const thumb = `<path d="M-46 -6 H-22 V58 H-46Z" fill="${on ? "#fff" : P.ink}"/><path d="M-14 -6 L10 -52 Q16 -64 28 -58 Q38 -52 34 -36 L26 -8 H56 Q72 -8 70 8 L60 48 Q56 60 42 60 H-14Z" fill="${on ? "#fff" : P.ink}"/>`;
    return glowRing(x, y, t, tb + .05, "#7FC4FF") + `<g transform="translate(${x} ${y}) scale(${n2(sx)} ${n2(sy)})"><g filter="url(#drop)"><circle r="112" fill="${on ? "#2F7BF5" : "#fff"}" stroke="${on ? "#fff" : P.ink}" stroke-width="10"/></g>${thumb}</g>`
      + (t >= t0 + .15 ? TF(x, y + 160, Math.min(1, spring(t, t0 + .15, .4)), T(0, 0, on ? "LIKED!" : "LIKE", 54, on ? "#9FD3FF" : "#fff", { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })) : ""); }
  // 2 the bell: gold, swings from its top when tapped (a damped swing), notes float up
  function bellBig(t, t0, tb, x, y) { const [sx, sy] = popK(t, t0, 1e9); if (!sx) return ""; const u = t - tb, sw = u > 0 ? 24 * Math.exp(-u * 1.6) * Math.sin(u * 13) : 3 * Math.sin(t * 2.2), drop = t < t0 + .4 ? -160 * (1 - eo((t - t0) / .4)) : 0;
    let notes = ""; if (u > 0) for (let i = 0; i < 5; i++) { const v = u - i * .28; if (v < 0 || v > 1.6) continue; const nx = x + (i % 2 ? 1 : -1) * (130 + 40 * v) + 18 * Math.sin(v * 6), ny = y - 40 - 170 * v;
      notes += `<g transform="translate(${n2(nx)} ${n2(ny)}) rotate(${n2(12 * Math.sin(v * 5))})" opacity="${n2(1 - ss(1.1, 1.6, v))}"><ellipse cx="0" cy="22" rx="17" ry="12" fill="#fff" stroke="${P.ink}" stroke-width="5" transform="rotate(-20 0 22)"/><path d="M14 18 V-28 Q28 -20 34 -6" stroke="${P.ink}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`; }
    const body = `<g filter="url(#drop)"><path d="M0 -110 Q-14 -110 -14 -96 L-12 -88 Q-78 -70 -84 4 L-92 60 Q-112 72 -112 88 H112 Q112 72 92 60 L84 4 Q78 -70 12 -88 L14 -96 Q14 -110 0 -110Z" fill="#FFC83A" stroke="${P.ink}" stroke-width="9" stroke-linejoin="round"/></g>`
      + `<path d="M-56 -20 Q-50 -56 -18 -66" stroke="#FFF1B8" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="${n2(8 * Math.sin(u > 0 ? u * 13 + 1 : 0))}" cy="104" r="20" fill="#E09A00" stroke="${P.ink}" stroke-width="7"/>`;
    return notes + glowRing(x, y, t, tb + .05, "#FFE27A") + `<g transform="translate(${x} ${n2(y + drop)}) scale(${n2(sx)} ${n2(sy)}) rotate(${n2(sw)} 0 -100)">${body}</g>`; }
  // 3 the SUBSCRIBE button: red, a white bell; pushed it squashes and turns grey SUBSCRIBED ✓; confetti stars
  function subBtn(t, t0, tb, x, y) { const [sx, sy] = popK(t, t0, tb); if (!sx) return ""; const on = t >= tb + .05, w = 470;
    const bell = `<g transform="translate(${-w / 2 + 62} 0)"><path d="M-22 12 Q-22 -26 0 -28 Q22 -26 22 12 L28 20 H-28Z" fill="#fff"/><circle cx="0" cy="27" r="7" fill="#fff"/></g>`;
    let conf = ""; const u = t - tb - .05; if (u > 0 && u < 1.6) for (let i = 0; i < 26; i++) { const a = hash(i, 3) * Math.PI * 2, v = 380 + 520 * hash(i, 9), px = x + Math.cos(a) * v * u, py = y + Math.sin(a) * v * u * .8 + 420 * u * u;
      conf += `<path d="M0 -14 L4 -4 L14 0 L4 4 L0 14 L-4 4 L-14 0 L-4 -4Z" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="translate(${n2(px)} ${n2(py)}) rotate(${n2(u * 360 + i * 25)})" opacity="${n2(1 - ss(1.1, 1.6, u))}"/>`; }
    return glowRing(x, y, t, tb + .05, "#FFB4AE") + `<g transform="translate(${x} ${y}) scale(${n2(sx)} ${n2(sy)})"><g filter="url(#drop)"><rect x="${-w / 2}" y="-60" width="${w}" height="120" rx="60" fill="${on ? "#5E6B7A" : "#E1251B"}" stroke="#fff" stroke-width="6"/></g>`
      + (on ? T(0, 20, "SUBSCRIBED ✓", 52, "#fff", { ls: 2 }) : bell + T(36, 21, "SUBSCRIBE", 58, "#fff", { ls: 3 })) + `</g>` + conf; }
  SUBX.render = (t, o = {}) => { const { like, bell, sub } = times(o), xs = o.xs || [480, 960, 1440], iy = o.iconY || 300, fy = o.feetY || 1070, h = o.h || 390;
    const hop = (tb) => [[tb + OFF.boop - .25, 46]], cheer = (k) => [[k, "cheer"], [k + 1.4, "sit"], [k + 1.9, "waving"], [k + 3.1, "sit"]], end = sub + OFF.boop + .5;
    const poses = (tb, i) => [[0, "sit"], [tb + OFF.boop - .3, "pointing"], [tb + OFF.boop + .45, "sit"], ...cheer(end + i * .2)];
    return (o.bg ? o.bg(t) : burstBG(t))
      + likeBtn(t, like - .1, like + OFF.boop, xs[0], iy) + bellBig(t, bell - .1, bell + OFF.boop, xs[1], iy - 10) + subBtn(t, sub - .1, sub + OFF.boop, xs[2], iy)
      + stageCast("pip", xs[0], fy, h * .97, t, { poses: poses(like, 0), jump: hop(like), achieved: true, keepPose: true, look: 2 })
      + stageCast("momo", xs[1], fy, h, t, { poses: poses(bell, 1), jump: hop(bell), achieved: true, keepPose: true })
      + stageCast("basil", xs[2], fy, h, t, { flip: true, poses: poses(sub, 2), jump: hop(sub), achieved: true, keepPose: true, look: -2 }); };
  SUBX.shot = (t0, o = {}) => ({ t0, kind: "WIDE", subj: ["like-subscribe", "pip", "momo", "basil"], scene: o.scene, label: o.label || "WIDE: like and subscribe: Pip boops LIKE, Momo rings the bell, Basil pushes SUBSCRIBE (confetti)",
    render: (t) => SUBX.render(t, o) + (o.hud === false ? "" : logo(t)) });
  SUBX.cues = (o = {}) => { const { like, bell, sub } = times(o), b = OFF.boop + .05;
    return [{ t: like - .1, k: "softpop", v: 1 }, { t: like + b, k: "click" }, { t: like + b + .02, k: "cheerhit" },
      { t: bell - .1, k: "softpop", v: 2 }, { t: bell + b, k: "bellting" },
      { t: sub - .1, k: "tagpop", v: 1 }, { t: sub + b, k: "click" }, { t: sub + b + .05, k: "confetti" }]; };
})();
