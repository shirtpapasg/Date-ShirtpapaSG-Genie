// transitions_sfx.js: the matched sounds of the SHRINK / POP! transition kit (transitions.js), made with the series' own synth
// (audio/instruments.js: noiseSweep, pop, thud, subBoom, boing, musicBox, marimba, bell) plus three small oscillators here. No sound files.
// Each sound is ONE cue at the transition's start (TRX.cue(kind, style, t0) -> { t, k }); its parts are timed to the pictures.
// In an episode's song.js (after the one-shot table P is built and before the cues are played):
//   Object.assign(P, require('../transitions_sfx')(I, { SR, game: () => game, verb, m }));
// (game is a getter because the humour pass swaps the sfx bus). Levels sit with the series' other comic one-shots; the master brings the
// whole mix to -16 LUFS as usual.
module.exports = function trxSfx(I, ctx) {
  const SR = ctx.SR || 48000, m = ctx.m, V = ctx.verb, G = () => (typeof ctx.game === 'function' ? ctx.game() : ctx.game);
  const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  // an oscillator glide f0 -> f1 (exponential) with vibrato, tremolo and a soft attack / release; wave sine | tri
  const tone = (len, f0, f1, o = {}) => { const n = Math.max(1, Math.round(len * SR)), x = new Float32Array(n); let ph = 0;
    for (let i = 0; i < n; i++) { const u = i / n, s = i / SR, f = (o.lin ? f0 + (f1 - f0) * u : f0 * Math.pow(f1 / f0, u)) * (1 + (o.vib || 0) * Math.sin(2 * Math.PI * (o.vr || 8) * s)); ph += f / SR;
      const w = o.wave === 'tri' ? (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * ph)) : o.wave === 'saw' ? 2 * (ph - Math.floor(ph)) - 1 : Math.sin(2 * Math.PI * ph) + (o.h2 || 0) * Math.sin(4 * Math.PI * ph);
      const env = Math.min(1, s / (o.att || .01)) * Math.min(1, (n - i) / SR / (o.rel || .06)) * (o.am ? 1 - o.am * (.5 + .5 * Math.sin(2 * Math.PI * (o.amr || 6) * s)) : 1); x[i] = w * env; } return x; };
  const add = (x, t, g, pan = 0) => G().addMono(x, t, g, pan), rv = (x, t, g) => { if (V) V.addMono(x, t, g); };
  const mb = (n, t, g = .12, pan = 0) => { const x = I.musicBox(m(n), { decay: 1.1 }); add(x, t, g, pan); rv(x, t, g * .8); };
  const mar = (n, t, g = .2) => add(I.marimba(m(n)), t, g);
  const bellC = (fs, t, g = .08) => fs.forEach((f, k) => { const x = I.bell(f, 1.1, 1.2, 2.0); add(x, t + k * .012, g, (k - 1) * .3); rv(x, t, g); });
  const drops = (t, n, seed, g = .08, spread = .3, lo = 1800, hi = 4200) => { for (let k = 0; k < n; k++) add(I.pop(lo + (hi - lo) * rnd(k, seed), seed * 10 + k), t + spread * rnd(k, seed + 1), g * (.6 + .4 * rnd(k, seed + 2)), rnd(k, seed + 3) * 1.4 - .7); };
  const whoosh = (t, len, f0, f1, g, o = {}) => add(I.noiseSweep(len, f0, f1, { q: o.q || 1.3, pink: !!o.pink, seed: o.seed || 41, shape: o.shape }), t, g);
  const land = (t, k) => { add(I.thud(150 - 15 * k, .05, 60 + k), t, .32); mar(['C5', 'E5', 'G5'][k % 3], t + .01, .16); };
  return {
    // A, Sparkle Warp (1.6 s): a "bwip" squash, a twinkling zip down as they shrink, the warp whoosh into the tunnel, the reveal shimmer
    trx_warp_shrink: (t) => { add(tone(.12, 380, 900, { att: .005 }), t, .14);
      add(tone(.55, 1500, 170, { vib: .06, vr: 13, rel: .1 }), t + .12, .16); ['C7', 'A6', 'F6', 'D6', 'C6', 'A5'].forEach((n, k) => mb(n, t + .12 + .055 * k, .11, .5 - .2 * k));
      whoosh(t + .45, .75, 250, 5200, .3, { shape: (x) => Math.pow(Math.sin(Math.PI * x), .6) * x }); add(tone(.62, 180, 1500, { vib: .02, vr: 30, att: .2, rel: .1 }), t + .45, .06);
      add(I.subBoom(.7, 75, 38), t + 1.0, .3); bellC([1047, 1319, 1568], t + 1.02, .07); mb('C7', t + 1.06, .1); mb('G6', t + 1.12, .08);
      [0, 1, 2].forEach((k) => { add(I.pop(1400 + 220 * k, 70 + k), t + 1.12 + .07 * k, .22); mar(['C6', 'E6', 'G6'][k], t + 1.12 + .07 * k, .12); }); },
    // A, POP! back (1.5 s): a rising charge with a sparkle run up, the POP (a pop pair, a thump, a sub kick, a whoosh out), the zips and the landings
    trx_warp_pop: (t) => { add(tone(.34, 300, 1600, { am: .5, amr: 18, att: .05 }), t, .1); whoosh(t, .34, 600, 6000, .16, { shape: (x) => x * x });
      ['C6', 'E6', 'G6', 'C7'].forEach((n, k) => mb(n, t + .07 * k, .09));
      add(I.pop(520, 3), t + .32, .9); add(I.pop(900, 4), t + .33, .5); add(I.thud(85, .12, 5), t + .32, .7); add(I.subBoom(.5, 90, 45), t + .32, .28); whoosh(t + .33, .5, 4200, 400, .2);
      drops(t + .36, 10, 3, .06, .3, 2400, 5200); [0, 1, 2].forEach((k) => { add(tone(.32, 500, 1500, { att: .02 }), t + .36 + .07 * k, .05, (k - 1) * .5); land(t + .78 + .07 * k, k); }); },
    // B, Shrink Ray (1.7 s): the lens bloops up, the ray's wobbling "wiu-wiu" and hum, three boings down as they shrink, the whoosh through the lens
    trx_ray_shrink: (t) => { add(I.pop(700, 11), t, .4); mar('G5', t, .16);
      add(tone(.72, 700, 1150, { vib: .18, vr: 16, h2: .3, att: .06, rel: .12 }), t + .16, .09); add(tone(.72, 220, 220, { am: .6, amr: 24, att: .08 }), t + .16, .05);
      [0, 1, 2].forEach((k) => add(tone(.5, 900 - 110 * k, 160, { vib: .12, vr: 11, rel: .12 }), t + .3 + .07 * k, .12, (k - 1) * .4));
      whoosh(t + .86, .58, 300, 4600, .3); add(I.subBoom(.6, 80, 40), t + 1.36, .28); mb('C7', t + 1.38, .1); mb('E7', t + 1.44, .08);
      [0, 1, 2].forEach((k) => { add(I.pop(1500 + 200 * k, 80 + k), t + 1.4 + .07 * k, .2); mar(['E6', 'G6', 'C7'][k], t + 1.4 + .07 * k, .1); }); },
    // B, POP! back (1.6 s): the lens bloops up and charges, the iris "fwoomp", a boing for each rider's bounce, confetti pops and a marimba fanfare
    trx_ray_pop: (t) => { add(I.pop(650, 12), t, .4); mar('C5', t, .16); add(tone(.3, 400, 1200, { vib: .1, vr: 20, att: .04 }), t + .02, .08);
      whoosh(t + .3, .5, 180, 2600, .42, { pink: true, q: .9 }); add(I.subBoom(.5, 70, 40), t + .3, .28);
      [0, 1, 2].forEach((k) => add(I.boing(), t + .34 + .085 * k, .32)); drops(t + .34, 10, 5, .07, .25, 2600, 5000);
      ['C5', 'E5', 'G5', 'C6'].forEach((n, k) => mar(n, t + .72 + .06 * k, .17)); },
    // C, Bubble Pop (1.7 s): three "blub"s as the bubbles blow up, a wobbly float down, the whoosh into the big bubble, its POP and droplets, three little pops
    trx_bubble_shrink: (t) => { [0, .09, .18].forEach((d, k) => add(tone(.14, 220 + 40 * k, 520 + 60 * k, { wave: 'tri', att: .01, rel: .04 }), t + d, .15));
      add(tone(.6, 600, 300, { vib: .08, vr: 6, att: .1, rel: .2 }), t + .32, .05); ['G6', 'E6', 'C6'].forEach((n, k) => mb(n, t + .35 + .1 * k, .08));
      whoosh(t + .84, .48, 300, 3800, .26); add(tone(.46, 200, 700, { am: .4, amr: 9, att: .1 }), t + .84, .05);
      add(I.pop(450, 21), t + 1.3, .8); add(I.pop(820, 22), t + 1.31, .5); add(I.thud(110, .06, 23), t + 1.3, .4); drops(t + 1.31, 14, 7, .07, .28);
      [0, 1, 2].forEach((k) => add(I.pop(1100 + 160 * k, 90 + k), t + 1.35 + .08 * k + .26, .3)); },
    // C, POP! back (1.6 s): the bubble's wobble, a stretch squeak, the BIG POP with a sub kick (the camera kick), the droplet spray, the zips and landings
    trx_bubble_pop: (t) => { add(tone(.6, 160, 200, { am: .7, amr: 7, wave: 'tri', att: .08, rel: .1 }), t, .12); mb('E6', t + .05, .06);
      add(tone(.2, 300, 1100, { vib: .03, att: .02 }), t + .42, .1);
      add(I.pop(320, 31), t + .62, 1.0); add(I.pop(650, 32), t + .63, .6); add(I.thud(70, .14, 33), t + .62, .8); add(I.subBoom(.45, 95, 40), t + .62, .32); whoosh(t + .63, .45, 5000, 500, .22);
      drops(t + .64, 18, 9, .07, .35); [0, 1, 2].forEach((k) => { add(tone(.3, 600, 1600, { att: .02 }), t + .65 + .065 * k, .05, (k - 1) * .5); land(t + 1.07 + .065 * k, k); }); mb('C7', t + .9, .08); mb('G6', t + .97, .07); },
    // THEME STYLES (30 Nov 2026). HEAT, Heat Wave (1.6 s): a warm hum and a sizzle, the thermometer's rising whistle, the dive whoosh, a cool chime
    trx_heat_shrink: (t) => { add(tone(1.0, 110, 150, { am: .5, amr: 9, att: .2, rel: .2 }), t, .1); whoosh(t + .05, .9, 2500, 6000, .07, { q: .7 });
      add(tone(.62, 500, 1900, { vib: .015, vr: 9, att: .05, rel: .08 }), t + .06, .07); ['F5', 'A5', 'C6', 'F6'].forEach((n, k) => mb(n, t + .2 + .08 * k, .09));
      whoosh(t + .52, .62, 250, 4800, .3); add(I.subBoom(.6, 75, 38), t + 1.02, .28); bellC([1568, 1976, 2349], t + 1.04, .07);
      [0, 1, 2].forEach((k) => { add(I.noiseSweep(.35, 5000, 2500, { q: .6, pink: true, seed: 70 + k }), t + 1.15 + .07 * k, .08); add(I.pop(1300 + 200 * k, 72 + k), t + 1.15 + .07 * k, .18); }); },
    // HEAT, POP! back (1.5 s): the hum swells, a boiling bubble run, the POP and a hiss of steam, the thermometer's whistle falling, the landings
    trx_heat_pop: (t) => { add(tone(.4, 120, 220, { am: .6, amr: 14, att: .1 }), t, .1); for (let k = 0; k < 6; k++) add(I.pop(260 + 60 * k, 110 + k), t + .05 + .055 * k, .16);
      add(I.pop(520, 113), t + .4, .85); add(I.thud(85, .12, 114), t + .4, .65); add(I.subBoom(.5, 90, 45), t + .4, .26); whoosh(t + .41, .7, 6000, 2500, .14, { pink: true, q: .6 });
      add(tone(.6, 1700, 600, { att: .02, rel: .1 }), t + .45, .05); [0, 1, 2].forEach((k) => land(t + .86 + .07 * k, k)); },
    // ZAP, Spark Zap (1.6 s): an electric buzz on the wire, the spark's crackle racing down it, three zips (ZAP!), the dive, a bright "ting"
    trx_zap_shrink: (t) => { add(tone(.75, 100, 100, { wave: 'saw', am: .5, amr: 50, att: .05, rel: .1 }), t + .05, .05); drops(t + .08, 14, 21, .05, .26, 3000, 7000);
      [0, 1, 2].forEach((k) => { add(tone(.4, 300, 2600, { wave: 'saw', att: .01, rel: .05 }), t + .32 + .09 * k, .035, (k - 1) * .5); drops(t + .32 + .09 * k, 4, 30 + k, .07, .06, 4000, 8000); });
      whoosh(t + .82, .5, 300, 5200, .28); add(I.subBoom(.6, 80, 40), t + 1.12, .28); bellC([2093, 2637], t + 1.13, .08);
      [0, 1, 2].forEach((k) => drops(t + 1.22 + .07 * k, 3, 40 + k, .06, .05, 4000, 8000)); },
    // ZAP, POP! back (1.5 s): the crackle builds round the riders, the ZAP-pop with a buzz, zips out, little crackles on landing
    trx_zap_pop: (t) => { add(tone(.38, 90, 160, { wave: 'saw', am: .4, amr: 40, att: .05 }), t, .05); drops(t, 16, 51, .05, .36, 3000, 7000);
      add(I.pop(600, 53), t + .38, .85); add(I.thud(80, .1, 54), t + .38, .6); add(tone(.25, 140, 90, { wave: 'saw', att: .005 }), t + .38, .06); add(I.subBoom(.45, 90, 45), t + .38, .24);
      [0, 1, 2].forEach((k) => { add(tone(.3, 500, 2200, { wave: 'saw', att: .01 }), t + .42 + .07 * k, .03, (k - 1) * .5); drops(t + .84 + .07 * k, 4, 60 + k, .06, .06, 4000, 8000); land(t + .84 + .07 * k, k); }); },
    // FLOW, Flow Rush (1.7 s): gurgles, three splashy hops in, the stream's rushing whoosh down the tube, the splash on arrival
    trx_flow_shrink: (t) => { for (let k = 0; k < 5; k++) add(I.pop(180 + 50 * (k % 3), 120 + k), t + .02 + .07 * k, .14); whoosh(t, 1.3, 400, 900, .07, { pink: true, q: .6 });
      [0, 1, 2].forEach((k) => { const h = t + .2 + .1 * k + .2; add(I.noiseSweep(.25, 2500, 700, { pink: true, q: .7, seed: 130 + k }), h, .2); add(I.pop(700 + 120 * k, 133 + k), h, .2); });
      whoosh(t + .9, .55, 200, 3200, .3, { pink: true, q: .8 }); add(I.subBoom(.5, 70, 38), t + 1.24, .24); add(I.noiseSweep(.55, 3200, 500, { pink: true, q: .6, seed: 140 }), t + 1.25, .3); drops(t + 1.27, 10, 141, .06, .3);
      [0, 1, 2].forEach((k) => add(I.noiseSweep(.22, 2600, 900, { pink: true, q: .7, seed: 150 + k }), t + 1.32 + .07 * k, .12)); },
    // FLOW, POP! back (1.6 s): a gush rising, the SPLASH (a pop, a thump, a big wash), drops raining down, the landings
    trx_flow_pop: (t) => { add(I.noiseSweep(.5, 200, 1800, { pink: true, q: .7, seed: 160 }), t, .3); for (let k = 0; k < 4; k++) add(I.pop(200 + 40 * k, 161 + k), t + .1 + .08 * k, .14);
      add(I.pop(380, 165), t + .5, .8); add(I.thud(75, .14, 166), t + .5, .7); add(I.noiseSweep(.8, 3500, 400, { pink: true, q: .5, seed: 167 }), t + .5, .4); add(I.subBoom(.45, 90, 45), t + .5, .22);
      drops(t + .62, 16, 168, .07, .5, 1500, 4000); [0, 1, 2].forEach((k) => land(t + .96 + .07 * k, k)); },
  };
};
