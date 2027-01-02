// mix.js (reels 2-7, shared): the reel's soundtrack -> $OUT/mix.wav (48 kHz stereo, exactly 25.0 s, about -14 LUFS). Uses the Explained kit's own synth and
// mix code (p6ep08ex/audio: instruments.js, dsp.js, mix.js), unchanged. A soft lo-fi bed (electric piano chords, a round bass, a shaker,
// vinyl hiss; 84 bpm like Kampong Walk) ducked under the voices; three small effects: a wind whoosh (the diagram, and again when the
// vapour is carried away), the cross "buzz", a pop when the exam answer appears (and soft pops for the badges).
//   NODE_PATH=$(npm root -g) node reels/common/mix.js N   (reels 2-7, shared; from reel1/mix.js: the same bed, buzz and pops; one whoosh for the diagram, one for the teaser)
const path = require('path'), fs = require('fs');
const A = path.join(__dirname, '../../p6ep08ex/audio'), I = require(path.join(A, 'instruments.js')), D = require(path.join(A, 'dsp.js')), M = require(path.join(A, 'mix.js'));
const { SR, Bus } = D, TL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'reel' + process.argv[2], 'tl.json'))), B = TL.beats, END = B.END, N = Math.round(END * SR);
const OUT = process.env.OUT || '/home/user/render_store/reels/reel' + process.argv[2], VOICE = process.env.VOICE || path.join(OUT, 'voice');
const music = new Bus(N), sfx = new Bus(N), vox = new Bus(N);
// --- the bed: Fmaj7 Em7 Dm7 Cmaj7 (two bars each at 84 bpm), swung eighths on the shaker
const bpm = 84, beat = 60 / bpm, bar = beat * 4, CH = [[53, 57, 60, 64], [52, 55, 59, 62], [50, 53, 57, 60], [48, 52, 55, 59]], BS = [41, 40, 38, 36];
for (let b = 0, t = 0; t < END; b++, t = b * bar) { const c = CH[Math.floor(b / 2) % 4], bs = BS[Math.floor(b / 2) % 4];
  for (const [k, m] of c.entries()) { music.addMono(I.epiano(m, bar * .9, { index: 1.1, decay: 1.6 }), t + k * .012, .11, (k - 1.5) * .25); music.addMono(I.epiano(m + 12, beat * .5, { index: .8, decay: .5 }), t + beat * 2.5 + k * .01, .045, (1.5 - k) * .2); }
  music.addMono(I.bass(bs, beat * 1.6, { bright: .35 }), t, .16); music.addMono(I.bass(bs + 7, beat * .8, { bright: .3 }), t + beat * 2.5, .11);
  for (let e = 0; e < 8; e++) music.addMono(I.shaker(e % 2 ? .5 : .8, 8 + e), t + e * beat / 2 + (e % 2 ? beat * .09 : 0), .05, .3); }
music.addMono(I.vinyl(END, { crackle: .6, hiss: .8 }), 0, .5);
D.reverb(music, { room: .7, damp: .4, lp: 6000 });
// fade in over 0.3 s, out over the last 0.8 s
for (let i = 0; i < N; i++) { const t = i / SR, g = Math.min(1, t / .3) * Math.min(1, (END - t) / .8); music.L[i] *= g; music.R[i] *= g; }
// --- the voices
for (const id in TL.lines) { const L = TL.lines[id], f = path.join(VOICE, id + '.wav'), v = M.loadAudio(f); vox.addStereo(v.L, v.R, L.t, L.who === 'dr' ? .8 : 1); }   // the ElevenLabs take is denser than Kokoro's: level it with the buddies
// --- the effects
const whoosh = (t, len, g) => sfx.addMono(I.noiseSweep(len, 300, 2400, { q: .9, pink: true, shape: (x) => Math.pow(Math.sin(Math.PI * x), 1.6) }), t, g, .2);
whoosh(B.why - .1, 1.1, .34); whoosh(B.teaser - .15, .6, .2);
const buzz = (t) => { const len = .42, out = new Float32Array(Math.round(len * SR)); for (let i = 0; i < out.length; i++) { const x = i / SR, sq = Math.sign(Math.sin(2 * Math.PI * 110 * x)) * .5 + Math.sign(Math.sin(2 * Math.PI * 116.5 * x)) * .5; out[i] = sq * Math.min(1, x / .01) * Math.min(1, (len - x) / .06) * .5; } sfx.addMono(out, t, .2); };
buzz(B.cross);
sfx.addMono(I.pop(1500), B.exam + .05, .7); sfx.addMono(I.pop(2200, 30), B.exam + .12, .4);
for (const t of [B.many - .15, B.why, B.exam, B.teaser + .25]) sfx.addMono(I.pop(2600, 31), t, .25);
// --- bed under the voices, then everything to the master
for (let i = 0; i < N; i++) { music.L[i] *= .55; music.R[i] *= .55; }   // a SOFT bed: about 8 LU under the voices
M.duck([music], vox, { depth: .5, release: .35 });
const mixB = new Bus(N); for (const b of [music, sfx, vox]) for (let i = 0; i < N; i++) { mixB.L[i] += b.L[i]; mixB.R[i] += b.R[i]; }
const r = M.master(mixB, .9, .84, { lufs: -14 }); M.writeWav(path.join(OUT, 'mix.wav'), mixB);
console.log('mix.wav', (N / SR).toFixed(3), 's, master', JSON.stringify(r));
