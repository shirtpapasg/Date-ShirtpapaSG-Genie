// song.js (Adventure S1 EP7 "Whiteout on Kinabalu", the 2D build): S1 EP6's song.js + a mountain wind bed (R.wind) and the one-shots emwhistle, radiocrackle, snort. EP6: S1 EP3's song.js + the storm and the flood: a rain bed (R.rain), the hall's murmur (R.hallamb), and the one-shots thunder, siren, hiss, buzz, crackbig, collapse, waterroar, gulp, dripp. Earlier: song.js (Adventure S1 EP2 "The Nature Trail Mix-Up", 2 Dec 2026): S1 EP1's song.js unchanged but for memory: the ambience loop reads one copy at an offset (not a full-length copy per repeat; the same sound), and an unused bed (action, noir) makes no buses (6 full-length stereo buses each). Earlier: song.js (Adventure S1 EP1 "The Great Void Deck Sort", 1 Dec 2026): the Adventure S1 EP4 test clip's song.js unchanged but for one guard:
// a sound file from the sau sfx library that is not on this machine is skipped (silence) instead of stopping the mix (MISSING_SFX lists
// them); every cue of this episode uses the series' own synth one-shots and beds. Earlier headers follow.
// song.js (P4 EP4 SAMPLE, 28 Nov 2026: P4 EP3's soundtrack engine unchanged + "dingdong", the help-desk voicing's two-note title sting
// (two desk-bell tones, high then low, with a soft marimba under them)) song.js (P4 EP3 "The Case of the Mystery Leaf", 28 Nov 2026: + Scoop Parade NOIR, the Case File voicing teased at the end of EP2: the
// theme's rhythm in a D minor colour (Dm7 | Bb | Gm7 | A7), brushed snare, a walking upright bass, a glockenspiel hook in D minor and a
// muted-trumpet answer; + the tape (SKRRRITCH, SKRITCH), the leafy FLOP, the swatch boops, the ruler clacks, the folder slap, the noir title
// "dun-dun"; GLITCH's sting line is z1301) (P4 EP1 v2 "The Great Void Deck Race", 26 Nov 2026): + Scoop Parade ACTION (a new voicing of the P4 theme: big toms, brass stabs,
// rising strings, a choir "ahh": the runaway and the race start), the battle-cry sting that collapses into the SAD KAZOO (four falling
// notes, the last one wobbling; it replaces v1's sad trombone), Heart's trailer boom, the freeze-frame, the toot, and the new foley (pigeons,
// the snail, the ice box, stools, the castors, the splash). v1's header: the whole soundtrack of P4 EP1 "The Great Bike Breakdown" (the P4 "Scoop Parade" family composed for the pilot EP27, unchanged, plus the
// series' own EP1-10 calm bed and micro-world pad; never Kampong Walk). The P4 EP1 one-shots (pedal whirr, grass thump, helmet bonk, rope hiss,
// chain clicks, freewheel, spanner, bells, Heart's hint #2) are added at the end of the one-shot table. Below, EP27's notes on the music:
//   node song.js 1        reads cues_p1.json (sound_cues.js) and tl_p1.json -> out/mix_p1.wav (-16 LUFS)
// Synth = the series' own audio engine (audio/: dsp, instruments, mix; from short1). Ambiences and a few one-shots from the sau sfx library.
// THE MUSIC (composed for EP27, the start of the P4 era; not Kampong Walk, not a copy of an existing song):
//   "Scoop Parade", the P4 theme: F major, 112 BPM, 8 bars (F | Dm7 | Bb | C7 | F | Am7 | Bb | C): electric-piano offbeats, a bouncy plucked
//     bass (root, fifth, octave walk-ups), kick on 1 and 3, soft claps on 2 and 4, shaker eighths, and a glockenspiel hook (bars 1-8 of every
//     16; the other 8 bars a marimba answer), so it is catchy but leaves room for the voices.
//   the lite bed (teaching): the same chords on the electric piano, the bass on 1 and 3, a glockenspiel note every other bar.
//   the tense bed (the deadline): D minor (Dm | Bb | Gm | A), a ticking clock (tick, tock), a pizzicato ostinato in eighths, a low string pad
//     that rises over four bars, a soft timpani each four bars.
//   the party finale: the theme with brass stabs, a warm string pad and bigger claps.
//   the journey pad: EP1-EP10's micro-world pad (unchanged), and no other music under it.
//   the stings: "plan goes wrong" (a sad trombone: four falling brass notes, the last one wobbling), the slow-motion replay cue (a reversed
//     whoosh into a deep slowed hit, a low pad, slow heartbeats), the title sting, the level-up fanfare.
// SMOOTH (SERIES_FORMAT 9, 24-25 Nov): ONE bar clock for the whole video (every bed is laid on the same global grid from t = 0, so a bed that
// stops resumes on the beat); every change of bed is a 0.8 s crossfade (each bed's gain envelope ramps over 0.8 s centred on the scene
// change); the music ducks under every voice line; the countdown is silent but for the ticks and the bell.
const path = require('path'), fs = require('fs');
const { SR, Bus, reverb } = require('./audio/dsp'); const I = require('./audio/instruments'); const MIX = require('./audio/mix'); const { m } = require('./music');
{ const _la = MIX.loadAudio, MISS = new Set(); MIX.loadAudio = (f, o = {}) => { if (fs.existsSync(f)) return _la(f, o); MISS.add(path.basename(f)); return new Bus(Math.max(1, Math.ceil((o.length || 1) * SR))); }; process.on('exit', () => { if (MISS.size) console.log('MISSING_SFX (silent):', [...MISS].join(' ')); }); }
const PART = process.argv[2] || 1;
const C = JSON.parse(fs.readFileSync(path.join(__dirname, `cues_p${PART}.json`))), TL = JSON.parse(fs.readFileSync(path.join(__dirname, `tl_p${PART}.json`)));
// Adventure S1 EP2 (memory): a bus allocates its two full-length channels only when something is first written to it, and the beds'
// sub-buses that stay empty (e.g. the lite bed's drums) are left out of the envelopes, the ducking and the mixdown (silent either way)
class LazyBus extends Bus { constructor(n) { super(0); this._L = null; this._R = null; this.n = n; }
  get L() { if (!this._L) { this._L = new Float32Array(this.n); this._R = new Float32Array(this.n); } return this._L; } set L(v) { this._L = v; }
  get R() { if (!this._R) { this._L = new Float32Array(this.n); this._R = new Float32Array(this.n); } return this._R; } set R(v) { this._R = v; }
  get used() { return !!(this._L && this._L.length); } }
const DUR = C.END + .2, N = Math.ceil(DUR * SR), bus = () => new LazyBus(N), SFX = process.env.SFX_DIR || path.join(__dirname, '..', '..', 'sau', 'sfx');   // 3 Dec 2026: SFX_DIR=/dev/shm/advsfx (../kit/synth_sfx.py) when the sau library is missing
const voice = bus(), amb = bus(), verb = bus(), wonder = bus(); let game = bus();   // game: the sfx bus (a let: the humour pass draws its events into its own bus)
const BPM = 112, BEAT = 60 / BPM, BAR = 4 * BEAT, FADE = .8;
const beds = {}; const B = (name) => (beds[name] = { drums: bus(), bass: bus(), keys: bus(), lead: bus(), pad: bus(), brass: bus() });
// ---------- voices
for (const id of TL.order) MIX.loadAudio(path.join(__dirname, 'voice', id + '.wav'), { at: TL.lines[id].t, length: DUR }).mixInto(voice, TL.lines[id].who === 'heart' ? 1 : TL.lines[id].who === 'chant' ? (TL.lines[id].gain || .8) : .78);
if (process.env.VOICEHASH) { const h = require('crypto').createHash('md5'); h.update(Buffer.from(voice.L.buffer)); h.update(Buffer.from(voice.R.buffer)); console.log('voice stem md5', h.digest('hex')); if (process.env.VOICEHASH === 'only') process.exit(0); }   // fix pass 6: proves the voice stem is unchanged
// ---------- the bar clock and the beds' envelopes
const barsIn = (regs) => { const out = new Set(); for (const [a, b] of regs) for (let k = Math.floor((a - FADE) / BAR); k * BAR < b + FADE; k++) if (k >= 0) out.add(k); return [...out].sort((x, y) => x - y); };
function envelope(regs) { const e = new Float32Array(N); for (const [a, b] of regs) { const i0 = Math.max(0, Math.round((a - FADE / 2) * SR)), i1 = Math.min(N, Math.round((b + FADE / 2) * SR));
    for (let i = i0; i < i1; i++) { const t = i / SR, g = Math.min(1, (t - (a - FADE / 2)) / FADE, ((b + FADE / 2) - t) / FADE); if (g > e[i]) e[i] = g; } } return e; }
const applyEnv = (b, e) => { for (let i = 0; i < N; i++) { const g = e[i] * e[i] * (3 - 2 * e[i]); b.L[i] *= g; b.R[i] *= g; } };
const hz = (n) => 440 * Math.pow(2, ((typeof n === 'number' ? n : m(n)) - 69) / 12);
// ---------- "Scoop Parade": chords and the hook
const CH = [[41, [57, 60, 65]], [38, [57, 60, 65]], [34, [58, 62, 65]], [36, [58, 60, 64]], [41, [57, 60, 65]], [33, [55, 60, 64]], [34, [58, 62, 65]], [36, [55, 60, 64]]];
// the hook (8 bars, eighth-note steps 0..7; [midi, step, length in eighths])
const HOOK = [[[72, 0, 2], [77, 2, 2], [81, 4, 1], [79, 5, 1], [77, 6, 2]], [[74, 0, 2], [77, 2, 2], [81, 4, 2], [84, 6, 2]], [[86, 0, 1], [84, 1, 1], [82, 2, 2], [81, 4, 2], [77, 6, 2]], [[79, 0, 3], [76, 3, 2], [72, 5, 3]],
  [[72, 0, 2], [77, 2, 2], [81, 4, 1], [79, 5, 1], [77, 6, 2]], [[76, 0, 2], [79, 2, 2], [84, 4, 2], [88, 6, 2]], [[86, 0, 2], [84, 2, 1], [82, 3, 1], [81, 4, 2], [79, 6, 2]], [[77, 0, 6], [72, 6, 1], [74, 7, 1]]];
const ANSWER = [[[65, 0], [69, 1], [72, 2], [69, 3]], [[62, 0], [65, 1], [69, 2], [72, 3]], [[62, 0], [65, 1], [70, 2], [65, 3]], [[64, 0], [67, 1], [70, 2], [72, 3]]];
const K = I.kick({ punch: .55, tail: .22 }), CL = I.clap({ decay: .12 }), SH = [I.shaker(.7, 31), I.shaker(1, 32)];
function themeBar(bd, k, o = {}) { const t0 = k * BAR, [root, ch] = CH[k % 8], full = o.full !== false;
  // drums
  if (full) for (let s = 0; s < 8; s++) { const t = t0 + s * BEAT / 2; if (s === 0 || s === 4 || (s === 3 && k % 2)) bd.drums.addMono(K, t, s === 3 ? .3 : .5); if (s === 2 || s === 6) { bd.drums.addMono(CL, t, o.party ? .42 : .26); verb.addMono(CL, t, .06); } bd.drums.addMono(SH[s % 2], t, s % 2 ? .1 : .06, s % 2 ? .3 : -.3); }
  // bass: root, fifth, octave walk
  const bp = full ? [[0, 0], [1.5, 7], [2, 12], [3, 7], [3.5, 5]] : [[0, 0], [2, 7]];
  for (const [b, iv] of bp) bd.bass.addMono(I.pizz(root + 12 + iv, { seed: 40 + b * 2 }), t0 + b * BEAT, b === 0 ? .55 : .42);
  // electric piano: a soft chord on 1, offbeat stabs
  ch.forEach((n, i) => bd.keys.addMono(I.epiano(n, BAR * .9, { index: 1.2, decay: 1.4 }), t0 + i * .01, full ? .07 : .1, (i - 1) * .25));
  if (full) for (const b of [.5, 1.5, 2.5, 3.5]) ch.forEach((n, i) => bd.keys.addMono(I.epiano(n + 12, .25, { index: 1.8, decay: 3 }), t0 + b * BEAT + i * .006, .05, (i - 1) * .3));
  // the lead: the hook (8 of 16 bars) or the marimba answer
  if (o.lead !== false) { if (full && k % 16 < 8) for (const [n, s, d] of HOOK[k % 8]) { const x = I.musicBox(n, { decay: .9 + .15 * d }); bd.lead.addMono(x, t0 + s * BEAT / 2, .16, .15); verb.addMono(x, t0 + s * BEAT / 2, .05); }
    else if (full) for (const [n, b] of ANSWER[k % 4]) { const x = I.marimba(n + 12, { thock: .3 }); bd.lead.addMono(x, t0 + b * BEAT + BEAT / 2, .14, -.2); }
    else if (k % 2 === 0) { const x = I.musicBox(ch[2] + 12, { decay: 1.6 }); bd.lead.addMono(x, t0, .09); verb.addMono(x, t0, .06); } }
  // the party: brass stabs and a warm string pad
  if (o.party) { for (const b of [0, 1.5]) ch.forEach((n, i) => bd.brass.addMono(I.brassNote(n + 12, .32, { stab: true, seed: 50 + i }), t0 + b * BEAT, .06));
    ch.forEach((n) => bd.pad.addMono(I.strings(n, BAR * .98, { attack: .3, release: .6, seed: 60 + n }), t0, .05)); } }
// ---------- the tense bed (D minor)
const TCH = [[38, [62, 65, 69]], [34, [62, 65, 70]], [31, [62, 67, 70]], [33, [61, 64, 69]]];
function tenseBar(bd, k) { const t0 = k * BAR, [root, ch] = TCH[k % 4];
  for (let s = 0; s < 4; s++) { bd.drums.addMono(I.woodTick(s % 2 ? .8 : 1.15), t0 + s * BEAT, s % 2 ? .22 : .3, .2); }
  const ost = [0, 0, 12, 0, 3, 0, 7, 0]; ost.forEach((iv, s) => bd.bass.addMono(I.pizz(root + 12 + iv, { seed: 70 + s }), t0 + s * BEAT / 2, s === 0 ? .5 : .32));
  const lift = (k % 4) / 4; ch.forEach((n, i) => { const { L, R } = I.padNote(n - 12, BAR * 1.02, { cutoff: 600 + 900 * lift, attack: .4, release: .5 }); bd.pad.addStereo(L, R, t0 + i * .01, .06); });
  if (k % 4 === 0) { const x = I.timpani(root + 12, { decay: 1.0 }); bd.drums.addMono(x, t0, .35); } }
// ---------- Scoop Parade ACTION (P4 EP1 v2): the theme's chords, big toms on every beat with a fill every 2nd bar, brass stabs on 1 and the
// "and" of 2, a rising string line over 4 bars, a choir "ahh" on the chord every 2 bars, the bass in driving eighths
function actionBar(bd, k) { const t0 = k * BAR, [root, ch] = CH[k % 8], lift = (k % 4) / 4;
  for (let s = 0; s < 4; s++) { bd.drums.addMono(I.tom(70 + (s % 2) * 18, .32, 3 + s), t0 + s * BEAT, s === 0 ? .7 : .45); bd.drums.addMono(K, t0 + s * BEAT, .45); }
  if (k % 2) [0, 1, 2, 3].forEach((i) => bd.drums.addMono(I.tom(150 - 18 * i, .14, 20 + i), t0 + 3 * BEAT + i * BEAT / 4, .35));
  for (let s = 0; s < 8; s++) bd.bass.addMono(I.pizz(root + 12 + (s % 4 === 3 ? 7 : 0), { seed: 90 + s }), t0 + s * BEAT / 2, s % 2 ? .35 : .5);
  for (const b of [0, 1.5]) ch.forEach((n, i) => bd.brass.addMono(I.brassNote(n + 12, .26, { stab: true, seed: 80 + i }), t0 + b * BEAT, .09));
  ch.forEach((n, i) => bd.pad.addMono(I.strings(n + 12 + Math.round(lift * 5), BAR * .98, { attack: .15, release: .4, seed: 70 + i, bright: 1.2 }), t0, .045));
  if (k % 2 === 0) ch.forEach((n, i) => { const v = I.voice(n, BAR * 1.6, { syl: 'a', type: i ? 'alto' : 'tenor', seed: 30 + i, vib: .12 }); bd.lead.addMono(v, t0, .05); verb.addMono(v, t0, .05); }); }
// ---------- Scoop Parade NOIR (P4 EP3, the Case File voicing; original): Dm7 | Bb | Gm7 | A7 on the one bar clock; a soft kick on 1, brushed
// snare on 2 and 4 with a brush swish on every beat, a walking upright bass in quarter notes, soft minor-seventh chords on the electric
// piano, a glockenspiel hook in D minor (bars 1-4 of every 8) answered by a muted trumpet (bars 5-8)
const NCH = [[38, [62, 65, 69, 72], [38, 41, 45, 47]], [34, [58, 62, 65, 69], [34, 38, 41, 37]], [31, [62, 65, 67, 70], [31, 34, 38, 32]], [33, [61, 64, 67, 69], [33, 37, 40, 37]]];
const NHOOK = [[[74, 0, 3], [77, 3, 1], [76, 4, 2], [74, 6, 2]], [[70, 0, 2], [74, 2, 2], [77, 4, 4]], [[79, 0, 3], [77, 3, 1], [74, 4, 2], [70, 6, 2]], [[73, 0, 4], [76, 4, 2], [69, 6, 2]]];
const NTPT = [[[62, 2, 2], [65, 4, 2], [69, 6, 2]], [[70, 2, 4], [69, 6, 2]], [[67, 2, 2], [65, 4, 2], [62, 6, 2]], [[64, 2, 3], [61, 5, 3]]];
const BR = [I.snare({ decay: .07, snap: .25, tone: .3, seed: 301 }), I.snare({ decay: .05, snap: .2, tone: .2, seed: 302 })];
function noirBar(bd, k) { const t0 = k * BAR, [root, ch, walk] = NCH[k % 4];
  for (let b = 0; b < 4; b++) { const t = t0 + b * BEAT; if (b === 0) bd.drums.addMono(K, t, .32); if (b % 2) bd.drums.addMono(BR[0], t, .3); bd.drums.addMono(I.noiseSweep(BEAT * .9, 2600, 4200, { q: .7 }), t, .025, .3); bd.drums.addMono(BR[1], t + BEAT * .66, .06, -.2); }
  walk.forEach((n, b) => bd.bass.addMono(I.bass(n + 12, BEAT * .9, { bright: .6, seed: 310 + b }), t0 + b * BEAT, .5));
  ch.forEach((n, i) => bd.keys.addMono(I.epiano(n, BAR * .9, { index: .9, decay: 1.2 }), t0 + i * .012, .06, (i - 1.5) * .2));
  for (const b of [1.5, 3.5]) ch.forEach((n, i) => bd.keys.addMono(I.epiano(n + 12, .22, { index: 1.4, decay: 3 }), t0 + b * BEAT + i * .006, .03, (i - 1.5) * .25));
  if (k % 8 < 4) for (const [n, st, d] of NHOOK[k % 4]) { const x = I.musicBox(n, { decay: .8 + .12 * d }); bd.lead.addMono(x, t0 + st * BEAT / 2, .13, .15); verb.addMono(x, t0 + st * BEAT / 2, .05); }
  else for (const [n, st, d] of NTPT[k % 4]) { const x = lowpassArr2(I.brassNote(n, d * BEAT / 2 * .95, { bright: .35, seed: 320 + st }), .22); bd.brass.addMono(x, t0 + st * BEAT / 2, .1, -.15); verb.addMono(x, t0 + st * BEAT / 2, .04); } }
const lowpassArr2 = (x, a) => { let l = 0; for (let i = 0; i < x.length; i++) { l += a * (x[i] - l); x[i] = l; } return x; };
// ---------- lay the beds on the one bar clock
const R = C.R;
{ const b = B('theme'); for (const k of barsIn(R.theme)) { themeBar(b, k); if (k % 4 === 0) { const d = I.bell(1975, .5, 1.4, 2.0); b.lead.addMono(d, k * BAR, .05); } } }   // P4 EP2: the help-desk voicing (a desk-bell ding on beat 1)
{ const b = B('lite'); for (const k of barsIn(R.lite)) themeBar(b, k, { full: false }); }
{ const b = B('party'); for (const k of barsIn(R.party)) themeBar(b, k, { party: true }); }
{ const b = B('tense'); for (const k of barsIn(R.tense)) tenseBar(b, k); }
if ((R.action || []).length) { const b = B('action'); for (const k of barsIn(R.action || [])) actionBar(b, k); }   // Adventure S1 EP2: an unused bed makes no buses (memory)
if ((R.noir || []).length) { const b = B('noir'); for (const k of barsIn(R.noir || [])) noirBar(b, k); }   // P4 EP3
for (const [name, bd] of Object.entries(beds)) { const e = envelope(R[name]); for (const x of Object.values(bd)) if (x.used) applyEnv(x, e); }
// ---------- the journey pad (EP1-EP10's micro-world: a slow warm pad with soft bell tones, no rhythm)
for (const [a, b] of R.wonder) { const prog = [['D3', 'A3', 'F#4', 'A4'], ['B2', 'F#3', 'D4', 'A4'], ['G2', 'D3', 'B3', 'G4'], ['A2', 'E3', 'C#4', 'A4']]; const step = 5.6;
  for (let t = a, i = 0; t < b; t += step, i++) { const d = Math.min(step + 1.6, b - t + 1.2); for (const n of prog[i % 4]) { const { L, R: Rr } = I.padNote(m(n), d, { cutoff: 700, attack: 1.6, release: 2.2, detune: .16 }); wonder.addStereo(L, Rr, t, .16); }
    for (let k = 0; k < 3; k++) { const x = I.bell(440 * Math.pow(2, (m(prog[i % 4][2 + (k % 2)]) + 12 - 69) / 12), .9, 1.6, 2.0); wonder.addMono(x, t + 1.2 + k * 1.5, .05, k % 2 ? .4 : -.4); verb.addMono(x, t + 1.2 + k * 1.5, .06); } } }
{ const e = new Float32Array(N); for (const [a, b] of R.wonder) for (let i = Math.max(0, Math.round(a * SR)); i < Math.min(N, Math.round((b + 1.2) * SR)); i++) { const t = i / SR; e[i] = Math.min(1, (t - a) / 1.2, (b + 1.2 - t) / 1.5); } applyEnv(wonder, e); }
// ---------- ambiences
const sfxLen = {}; const loop = (file, a, b, g, fade = 1.0, into = amb) => { const x0 = MIX.loadAudio(path.join(SFX, file), { at: 0, length: 60 }); let len = 0; for (let i = x0.L.length - 1; i > 0; i--) if (Math.abs(x0.L[i]) > 1e-4) { len = i / SR; break; } len = Math.max(1, len - .15);
  // Adventure S1 EP2 (2 Dec 2026): the loop reads the one copy x0 at an offset instead of loading a full-length copy of the file for every
  // repeat (the same samples; a 13-min episode with long ambiences made ~20 full-length copies and ran the machine out of memory)
  for (let t = a; t < b; t += len) { const off = Math.round(t * SR), i0 = Math.round(a * SR), i1 = Math.round(b * SR);
    for (let i = off; i < Math.min(N, Math.round((t + len + .15) * SR), off + x0.L.length); i++) { const e = Math.min(1, (i - i0) / (fade * SR), (i1 - i) / (fade * SR)); if (e <= 0) continue; into.L[i] += x0.L[i - off] * g * e; into.R[i] += x0.R[i - off] * g * e; } } };
const P = {};
// cicadas in the afternoon sun: a soft fast rim roll that swells and fades (synth, as EP18's)
P.cicada = (t, d = 2.4, g = 1) => { for (let x = 0; x < d; x += .018) amb.addMono(I.rim(1.25 + .05 * Math.sin(x * 40), 400 + Math.round(x * 100)), t + x, .03 * g * Math.sin(Math.PI * x / d), .5); };
// P4 EP1: the void deck on a Saturday morning (mynahs, a koel far off, children at the playground, a lift chime now and then, a bicycle bell far
// off) and the park connector / rain tree (birds, wind in the leaves, a far road)
const koel = (t) => { for (const [d, f0, f1] of [[0, 620, 760], [.42, 700, 900]]) { const n = Math.round(.32 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += 2 * Math.PI * (f0 + (f1 - f0) * u) / SR; x[i] = Math.sin(ph) * Math.sin(Math.PI * u) * .5; } amb.addMono(x, t + d, .035, -.6); verb.addMono(x, t + d, .03); } };
for (const [a, b] of R.deck) { loop('ep08_birds.wav', a, b, .07); loop('ep05_kids.wav', a, b, .03, 1.5); for (let t = a + 3, i = 0; t < b - 2; t += 11 + 3 * (i % 3), i++) koel(t);
  for (let t = a + 7, i = 0; t < b - 3; t += 23 + 5 * (i % 2), i++) MIX.loadAudio(path.join(SFX, 'chime.wav'), { at: t, length: DUR }).mixInto(amb, .02);
  for (let t = a + 14, i = 0; t < b - 2; t += 29, i++) { const x = I.bell(2350, .25, 1.4, 2.0); amb.addMono(x, t, .025, .6); amb.addMono(x, t + .18, .02, .6); } }
// S1 EP6: steady rain (two bands of noise, re-struck every .9 s) and the murmur of a crowded hall
for (const [a, b] of (R.rain || [])) for (let t = a; t < b; t += .9) { const g = Math.max(0, Math.min(1, (t - a) / 1.5, (b - t) / 1.5)); amb.addMono(I.noiseSweep(1.2, 3000, 3400, { q: .35 }), t, .05 * g, (Math.floor(t * 7) % 3 - 1) * .5); amb.addMono(I.noiseSweep(1.2, 500, 600, { q: .5, pink: true }), t, .035 * g, 0); }
// S1 EP7: the mountain wind: two slow bands of noise with gusts, re-struck every 1.3 s
for (const [a, b] of (R.wind || [])) for (let t = a, i = 0; t < b; t += 1.3, i++) { const g = Math.max(0, Math.min(1, (t - a) / 1.0, (b - t) / 1.0)), gu = .7 + .5 * Math.sin(i * 1.7) * Math.sin(i * .53);
  amb.addMono(I.noiseSweep(1.7, 260 + 90 * (i % 3), 420 + 120 * ((i + 1) % 3), { q: 1.1, pink: true }), t, .05 * g * gu, (i % 2 ? .4 : -.4)); amb.addMono(I.noiseSweep(1.6, 800, 1100 + 200 * (i % 2), { q: 2.2 }), t + .4, .012 * g * gu, (i % 2 ? -.5 : .5)); }
for (const [a, b] of (R.hallamb || [])) loop('ep05_kids.wav', a, b, .03, 1.5);
for (const [a, b] of R.park) { loop('ep07_birds.wav', a, b, .07); loop('wind.wav', a, b, .03, 1.5); for (let t = a; t < b; t += 1.0) amb.addMono(I.noiseSweep(1.1, 120, 140, { q: .5, pink: true }), t, .012, 0); }
// the series calm bed (EP1-10's read-along bed: one soft chord a bar and a music-box note), here in F on the same bar clock
const calm = bus();
for (const [a, b] of R.calm) for (let k = Math.max(0, Math.floor(a / BAR)); k * BAR < b; k++) { const t = k * BAR, [root, ch] = CH[[0, 2, 1, 3][k % 4] * 2 % 8];
  for (const n of ch) { const { L, R: Rr } = I.padNote(n, BAR * .95, { cutoff: 900, attack: .5, release: 1.2 }); calm.addStereo(L, Rr, t, .07); }
  calm.addMono(I.pizz(root + 12, { seed: k }), t, .3); const x = I.musicBox(ch[k % 3] + 12, { decay: 1.2 }); calm.addMono(x, t + BEAT * 2, .12, .2); verb.addMono(x, t + BEAT * 2, .08); }
{ const e = envelope(R.calm); applyEnv(calm, e); }
// ---------- one-shots
const mar = (n, t, g = .5, o = {}) => { const x = I.marimba(typeof n === 'number' ? n : m(n), o); game.addMono(x, t, g); verb.addMono(x, t, g * .35); };
const chordAt = (t, notes, g = .1, d = 2.2) => { for (const n of notes) { const { L, R: Rr } = I.padNote(m(n), d, { cutoff: 1500, attack: .03, release: 1.4 }); game.addStereo(L, Rr, t, g); } };
const sfx = (t, f, g, into = game) => MIX.loadAudio(path.join(SFX, f), { at: t, length: DUR }).mixInto(into, g);
const RISE = ['C5', 'D5', 'E5', 'G5', 'A5', 'C6', 'D6', 'E6', 'G6', 'A6', 'C7'];
Object.assign(P, {
  titlesting: (t) => { [['F4', .5], ['A4', .45], ['C5', .45], ['F5', .5]].forEach(([n, g]) => { const x = I.brassNote(m(n), .7); game.addMono(x, t + .7, g * .4); verb.addMono(x, t + .7, g * .15); }); ['C5', 'F5', 'A5', 'C6', 'F6'].forEach((n, i) => mar(n, t + i * .06, .35)); const c = I.crash(7); game.addMono(c, t + .7, .18); },
  slam: (t, v) => { game.addMono(K, t, .8); game.addMono(I.thud(80, .1), t, .8); if (v === 2) { const c = I.crash(4); game.addMono(c, t, .12); } },
  whoosh: (t) => { game.addMono(I.noiseSweep(.45, 500, 3200, { q: 1.3 }), t - .1, .2); },
  whooshout: (t) => { game.addMono(I.noiseSweep(.8, 300, 3000, { q: 1.4 }), t, .2); game.addMono(I.pop(900, 91), t + .95, .4); },
  clockpop: (t) => { game.addMono(I.pop(1600, 11), t, .4); [0, .12, .24].forEach((d, i) => game.addMono(I.woodTick(1.2 + i * .1), t + .1 + d, .3)); },
  sizzle: (t) => { sfx(t, 'ep05_sizzle.wav', .08); P.cicada(t + .2, 2.0, 1.2); },
  uhoh: (t) => { [['E4', 0], ['C4', .22]].forEach(([n, d]) => { const x = I.marimba(m(n), { decay: .5 }); game.addMono(x, t + d, .3); }); },
  cardpop: (t, v) => { game.addMono(I.pop(1300 + 200 * v, 20 + v), t, .5); mar(['F5', 'A5', 'C6'][v % 3], t, .35, { thock: .5 }); },
  tick: (t, v) => { if (v) { game.addMono(I.woodTick(1.1), t, .95); game.addMono(I.thud(150, .04), t, .35); } else game.addMono(I.woodTick(1.6), t, .26); },
  bell: (t) => { const b1 = I.bell(1568, .5, 1.4, 2.0), b2 = I.bell(2349, .35, 1.0, 2.0); game.addMono(b1, t, .42); game.addMono(b2, t, .18); verb.addMono(b1, t, .25); },
  stamp: (t) => { game.addMono(I.thud(72, .12), t, .95); game.addMono(I.thwack ? I.thwack() : I.thud(120, .05), t, .22); },
  pick: (t, v) => { game.addMono(I.paperFwip(1.1, 3 + v), t - .09, .12); game.addMono(I.pop(1700, 5 + v), t, .5); mar(['F5', 'A5', 'C6'][v % 3], t, .45, { thock: .5 }); },
  dash: (t) => { sfx(t, 'ep05_run.wav', .2); game.addMono(I.noiseSweep(.6, 400, 2600, { q: 1.5 }), t, .16); },
  step: (t, v) => { game.addMono(I.woodTick(.7), t, .14 * (v || 1)); game.addMono(I.thud(140, .03), t, .12 * (v || 1)); },
  flop: (t) => { game.addMono(I.thud(85, .14), t, .9); game.addMono(I.noiseSweep(.4, 900, 300, { q: .6, pink: true }), t, .14); sfx(t + .35, 'ep07_pant.wav', .14); },
  // "plan goes wrong": a sad trombone (four falling brass notes; the last one long, a slightly detuned twin makes it wobble)
  sadtrombone: (t) => { [['A3', 0, .28], ['G#3', .32, .28], ['G3', .64, .28]].forEach(([n, d, l]) => { const x = I.brassNote(m(n), l, { bright: .7 }); game.addMono(x, t + d, .32); verb.addMono(x, t + d, .1); });
    const a = I.brassNote(m('F#3'), 1.2, { bright: .6 }), b = I.brassNote(m('F#3') + .35, 1.2, { bright: .6, seed: 22 }); game.addMono(a, t + .96, .26); game.addMono(b, t + .96, .16); verb.addMono(a, t + .96, .1); },
  cloth: (t) => { game.addMono(I.paperFwip(.6, 160), t, .16); game.addMono(I.noiseSweep(.4, 1800, 700, { q: .6, pink: true }), t + .05, .06); },
  heatwhoosh: (t) => { game.addMono(I.noiseSweep(1.0, 300, 900, { q: .8, pink: true }), t, .1); const x = I.padNote(m('A3'), 1.2, { cutoff: 900, attack: .2, release: .6 }); game.addStereo(x.L, x.R, t, .05); },
  tag: (t, v) => { const d = I.ting(88); game.addMono(d, t, .55); verb.addMono(d, t, .25); game.addMono(I.thud(95, .07), t, .45); if (!v) { chordAt(t, ['F4', 'A4', 'C5', 'F5'], .09); ['C5', 'F5', 'A5'].forEach((n, i) => mar(n, t + i * .07, .28)); } else ['A4', 'F4'].forEach((n, i) => mar(n, t + i * .12, .28)); },
  rimshot: (t) => { game.addMono(I.tom(180, .1, 3), t, .3); game.addMono(I.tom(140, .12, 4), t + .12, .3); game.addMono(I.crash(9), t + .26, .08); game.addMono(K, t + .26, .3); },
  flap: (t, i) => { game.addMono(I.paperFwip(.7 + .1 * (i % 2), 200 + i), t, .08, -.3); },
  plip: (t, v) => { const x = I.bell(2300 - 300 * (v || 0), .06, 1.4, 1.6); game.addMono(x, t, .16); verb.addMono(x, t, .08); game.addMono(I.pop(2600, 231), t, .12); },
  plipslow: (t) => { const x = I.bell(700, .6, 1.4, 1.6); game.addMono(x, t, .2); verb.addMono(x, t, .25); game.addMono(I.thud(60, .3), t, .4); },
  rewind: (t) => { sfx(t, 'ep08_rewind.wav', .25); game.addMono(I.noiseSweep(.45, 3000, 400, { q: 1.2 }), t, .16); },
  // the slow-motion replay cue: a reversed whoosh up into a deep slowed hit, a low pad under it, slow heartbeats
  slowmo: (t) => { game.addMono(I.noiseSweep(1.0, 200, 2400, { q: 1.1, shape: (x) => x * x }), t - .6, .18); game.addMono(I.subBoom(2.4, 70, 30), t + .4, .5); const x = I.timpani(m('C2'), { decay: 2 }); game.addMono(x, t + .4, .5); verb.addMono(x, t + .4, .3);
    const p = I.padNote(m('C3'), 5, { cutoff: 380, attack: .8, release: 1.6 }); game.addStereo(p.L, p.R, t + .4, .12); for (let k = 0; k < 4; k++) { game.addMono(I.thud(55, .14), t + 1.2 + k * 1.3, .4); game.addMono(I.thud(50, .1), t + 1.5 + k * 1.3, .28); } },
  tagpop: (t, v) => { game.addMono(I.pop(1500 + 300 * v, 120 + v), t, .4); mar(v ? 'C6' : 'F5', t, .3); },
  shrink: (t) => { game.addMono(I.noiseSweep(1.1, 2600, 240, { q: 1.6 }), t, .2); const x = I.bell(660, 1.2, 1.2, 2.0); verb.addMono(x, t + .7, .12); },
  warmswell: (t) => { const x = I.padNote(m('F3'), 3, { cutoff: 800, attack: 1, release: 1.2 }); wonder.addStereo(x.L, x.R, t, .08); },
  coldtwinkle: (t) => { ['E7', 'B6', 'G#6', 'E6'].forEach((n, i) => { const x = I.musicBox(m(n), { decay: 1.4 }); wonder.addMono(x, t + i * .09, .07, .4); verb.addMono(x, t + i * .09, .06); }); },
  softwhoo: (t, i) => { wonder.addMono(I.noiseSweep(1.4, 260, 520, { q: .7, pink: true }), t, .05, -.6 + .2 * (i % 4)); },
  slowdown: (t) => { [['A4', 0], ['F4', .5], ['D4', 1.1]].forEach(([n, d]) => { const x = I.musicBox(m(n), { decay: 2 }); wonder.addMono(x, t + d, .1); verb.addMono(x, t + d, .1); }); },
  softpop: (t, v) => { game.addMono(I.pop(900 + 160 * (v || 0), 11 + (v || 0)), t, .3); mar(RISE[(v || 0) % 6], t, .16); },
  freezerdoor: (t) => { game.addMono(I.thud(120, .06), t, .4); sfx(t + .05, 'hum.wav', .04); },
  bag: (t) => { for (let k = 0; k < 4; k++) game.addMono(I.paperFwip(1.4 + .2 * k, 300 + k), t + k * .07, .1); },
  curious: (t) => { ['F4', 'A4', 'B4'].forEach((n, i) => { const x = I.marimba(m(n) + 12, { decay: .6 }); game.addMono(x, t + i * BEAT / 2, .28 + i * .05); verb.addMono(x, t + i * BEAT / 2, .2); }); },
  timelapse: (t) => { for (let k = 0; k < 24; k++) game.addMono(I.woodTick(1.4 + .02 * k), t + k * .14, .12); game.addMono(I.noiseSweep(3.2, 500, 1500, { q: .8 }), t, .05); },
  pour: (t, i) => { for (let k = 0; k < 5 - i; k++) { const x = I.pop(500 + 60 * k + 40 * i, 300 + k + i * 10); game.addMono(x, t + k * .09, .14); } },
  win: (t) => { game.addMono(I.thud(72, .12), t, .8); ['C5', 'F5', 'A5', 'C6'].forEach((n, i) => mar(n, t + i * .06, .42)); sfx(t + .05, 'sparkle.wav', .1); },
  clink: (t) => { const a = I.bell(2100, .14, 2.5, 2.7); game.addMono(a, t, .25); verb.addMono(a, t, .15); game.addMono(I.rim(1.3, 2), t, .3); },
  lower: (t) => { for (let k = 0; k < 6; k++) game.addMono(I.rim(.6 + .05 * k, 400 + k), t + k * .15, .1); },
  snap: (t) => { game.addMono(I.thud(180, .04), t, .6); game.addMono(I.rim(2.0, 9), t, .45); const x = I.bell(1900, .2, 2.4, 2.7); game.addMono(x, t, .2); verb.addMono(x, t, .15); },
  rise: (t, v) => { mar(RISE[v % RISE.length], t, .4); game.addMono(I.pop(1300 + 120 * v, 50 + v), t, .3); },
  sparkle: (t) => { ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => { const x = I.musicBox(m(n)); game.addMono(x, t + i * .05, .13); verb.addMono(x, t + i * .05, .1); }); },
  lid: (t) => { game.addMono(I.thud(160, .05), t, .6); game.addMono(I.paperFwip(.8, 11), t, .2); },
  cheerhit: (t) => { ['F5', 'A5', 'C6', 'F6'].forEach((n, i) => mar(n, t + i * .05, .4)); game.addMono(CL, t + .2, .4); sfx(t + .1, 'ep05_laugh.wav', .06); },
  fanclick: (t) => { game.addMono(I.rim(2.2, 320), t, .45); game.addMono(I.woodTick(2.4), t + .01, .25); },
  fanrun: (t, d) => { for (let x = 0; x < d; x += .5) game.addMono(I.noiseSweep(.6, 220, 260, { q: .6, pink: true }), t + x, .05 * Math.min(1, x / .5) * Math.min(1, (d - x) / .6)); },
  turn: (t) => { game.addMono(I.thud(140, .05), t, .3); game.addMono(I.paperFwip(.6, 12), t, .12); },
  coin: (t, v) => { [0, .13].forEach((d, i) => { const c = I.ting(93 + i * 2, { gap: .06 }); game.addMono(c, t + d, .55); verb.addMono(c, t + d, .22); }); },
  levelup: (t) => { [['F4', 0], ['A4', .1], ['C5', .2], ['F5', .3]].forEach(([n, d]) => { const x = I.brassNote(m(n), .25, { stab: true }); game.addMono(x, t + d, .22); }); const x = I.brassNote(m('A5'), .8); game.addMono(x, t + .42, .2); verb.addMono(x, t + .42, .1); sfx(t + .4, 'sparkle.wav', .08); },
  // Heart mystery hint #1: one tiny digital blip under the logo's flicker (quiet; most will not notice it)
  blip: (t) => { for (let k = 0; k < 3; k++) game.addMono(I.pop(3200 + 400 * k, 500 + k), t + k * .03, .06); },
  term: (t) => { ['C6', 'E6', 'G6', 'C7'].forEach((n, i) => { const x = I.musicBox(m(n), { decay: 1.8 }); game.addMono(x, t + i * .1, .18); verb.addMono(x, t + i * .1, .18); }); game.addMono(I.noiseSweep(.35, 600, 2600, { q: 1.2 }), t - .1, .1); },
  paper: (t) => { game.addMono(I.paperFwip(.7, 9), t, .3); game.addMono(I.paperFwip(1, 10), t + .15, .2); },
  glow: (t, v) => { const x = I.musicBox(m(['F6', 'A6', 'C7'][v % 3]), { decay: 1.6 }); game.addMono(x, t, .24); verb.addMono(x, t, .2); mar(['F5', 'A5', 'C6'][v % 3], t, .28); },
  sting: (t) => { ['C5', 'F5', 'A5', 'C6', 'F6'].forEach((n, i) => mar(n, t + i * .075, .38)); game.addMono(CL, t + .38, .4); game.addMono(I.thud(90, .08), t + .38, .5); },
  drum: (t, v) => { game.addMono(I.tom(130 - 14 * v, .3, 7 + v), t, .9); game.addMono(K, t, .7); },
  blast: (t) => { for (const [n, g] of [['F4', .5], ['A4', .45], ['C5', .45], ['F5', .5], ['A5', .4]]) { const x = I.brassNote(m(n), .9); game.addMono(x, t, g * .5); verb.addMono(x, t, g * .2); }
    const c = I.crash(11), c2 = I.crash(12); game.addMono(c, t, .3); game.addMono(c2, t + .02, .18, .5); verb.addMono(c, t, .15); game.addMono(K, t, 1.0); game.addMono(I.thud(70, .14), t, .9); game.addMono(I.pop(1800, 131), t, .8);
    ['F5', 'A5', 'C6', 'F6', 'A6', 'C7'].forEach((n, i) => mar(n, t + i * .045, .5, { decay: .7 })); chordAt(t, ['F4', 'A4', 'C5', 'F5', 'A5'], .12, 3.0); },
  scratch: (t) => { game.addMono(I.scratch ? I.scratch(.35) : I.noiseSweep(.35, 2000, 300), t, .35); },
  clapper: (t) => { game.addMono(I.woodTick(.5), t, .9); game.addMono(I.thud(200, .03), t, .6); },
  // ---- P4 EP1
  whirr: (t, d) => { for (let x = 0; x < d; x += .09) game.addMono(I.rim(1.6 + .2 * Math.min(1, x / 1.2), 600 + Math.round(x * 50)), t + x, .07 * Math.min(1, x / .4)); game.addMono(I.noiseSweep(Math.max(.4, d), 700, 1800, { q: .9 }), t, .05); },
  thump: (t) => { game.addMono(I.thud(80, .16), t, .9); game.addMono(I.noiseSweep(.5, 800, 260, { q: .6, pink: true }), t, .16); },
  bonk: (t) => { game.addMono(I.tom(320, .08, 31), t, .4); game.addMono(I.woodTick(1.8), t, .2); },
  rustle: (t) => { for (let k = 0; k < 4; k++) game.addMono(I.paperFwip(1.2 + .2 * k, 70 + k), t + k * .12, .08); },
  pat: (t) => { game.addMono(I.thud(140, .05), t, .45); game.addMono(I.thud(140, .05), t + .22, .35); },
  roll: (t) => { for (let k = 0; k < 10; k++) game.addMono(I.rim(1.4 + .03 * k, 900 + k), t + k * .2, .06); const x = I.bell(2350, .15, 1.4, 2.0); game.addMono(x, t + .1, .08); },
  ropetie: (t) => { for (let k = 0; k < 3; k++) game.addMono(I.paperFwip(.8 + .2 * k, 140 + k), t + k * .15, .12); },
  lift: (t) => { game.addMono(I.thud(200, .04), t, .3); game.addMono(I.rim(1.0, 77), t + .05, .2); },
  ropehiss: (t) => { game.addMono(I.noiseSweep(1.2, 2200, 3400, { q: 2 }), t, .1); for (let k = 0; k < 8; k++) game.addMono(I.rim(2.2, 300 + k), t + k * .14, .05); },
  twitch: (t) => { game.addMono(I.rim(1.2, 51), t, .25); },
  zip: (t) => { game.addMono(I.noiseSweep(.35, 900, 5200, { q: 2.2, shape: (x) => x }), t, .3); },
  flopsoft: (t) => { game.addMono(I.thud(110, .08), t, .55); game.addMono(I.paperFwip(.6, 9), t, .2); },
  chainclick: (t, v) => { game.addMono(I.rim(v ? 2.4 : 2.0, 400 + Math.round(t * 10) % 50), t, v ? .09 : .13); },
  metalhum: (t) => { game.addMono(I.noiseSweep(2.5, 160, 260, { q: .6, pink: true }), t, .08); },
  clunk: (t, v) => { game.addMono(I.thud(v ? 140 : 110, .07), t, v ? .25 : .55); game.addMono(I.rim(.9, 12), t, v ? .1 : .3); verb.addMono(I.rim(.9, 12), t, .1); },
  freewheel: (t, d) => { for (let x = 0, g = 0; x < d; x += .055 + x * .03, g++) game.addMono(I.rim(2.6, 700 + g), t + x, .1 * Math.exp(-x / d * 1.5)); },
  warmchord: (t) => { chordAt(t, ['F4', 'A4', 'C5', 'F5'], .1, 2.4); },
  squeak: (t) => { game.addMono(I.noiseSweep(.25, 2400, 1800, { q: 3 }), t, .12); },
  sadnote: (t) => { const a = I.brassNote(m('F#3'), .9, { bright: .6 }); game.addMono(a, t, .24); verb.addMono(a, t, .1); },
  spanner: (t) => { game.addMono(I.rim(1.9, 81), t, .3); game.addMono(I.rim(2.3, 82), t + .07, .2); },
  bellting: (t) => { const a = I.bell(2350, .5, 1.4, 2.0), b = I.bell(3520, .3, 1.0, 2.0); game.addMono(a, t, .4); game.addMono(b, t, .12); verb.addMono(a, t, .2); },
  // Heart mystery hint #2: one tiny second "ting" an octave up with a digital edge (a short bit-crushed blip), quiet; most will not notice it
  hint: (t) => { const a = I.bell(4700, .18, 1.6, 2.0); for (let i = 0; i < a.length; i++) a[i] = Math.round(a[i] * 6) / 6; game.addMono(a, t, .07); game.addMono(I.pop(5200, 509), t + .02, .03); },
  softtick: (t) => { game.addMono(I.woodTick(1.3), t, .22); },
  go: (t) => { [['F5', 0], ['A5', .1], ['C6', .2]].forEach(([n, d]) => mar(n, t + d, .3)); },
  farbell: (t) => { const x = I.bell(2600, .2, 1.4, 2.0); amb.addMono(x, t, .03, .7); amb.addMono(x, t + .2, .025, .7); },
  jogstep: (t, v) => { game.addMono(I.thud(150, .03), t, .08 * (v || 1)); },
  heartbeat: (t) => { game.addMono(I.thud(55, .14), t, .32); game.addMono(I.thud(50, .1), t + .2, .22); },
  breathe: (t) => { game.addMono(I.noiseSweep(.7, 500, 1400, { q: .6, pink: true }), t, .06); },
  hop: (t, i) => { game.addMono(I.thud(170, .04), t, .3); game.addMono(I.paperFwip(.9, 200 + i), t, .06); },
  deskbell: (t) => { const a = I.bell(1975, .7, 1.4, 2.0), b = I.bell(2960, .45, 1.0, 2.0); game.addMono(a, t, .45); game.addMono(b, t, .18); verb.addMono(a, t, .25); },
  boing: (t) => { game.addMono(I.boing(), t, .5); },
});

// ---------- P4 EP1 v2 one-shots
const kazooNote = (midi, dur, wob = 0) => { const n = Math.round(dur * SR), x = new Float32Array(n); let ph = 0, lp = 0, bp1 = 0, bp2 = 0; const f0 = hz(midi);
  for (let i = 0; i < n; i++) { const u = i / n, vib = 1 + .012 * Math.sin(2 * Math.PI * 5.5 * i / SR) + wob * .06 * Math.sin(2 * Math.PI * 7 * i / SR) * u - wob * .08 * u * u; ph += f0 * vib / SR; const saw = 2 * (ph % 1) - 1;
    const buzz = Math.tanh(3 * saw + .4 * Math.sin(2 * Math.PI * ph * 3)); lp += .35 * (buzz - lp); const env = Math.min(1, i / (.02 * SR)) * Math.min(1, (n - i) / (.05 * SR)); x[i] = lp * env * .5; } return x; };
const kazoo = (t, g = .3) => { [[67, 0, .26, 0], [65, .28, .26, 0], [63, .56, .26, 0], [60, .84, .9, 1]].forEach(([n, d, l, w]) => { const x = kazooNote(n - 12, l, w); game.addMono(x, t + d, g); verb.addMono(x, t + d, g * .2); }); };
const brassChord = (t, notes, d, g) => notes.forEach((n, i) => { const x = I.brassNote(m(n), d, { seed: 120 + i }); game.addMono(x, t, g); verb.addMono(x, t, g * .3); });
// ---- PIGEONS (fix pass 6, teacher 27 Nov: "add sound effects of pigeon"), designed here (no pigeon in the series sfx library):
// coo-roo: a soft, hollow two-part call ("hoo ... ROO-oo"): a buzzy source (harmonics 1/n) shaped by an "oo" vowel (formants ~ 430 and
// 900 Hz), the pitch rising a little on the first part and sliding down on the second, the throaty pigeon trill (amplitude ~ 26 Hz), a
// breath of noise; wing-flap bursts: each beat a band-passed noise clap (fast attack, 40 ms decay) with a soft low thump, 8-12 beats a
// second per bird, birds overlapped with a little jitter; peck: the series' ep05_peck.wav, quiet. Deterministic (a seeded random).
let PRNG = 12345; const prand = () => ((PRNG = (PRNG * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
function cooRoo(pitch = 1) { const parts = [[0, .17, 188, 214], [.21, .46, 236, 178]], n = Math.round(.72 * SR), x = new Float32Array(n);
  for (const [t0, d, f0, f1] of parts) { const i0 = Math.round(t0 * SR), m_ = Math.round(d * SR); let ph = 0;
    for (let i = 0; i < m_; i++) { const u = i / m_, f = pitch * (f0 + (f1 - f0) * (u < .35 && f1 < f0 ? u * .3 : u)), env = Math.sin(Math.PI * Math.min(1, u * 1.15)) ** 1.6 * (1 + .35 * Math.sin(2 * Math.PI * 26 * i / SR)); ph += 2 * Math.PI * f / SR;
      let v = 0; for (let h = 1; h <= 9; h++) { const hf = h * f, w = (Math.exp(-(((hf - 430) / 210) ** 2)) + .45 * Math.exp(-(((hf - 900) / 280) ** 2))) / h; v += w * Math.sin(h * ph); }
      x[i0 + i] += env * (v + .04 * (prand() * 2 - 1)); } }
  let mx = 0; for (const v of x) mx = Math.max(mx, Math.abs(v)); for (let i = 0; i < n; i++) x[i] /= mx || 1; return x; }
function wingBeat() { const n = Math.round(.06 * SR), x = new Float32Array(n); let lo = 0, lo2 = 0;
  for (let i = 0; i < n; i++) { const e = i < .003 * SR ? i / (.003 * SR) : Math.exp(-(i - .003 * SR) / (.04 * SR)), w = prand() * 2 - 1; lo += .35 * (w - lo); lo2 += .04 * (lo - lo2); x[i] = e * ((lo - lo2) * 1.6 + .35 * Math.sin(2 * Math.PI * 120 * i / SR) * Math.exp(-i / (.02 * SR))); }
  return x; }
const wings = (t, d, birds = 1, g = .18, pan = 0) => { for (let b = 0; b < birds; b++) { const rate = 9 + 3 * prand(); let tt = t + .03 * b + .02 * prand(); while (tt < t + d) { game.addMono(wingBeat(), tt, g / Math.sqrt(birds) * (.6 + .4 * prand()) * (1 - .5 * (tt - t) / d), pan + (prand() - .5) * .5); tt += 1 / rate * (.85 + .3 * prand()); } } };
const pcoo = (t, g = .1, pitch = 1, pan = 0) => { const x = cooRoo(pitch); game.addMono(x, t, g, pan); verb.addMono(x, t, g * .15); };
const peck = (t, g = .05) => sfx(t, 'ep05_peck.wav', g);
// the series' low SAD TROMBONE (fix pass 6, teacher: "when the joke is out, put a funny low music tune instead"): ../kit/sad_trombone.js,
// four falling plunger-muted notes, the last one wobbling; v = its length (s), fitted to the pause it sits in
const { sadTrombone } = require('../kit/sad_trombone');
const trombone = (t, d = 2.0, g = .15) =>   /* about -6 to -9 dB under a buddy line (measured), in a pause */ { const x = sadTrombone(SR, d); game.addMono(x, t, g); verb.addMono(x, t, g * .25); };
const choir = (t, notes, d, g, syl = 'a') => notes.forEach((n, i) => { const v = I.voice(m(n), d, { syl, type: i % 2 ? 'alto' : 'tenor', seed: 140 + i, vib: .14 }); game.addMono(v, t, g); verb.addMono(v, t, g * .5); });
Object.assign(P, {
  actionsting: (t) => { [0, .25, .5].forEach((d, i) => game.addMono(I.tom(80 + 15 * i, .3, 60 + i), t + d, .55)); game.addMono(K, t, .7); brassChord(t + .52, ['F3', 'A3', 'C4', 'F4'], .55, .1); choir(t + .52, ['F3', 'C4', 'A4'], .9, .05); game.addMono(I.crash(12), t + .52, .1); },
  kazoo: (t) => kazoo(t, .3), kazoobwop: (t) => { const x = kazooNote(55, .22, 1); game.addMono(x, t, .28); },
  resolve: (t) => { brassChord(t, ['F3', 'A3', 'C4', 'F4', 'A4'], 1.6, .1); choir(t, ['F3', 'C4', 'A4', 'F5'], 1.8, .05); game.addMono(I.crash(14), t, .14); for (const n of ['F5', 'A5', 'C6']) { const x = I.musicBox(m(n)); game.addMono(x, t + .1, .12); verb.addMono(x, t + .1, .1); } },
  freeze: (t) => { game.addMono(I.thud(120, .05), t, .3); game.addMono(I.noiseSweep(.3, 4000, 1200, { q: 1 }), t, .06); },
  unfreeze: (t) => { game.addMono(I.noiseSweep(.35, 600, 2400, { q: 1.2 }), t - .1, .1); },
  ice: (t) => { for (let k = 0; k < 3; k++) { const a = I.bell(2600 + 400 * k, .12, 2.5, 2.7); game.addMono(a, t + k * .08, .14); } },
  dash: (t) => { sfx(t, 'ep05_run.wav', .16); game.addMono(I.noiseSweep(.5, 400, 2400, { q: 1.5 }), t, .1); },
  slurp: (t) => { sfx(t, 'ep06_slurp.wav', .16); },
  bloop: (t, v) => { game.addMono(I.pop(700 + 180 * (v || 0), 300 + (v || 0)), t, .4); mar(['C5', 'E5', 'G5'][(v || 0) % 3], t, .2); },
  brasshit: (t) => brassChord(t, ['F3', 'C4', 'F4'], .35, .12),
  clocktick: (t) => { [0, .3, .6].forEach((d) => game.addMono(I.woodTick(1.3), t + d, .22)); },
  whirrblip: (t) => { for (let x = 0; x < .5; x += .06) game.addMono(I.rim(1.8, 700 + Math.round(x * 50)), t + x, .05); },
  hmm: (t) => { game.addMono(I.woodTick(.7), t, .3); game.addMono(I.woodTick(.6), t + .18, .25); },
  shing: (t) => { const x = I.bell(3200, .4, 2.0, 2.4); game.addMono(x, t, .14); verb.addMono(x, t, .12); game.addMono(I.noiseSweep(.3, 3000, 7000, { q: 2 }), t, .05); },
  actionrise: (t) => { for (const [n, d] of [['C4', 0], ['E4', .5], ['G4', 1.0], ['C5', 1.5]]) game.addMono(I.strings(m(n), .7, { attack: .1, release: .3, seed: 9 }), t + d, .06); },
  brakesqueak: (t) => { game.addMono(I.noiseSweep(.3, 2600, 2000, { q: 4 }), t, .1); },
  sadtrombone: (t, v) => trombone(t, v || 2.0),
  pigeontakeoff: (t, v) => wings(t, .9, v || 5, .16), pigeonland: (t, v) => wings(t, .4, v || 1, .14), pigeonhop: (t, v) => wings(t, .25, v || 2, .09),
  pigeonkoo: (t, v) => { const x = cooRoo(v || 1.12); for (let i = 0; i < x.length; i++) x[i] = Math.tanh(1.8 * x[i]); game.addMono(x, t, .62); verb.addMono(x, t, .1); },   /* (fix pass 8, teacher: "make the pigeon 'koo' loud") the comic KOO-ROO, at about voice level */
  pigeoncoo: (t, v) => pcoo(t, .11, v || 1), pigeoncoo2: (t) => { pcoo(t, .1, 1.06, -.2); pcoo(t + .55, .09, .94, .2); },   /* coo: about -16 dB re a buddy line; wings about -13 */ pigeonpeck: (t) => peck(t, .06),
  flutter: (t) => { for (let k = 0; k < 14; k++) game.addMono(I.paperFwip(1.4 + .1 * (k % 3), 400 + k), t + k * .045, .07, (k % 2 ? .3 : -.3)); },
  coo: (t) => { for (const [d, f] of [[0, 300], [.22, 270]]) { const n = Math.round(.22 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += 2 * Math.PI * f * (1 - .15 * u) / SR; x[i] = Math.sin(ph) * Math.sin(Math.PI * u) * (1 + .5 * Math.sin(2 * Math.PI * 28 * i / SR)) * .3; } game.addMono(x, t + d, .2); } },
  yourturn: (t) => { mar('C6', t, .3); mar('G5', t + .1, .25); },
  sproing: (t) => { game.addMono(I.boing(), t, .45); game.addMono(I.rim(2.4, 77), t, .2); },
  chainheap: (t) => { for (let k = 0; k < 6; k++) game.addMono(I.rim(1.6 + .2 * (k % 3), 500 + k), t + k * .05, .12); game.addMono(I.thud(140, .05), t, .3); },
  actionrev: (t) => { for (let k = 0; k < 8; k++) game.addMono(I.tom(90 + 6 * k, .12, 200 + k), t + k * .16, .25); game.addMono(I.strings(m('F3'), 2.4, { attack: 1.2, release: .3, seed: 3 }), t, .05); kazoo(t + 2.6, .2); },
  squelch: (t) => { sfx(t, 'ep06_squish.wav', .1); },
  squelchslow: (t) => { sfx(t, 'ep07_squish.wav', .1); game.addMono(I.thud(60, .3), t, .3); },
  overtake: (t) => { brassChord(t, ['F3', 'A3', 'C4', 'F4'], 1.4, .1); brassChord(t + .5, ['Bb3', 'D4', 'F4', 'Bb4'], 1.2, .1); game.addMono(I.timpani(41, { decay: 1.2 }), t, .5); game.addMono(I.crash(15), t + .5, .1); },
  cello: (t) => { const x = I.strings(m('C2'), 2.2, { attack: .3, release: .8, bright: .6, seed: 5 }); game.addMono(x, t, .14); verb.addMono(x, t, .08); },
  creak: (t) => { game.addMono(I.noiseSweep(.6, 300, 180, { q: 6 }), t, .08); },
  clang: (t) => { const a = I.bell(780, .4, 3.1, 3.4), b = I.bell(1240, .3, 2.6, 2.9); game.addMono(a, t, .3); game.addMono(b, t, .2); game.addMono(I.thud(160, .05), t, .3); },
  click: (t) => { game.addMono(I.rim(2.6, 33), t, .4); },
  standdown: (t) => { game.addMono(I.rim(1.6, 34), t, .2); },
  whooshbig: (t) => { game.addMono(I.noiseSweep(.8, 300, 3600, { q: 1.2 }), t - .3, .3); game.addMono(I.subBoom(.8, 60, 40), t, .3); },
  rollrumble: (t) => { game.addMono(I.noiseSweep(.65, 140, 180, { q: .6, pink: true }), t, .05); for (let k = 0; k < 3; k++) game.addMono(I.rim(2.8, 900 + k), t + k * .2, .05); },
  clatter: (t) => { sfx(t, 'ep03_clatter.wav', .3); for (let k = 0; k < 5; k++) game.addMono(I.thud(180 + 30 * k, .04), t + k * .07, .3); },
  runstep: (t) => { game.addMono(I.thud(150, .03), t, .09); },
  castors: (t) => { sfx(t, 'ep03_roll.wav', .25); for (let k = 0; k < 10; k++) game.addMono(I.rim(2.2, 1000 + k), t + k * .07, .06); },
  bonk2: (t) => { game.addMono(I.tom(200, .1, 41), t, .6); game.addMono(I.thud(110, .1), t, .7); game.addMono(I.rim(1.2, 42), t, .3); },
  splash: (t) => { sfx(t, 'splash.wav', .35); for (let k = 0; k < 8; k++) { const a = I.bell(2400 + 300 * (k % 4), .1, 2.5, 2.7); game.addMono(a, t + .05 + k * .06, .1); } game.addMono(I.thud(90, .14), t, .6); },
  brrr: (t) => { for (let k = 0; k < 16; k++) game.addMono(I.woodTick(1.9 + .1 * (k % 2)), t + k * .045, .1); },
  trailerboom: (t) => { game.addMono(I.subBoom(2.4, 55, 30), t, .8); brassChord(t, ['F2', 'C3', 'F3'], 1.8, .12); game.addMono(I.crash(17), t, .1); verb.addMono(I.thud(50, .4), t, .4); },
  riser: (t) => { sfx(t, 'riser.wav', .14); },
  needleskip: (t) => { game.addMono(I.scratch(.18), t, .3); },
  whistle: (t) => { game.addMono(I.whistle(.4), t, .35); },
  bellring2: (t) => { const x = I.bell(2350, .4, 1.4, 2.0); game.addMono(x, t, .16, .4); game.addMono(x, t + .2, .14, .4); verb.addMono(x, t, .08); },
  ribbon: (t) => { game.addMono(I.paperFwip(1.6, 55), t, .25); game.addMono(I.noiseSweep(.3, 2000, 900, { q: 1 }), t, .08); },
  toot: (t) => { const n = Math.round(.2 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += hz(46 - 2 * u) / SR; const sq = Math.tanh(4 * Math.sin(2 * Math.PI * ph)); x[i] = sq * Math.sin(Math.PI * Math.min(1, u * 1.4)) * .4 * (1 - .4 * u); } game.addMono(x, t, .34); },
  tok: (t) => { game.addMono(I.woodTick(.9), t, .45); },
  seesaw: (t) => { game.addMono(I.thud(120, .08), t + .5, .4); game.addMono(I.noiseSweep(.5, 280, 200, { q: 5 }), t, .06); },
  tadaa: (t) => { brassChord(t, ['F4', 'A4', 'C5'], .16, .08); brassChord(t + .18, ['F4', 'A4', 'C5', 'F5'], .5, .09); },
  penTick: (t) => { game.addMono(I.scribble ? I.scribble(.25) : I.paperFwip(1.8, 7), t, .2); game.addMono(I.woodTick(2.0), t + .25, .15); },
  pentap: (t) => { game.addMono(I.woodTick(1.6), t, .25); game.addMono(I.woodTick(1.6), t + .2, .22); },
  whiff: (t) => { game.addMono(I.noiseSweep(.22, 1800, 700, { q: 1.2 }), t, .14); },
  ooh: (t) => { choir(t, ['C4', 'E4', 'G4'], 1.2, .05, 'o'); },
  leaves: (t) => { for (let k = 0; k < 6; k++) game.addMono(I.paperFwip(1.0 + .1 * k, 600 + k), t + k * .12, .05); },
  drumroll: (t) => { for (let k = 0; k < 22; k++) game.addMono(I.snare({ decay: .08, seed: 70 + k }), t + k * .055, .1 + .006 * k); },
  fanfare: (t) => { [['C4', 0, .2], ['F4', .2, .2], ['A4', .4, .2], ['C5', .6, 1.0]].forEach(([n, d, l]) => brassChord(t + d, [n], l, .14)); brassChord(t + .6, ['F3', 'A3', 'C4'], 1.0, .07); game.addMono(I.crash(19), t + .6, .12); game.addMono(I.timpani(41, { decay: 1 }), t + .6, .5); },
  confetti: (t) => { for (let k = 0; k < 8; k++) game.addMono(I.pop(1800 + 200 * k, 700 + k), t + k * .03, .14); sfx(t, 'sparkle.wav', .08); },
  clap: (t) => { game.addMono(CL, t, .9); game.addMono(I.thud(200, .03), t, .5); sfx(t, 'sparkle.wav', .1); },
  laughter: (t) => { sfx(t, 'ep05_laugh.wav', .14); },
  stingcut: (t) => { game.addMono(I.scratch(.15), t, .25); },
});
// ---------- P4 EP2 one-shots (27 Nov 2026), all synthesized here (nothing sampled but the series' own sfx library files)
const sawTone = (f0, dur, { f1 = f0, vib = 0, drive = 2, lp = .3, env = [.01, .05] } = {}) => { const n = Math.round(dur * SR), x = new Float32Array(n); let ph = 0, l = 0;
  for (let i = 0; i < n; i++) { const u = i / n, f = (f0 + (f1 - f0) * u) * (1 + vib * Math.sin(2 * Math.PI * 6 * i / SR)); ph += f / SR; const v = Math.tanh(drive * (2 * (ph % 1) - 1)); l += lp * (v - l);
    x[i] = l * Math.min(1, i / (env[0] * SR)) * Math.min(1, (n - i) / (env[1] * SR)); } return x; };
const sqTone = (f0, dur, { f1 = f0, duty = .5, g = 1 } = {}) => { const n = Math.round(dur * SR), x = new Float32Array(n); let ph = 0;
  for (let i = 0; i < n; i++) { const u = i / n, f = f0 + (f1 - f0) * u; ph += f / SR; x[i] = ((ph % 1) < duty ? 1 : -1) * .5 * g * Math.min(1, i / (.004 * SR)) * Math.min(1, (n - i) / (.02 * SR)); } return x; };
const sineTone = (f0, dur, f1 = f0) => { const n = Math.round(dur * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += 2 * Math.PI * (f0 + (f1 - f0) * u) / SR; x[i] = Math.sin(ph) * Math.min(1, i / (.005 * SR)) * Math.min(1, (n - i) / (.03 * SR)); } return x; };
const lowpassArr = (x, a) => { let l = 0; for (let i = 0; i < x.length; i++) { l += a * (x[i] - l); x[i] = l; } return x; };
// GLITCH's pompous fanfare (2 bars): a square-wave "trumpet" over a march snare, the last note a little out of tune
const glitchFan = (t, short = false) => { const notes = short ? [['G4', 0, .22], ['C5', .26, .55, -.35]] : [['C5', 0, .2], ['C5', .24, .1], ['E5', .38, .2], ['G5', .62, .35], ['E5', 1.07, .2], ['G5', 1.3, .2], ['C6', 1.55, .9, -.45]];
  for (const [n, d, l, off = 0] of notes) { const f = 440 * 2 ** ((m(n) + off - 69) / 12), x = lowpassArr(sqTone(f, l, { duty: .3 }), .35); game.addMono(x, t + d, .16); verb.addMono(x, t + d, .05); }
  if (!short) for (let k = 0; k < 8; k++) game.addMono(I.snare({ decay: .07, seed: 300 + k }), t + k * BEAT / 2, k % 2 ? .08 : .14); };
Object.assign(P, {
  sigh: (t) => { game.addMono(I.noiseSweep(.7, 900, 300, { q: .6, pink: true }), t, .05); },
  glug: (t, v) => { const x = sineTone(180 + 30 * ((v || 0) % 3), .14, 420 + 40 * ((v || 0) % 2)); game.addMono(x, t, .3); game.addMono(I.pop(500 + 50 * (v || 0), 400 + (v || 0)), t + .05, .12); },
  pizzrise: (t) => { ['C4', 'D4', 'E4', 'F4', 'G4', 'A4'].forEach((n, i) => { const x = I.pluck(m(n), { decay: .18 }); game.addMono(x, t + i * .27, .14); }); },
  cricket: (t) => { for (let k = 0; k < 3; k++) game.addMono(sineTone(4300, .05), t + k * .09, .06); },
  skid: (t) => { game.addMono(I.noiseSweep(.35, 2600, 1400, { q: 3 }), t, .12); },
  heronote: (t) => { const x = I.brassNote(m('C5'), .5); game.addMono(x, t, .12); verb.addMono(x, t, .06); },
  // the wet rude noise from the soggy soil (the series toot made wetter and longer): a low buzz with a 22 Hz flutter, a bubbly noise
  tummy: (t) => { for (const [d, f, L] of [[0, 96, .34], [.3, 80, .3], [.58, 110, .5]]) { const x = sawTone(f, L, { f1: f * .78, vib: .3, drive: 3, lp: .1, env: [.03, .08] }); game.addMono(x, t + d, .55); } },   // P4 EP5: Momo's tummy (GRRRUMBLE!)
  pffrt: (t) => { const n = Math.round(.75 * SR), x = new Float32Array(n); let ph = 0, l = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += (58 - 18 * u) / SR; const sq = Math.tanh(5 * Math.sin(2 * Math.PI * ph));
      const fl = .55 + .45 * Math.sin(2 * Math.PI * 22 * i / SR + 3 * Math.sin(2 * Math.PI * 3 * i / SR)); l += .2 * ((prand() * 2 - 1) - l); x[i] = (sq * .8 + l * 1.6) * fl * Math.min(1, u * 12) * Math.min(1, (1 - u) * 5); }
    game.addMono(x, t, .42); for (let k = 0; k < 4; k++) game.addMono(I.pop(260 + 40 * k, 900 + k), t + .1 + k * .14, .1); },
  whum: (t) => { game.addMono(I.noiseSweep(.5, 200, 700, { q: .8, pink: true }), t, .1); game.addMono(sineTone(140, .4, 220), t, .06); },
  bubble: (t) => { game.addMono(I.pop(180, 77), t, .2); game.addMono(I.pop(220, 78), t + .18, .14); },
  beepboop: (t) => { game.addMono(sqTone(880, .12, { duty: .5 }), t, .18); game.addMono(sqTone(620, .16, { duty: .5 }), t + .16, .18); },
  servo: (t) => { game.addMono(I.noiseSweep(.35, 400, 1100, { q: 4 }), t, .07); game.addMono(sawTone(220, .35, { f1: 330, lp: .15 }), t, .04); },
  smugding: (t) => { const x = sqTone(1320, .18, { duty: .25 }); game.addMono(lowpassArr(x, .4), t, .12); },
  scanner: (t) => { game.addMono(sineTone(600, .9, 1400), t, .07); game.addMono(I.noiseSweep(.9, 1200, 3000, { q: 3 }), t, .04); },
  beep: (t) => { game.addMono(sineTone(1250, .09), t, .14); },
  bzzt: (t) => { const x = sawTone(110, .45, { f1: 90, vib: .05, drive: 4, lp: .6 }); for (let i = 0; i < x.length; i++) x[i] *= (prand() > .2 ? 1 : .2); game.addMono(x, t, .4); game.addMono(I.noiseSweep(.3, 3000, 1500, { q: 1 }), t, .12); for (let k = 0; k < 5; k++) game.addMono(I.pop(3000 + 300 * k, 950 + k), t + .05 + k * .07, .12); },
  fallbeep: (t) => { game.addMono(sineTone(1000, .5, 260), t, .12); },
  upgrade: (t) => { ['C5', 'E5', 'G5', 'C6', 'E6'].forEach((n, i) => { const x = I.musicBox(m(n), { decay: 1.2 }); game.addMono(x, t + i * .07, .16); verb.addMono(x, t + i * .07, .12); }); },
  lowhum: (t) => { game.addMono(sineTone(68, .7), t, .05); },
  screenfold: (t) => { game.addMono(I.woodTick(.8), t, .3); game.addMono(I.thud(150, .05), t + .05, .3); game.addMono(I.paperFwip(.8, 31), t + .02, .12); },
  drill: (t) => { const x = sawTone(190, .5, { vib: .04, drive: 3, lp: .5 }); game.addMono(x, t, .28); game.addMono(I.noiseSweep(.5, 2400, 2600, { q: 2 }), t, .05); },
  snip: (t) => { [0, .2].forEach((d) => { game.addMono(I.rim(2.6, 610 + d * 10), t + d, .3); game.addMono(I.rim(3.1, 611 + d * 10), t + d + .03, .2); }); },
  splashsmall: (t) => { sfx(t, 'splash.wav', .16); },
  flump: (t) => { game.addMono(I.thud(70, .16), t, .7); game.addMono(I.noiseSweep(.45, 700, 200, { q: .6, pink: true }), t, .12); },
  trickle: (t) => { game.addMono(I.noiseSweep(2.4, 600, 900, { q: .7, pink: true }), t, .03); for (let k = 0; k < 8; k++) { const x = I.bell(1800 + 200 * (k % 3), .05, 1.4, 1.6); wonder.addMono(x, t + k * .3, .03); } },
  gloop: (t) => { game.addMono(I.pop(240, 88), t, .25); game.addMono(I.thud(110, .06), t + .03, .2); },
  marker: (t) => { game.addMono(I.noiseSweep(.28, 2200, 3200, { q: 5 }), t, .07); },
  noirtease: (t) => { for (let k = 0; k < 8; k++) game.addMono(I.snare({ decay: .05, snap: .3, tone: .2, seed: 400 + k }), t + k * BEAT, k % 2 ? .05 : .025);
    ['D2', 'F2', 'G2', 'A2', 'D2', 'C2', 'A1', 'D2'].forEach((n, k) => { const x = I.bass(m(n), BEAT * .9); game.addMono(x, t + k * BEAT, .12); });
    [['A4', 0, .5], ['C5', BEAT * 2, .4], ['A4', BEAT * 4, 1.2]].forEach(([n, d, l]) => { const x = lowpassArr(I.brassNote(m(n), l, { bright: .4 }), .25); game.addMono(x, t + d, .1); verb.addMono(x, t + d, .05); }); },
  glitchfan: (t) => glitchFan(t), glitchfan2: (t) => glitchFan(t, true),
  chargerhum: (t, d) => { game.addMono(sineTone(100, d || .6), t, .025); game.addMono(sineTone(200, d || .6), t, .01); },
  // GLITCH's stutter (1.0 s, his signature): bit-crushed clicks, a "k-k-k-tsch", a 60 ms dropout (silence) in the middle
  gstutter: (t) => { for (let k = 0; k < 12; k++) { if (k === 6) continue; const x = sqTone(300 + 900 * ((k * 7) % 5) / 5, .045, { duty: .5 }); for (let i = 0; i < x.length; i++) x[i] = Math.round(x[i] * 4) / 4; game.addMono(x, t + k * .075, .18); }
    const ts = I.noiseSweep(.22, 5000, 2500, { q: .8 }); for (let i = 0; i < ts.length; i++) ts[i] = Math.round(ts[i] * 6) / 6; game.addMono(ts, t + .78, .12); },
});
// P4 EP3 one-shots: the tape (a long rip SKRRRITCH; a short strip SKRITCH), the leafy FLOP, the swatch "boop", the ruler "clack", the
// folder SLAP, a leaf fluttering down, the noir title "dun-dun" (a muted trumpet), the cap's soft "flump", the big CASE CLOSED thump
Object.assign(P, {
  dingdong: (t) => { for (const [d, f, g] of [[0, 1975, .5], [.34, 1480, .55]]) { const x = I.bell(f, .8, 1.4, 2.0); game.addMono(x, t + d, g); verb.addMono(x, t + d, .22); } mar('F5', t, .25); mar('C5', t + .34, .25); },   // P4 EP4: the title's 'ding-dong'
  taperip: (t) => { const n = Math.round(.9 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n, f = 38 + 20 * Math.sin(u * 9); ph += f / SR; const pulse = (ph % 1) < .35 ? 1 : .15; x[i] = (Math.random() * 2 - 1) * pulse * Math.min(1, u * 30) * (1 - u) ** .6; } game.addMono(lowpassArr2(x, .45), t, .5); game.addMono(I.noiseSweep(.9, 3000, 1800, { q: 1.5 }), t, .06); },
  tapestrip: (t) => { const n = Math.round(.32 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n; ph += 55 / SR; x[i] = (Math.random() * 2 - 1) * ((ph % 1) < .4 ? 1 : .2) * (1 - u); } game.addMono(lowpassArr2(x, .5), t, .5); },
  leafflop: (t) => { game.addMono(I.noiseSweep(.35, 1800, 400, { q: .8, pink: true }), t, .4); game.addMono(I.thud(90, .09), t + .22, .7); game.addMono(I.paperFwip(.6, 77), t + .2, .3); },
  boop: (t, v) => { const x = I.marimba(m('A4'), { thock: .2 }); game.addMono(x, t, .3); },
  clack: (t) => { game.addMono(I.woodTick(1.3), t, .5); game.addMono(I.rim(2.2, 650), t + .01, .2); },
  folderslap: (t) => { game.addMono(I.thud(130, .06), t, .9); game.addMono(I.paperFwip(1.4, 88), t, .3); game.addMono(CL, t, .4); },
  leafflutter: (t) => { for (let k = 0; k < 5; k++) game.addMono(I.paperFwip(1.6 + .3 * k, 90 + k), t + k * .17, .07); },
  dundun: (t) => { [['A3', 0, .35], ['D3', .42, .9]].forEach(([n, d, l]) => { const x = lowpassArr2(I.brassNote(m(n), l, { bright: .4 }), .25); game.addMono(x, t + d, .28); verb.addMono(x, t + d, .12); }); game.addMono(I.snare({ decay: .1, snap: .3, tone: .3, seed: 77 }), t + .42, .2); },
  capflump: (t) => { game.addMono(I.thud(140, .05), t, .45); game.addMono(I.paperFwip(.7, 66), t, .15); },
  thunder: (t) => { game.addMono(I.subBoom(2.6, 70, 28), t, .9); game.addMono(I.noiseSweep(2.2, 900, 120, { q: .5, pink: true }), t, .5); game.addMono(I.noiseSweep(.25, 4000, 1500, { q: .8 }), t, .35); verb.addMono(I.thud(60, .5), t + .1, .5); },
  siren: (t) => { const n = Math.round(3.4 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / SR, f = (Math.floor(u / .55) % 2) ? 660 : 880; ph += 2 * Math.PI * f / SR; const fade = Math.min(1, u / .2) * Math.max(0, 1 - Math.max(0, u - 1.2) / 2.2); x[i] = (Math.sin(ph) + .3 * Math.sin(2 * ph)) * .5 * fade; } game.addMono(x, t, .2, .3); verb.addMono(x, t, .12); },
  hiss: (t) => { game.addMono(I.noiseSweep(1.6, 5200, 3600, { q: .6 }), t, .14); },
  buzz: (t, v) => { const d = v || 1.2, n = Math.round(d * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n, f = 520 + 60 * Math.sin(u * 40) + 180 * u; ph += 2 * Math.PI * f / SR; x[i] = (Math.sin(ph) > 0 ? .5 : -.5) * Math.sin(Math.PI * u) * (.7 + .3 * Math.sin(u * 300)); } game.addMono(lowpassArr2(x, .35), t, .12); },
  crackbig: (t) => { game.addMono(I.thud(140, .08), t, .9); game.addMono(I.rim(1.2, 5), t, .6); game.addMono(I.noiseSweep(.5, 2600, 500, { q: 1.2 }), t + .02, .4); game.addMono(I.rim(.9, 7), t + .16, .4); },
  collapse: (t) => { game.addMono(I.subBoom(2.0, 80, 30), t, .9); for (let k = 0; k < 9; k++) game.addMono(I.thud(90 + 20 * (k % 4), .12), t + k * .17, .5 * (1 - k / 12)); game.addMono(I.noiseSweep(2.4, 1800, 200, { q: .5, pink: true }), t, .5); game.addMono(I.crash(31), t + .05, .12); },
  waterroar: (t, v) => { game.addMono(I.noiseSweep(Math.max(.6, v || 2.5), 500, 900, { q: .5, pink: true }), t, .42); game.addMono(I.noiseSweep(Math.max(.6, v || 2.5), 1800, 2600, { q: .6 }), t, .1); },
  gulp: (t) => { game.addMono(sineTone(150, .22, 60), t, .7); game.addMono(I.pop(300, 271), t + .12, .3); game.addMono(I.noiseSweep(.5, 900, 300, { q: .8, pink: true }), t - .4, .25); },
  dripp: (t, v) => { const x = I.bell(1500 - 200 * (v || 0), .12, 1.3, 1.7); game.addMono(x, t, .22); verb.addMono(x, t, .25); },
  // S1 EP7: an emergency whistle (three shrill blasts, far off), the radio's crackle, Momo's snort
  emwhistle: (t, v) => { const g = v || 1; for (let k = 0; k < 3; k++) { const n = Math.round(.26 * SR), x = new Float32Array(n); let ph = 0; for (let i = 0; i < n; i++) { const u = i / n, f = 2850 + 140 * Math.sin(u * 190); ph += 2 * Math.PI * f / SR; x[i] = Math.sin(ph) * Math.min(1, u * 14, (1 - u) * 8) * .6; } game.addMono(x, t + k * .34, .16 * g, -.3); verb.addMono(x, t + k * .34, .14 * g); } },
  radiocrackle: (t, v) => { const d = v || .5, n = Math.round(d * SR), x = new Float32Array(n); let q = 0; for (let i = 0; i < n; i++) { if (i % 90 === 0) q = Math.random() < .45 ? 1 : .15; x[i] = (Math.random() * 2 - 1) * q * Math.min(1, i / 400, (n - i) / 900); } game.addMono(x, t, .16); },
  snort: (t) => { game.addMono(I.noiseSweep(.16, 900, 1700, { q: 1.4, pink: true }), t, .2); game.addMono(I.noiseSweep(.12, 1100, 700, { q: 1.2, pink: true }), t + .2, .14); },
  bigstamp: (t) => { game.addMono(I.thud(60, .16), t, 1.0); game.addMono(I.thwack ? I.thwack() : I.thud(120, .05), t, .3); game.addMono(I.crash(21), t + .02, .1); },
});
// HUMOUR SFX LOUD (teacher, 27 Nov 2026: "Just make the sound effects for humour louder. Dont be shy."): the comic events (../kit/humour_sfx.js
// HUMOUR) are drawn on their own, each set 3 dB above the dialogue around it, on their own bus (ducked under the voice, peak-limited); the
// beds duck under it. Every other event goes to the sfx bus as before.
const HS = require('../kit/humour_sfx'); for (const k of ['glug', 'pffrt', 'bzzt', 'beepboop', 'drill', 'snip', 'splashsmall', 'flump', 'skid', 'cricket', 'smugding', 'taperip', 'tapestrip', 'leafflop', 'folderslap', 'tummy']) HS.HUMOUR.add(k);   /* P4 EP2: the new comic cues (loud, +3 dB over the dialogue, never on a word) */ const QUIET = process.env.HUMOUR_OLD === '1';
Object.assign(P, require('../transitions_sfx')(I, { SR, game: () => game, verb, m }));   // the SHRINK / POP! transition kit's sounds (../TRANSITIONS.md)
let miss = new Set(); C.ev.forEach((e, i) => { if (!QUIET && HS.HUMOUR.has(e.k)) return; if (P[e.k]) P[e.k](e.t, e.v, i); else miss.add(e.k); }); if (miss.size) console.log('no sound for', [...miss]);
const GAME0 = game; const HUM = QUIET ? null : HS.render(C.ev, P, HS.HUMOUR, { setBus: (b) => { game = b || GAME0; }, makeBus: bus, N, SR, voice, voiceGain: 2.3, sfxGain: .75,
  lines: TL.order.filter((id) => TL.lines[id].who !== 'chant').map((id) => ({ t: TL.lines[id].t, end: TL.lines[id].end })) });
if (HUM) { MIX.duck([HUM.bus], voice, { depth: HUM.D.DUCK_UNDER_VOICE, release: .2 }); HS.limit(HUM.bus, HUM.D.LIMIT / .75, SR);
  if (process.env.HUMOUR_REPORT) fs.writeFileSync(path.join(__dirname, 'out', 'humour_report.json'), JSON.stringify(HUM.report, null, 1)); console.log('humour events', HUM.report.length); }
// ---------- mix: the music ducks under every voice line; the ambience and the journey pad duck a little
const music = []; for (const bd of Object.values(beds)) music.push(...Object.values(bd).filter((x) => x.used));
MIX.duck(music, voice, { depth: .62, release: .3 }); MIX.duck([amb], voice, { depth: .4, release: .3 }); MIX.duck([wonder], voice, { depth: .35, release: .5 }); MIX.duck([game], voice, { depth: .25, release: .2 });
MIX.duck([calm], voice, { depth: .4, release: .3 });
if (HUM) MIX.duck([...music, amb, wonder, calm, game], HUM.bus, { depth: HUM.D.BED_DUCK, release: .25 });   // the beds make room for a gag
// S1 EP6 QA round 1: C.duck = [[a, b, dB]]: the beds and the sound effects drop by dB over a stretch of speech (0.15 s ramps)
for (const [a, b, db] of (C.duck || [])) { const g = Math.pow(10, -db / 20), r = .15; for (const bs of [...music, amb, wonder, calm, game, ...(HUM ? [HUM.bus] : [])]) { const i0 = Math.max(0, Math.round((a - r) * SR)), i1 = Math.min(bs.n, Math.round((b + r) * SR));
  for (let i = i0; i < i1; i++) { const u = i / SR, k = u < a ? (u - (a - r)) / r : u > b ? 1 - (u - b) / r : 1, gg = 1 + (g - 1) * k; bs.L[i] *= gg; bs.R[i] *= gg; } } }
const stems = { amb, wonder, game, voice, calm, verb: reverb(verb, { room: .7, damp: .4 }) }; const GAIN = { amb: 2.0, wonder: .85, game: .75, voice: 2.3, calm: 1.5, verb: .9 };
if (HUM) { stems.humour = HUM.bus; GAIN.humour = .75; }
const BG = { drums: .5, bass: .55, keys: 1.6, lead: .9, pad: 1.4, brass: 1.0 };
for (const [name, bd] of Object.entries(beds)) for (const [k, x] of Object.entries(bd)) { if (!x.used) continue; stems[name + '_' + k] = x; GAIN[name + '_' + k] = BG[k] * (name === 'lite' ? .9 : name === 'tense' ? 1.5 : name === 'action' ? 1.15 : name === 'noir' ? 1.1 : 1); }
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? path.join(__dirname, "out", "stems") : null }); MIX.highpass(mix, 30);
// GLITCH's final sting (script 7:53.7): TRUE SILENCE (every bus at zero) for 1.8 s before his line, and silence over the black end card:
// both spans hard-muted in the mix (10 ms ramps), so no reverb tail or bed leaks in
{ const Mk = TL.marks, Z = TL.lines.z1301 || TL.lines.z1201; if (Mk.silence !== undefined && Z) for (const [a, b] of [[Mk.silence, Z.t - .01], [Mk.black, C.END + 1]]) { const chans = mix.L ? [mix.L, mix.R] : [mix]; for (const ch of chans) { const i0 = Math.round(a * SR), i1 = Math.min(ch.length, Math.round(b * SR)), r = Math.round(.01 * SR);
  for (let i = Math.max(0, i0 - r); i < i1; i++) ch[i] *= i < i0 ? (i0 - i) / r : 0; } } }
MIX.fadeOut(mix, C.END - .45, C.END - .05);   // P4 EP2: GLITCH's line ends .5 s before the end (silence over black): the fade must not touch it
const M = MIX.master(mix, .8, HUM ? .66 : .78, { lufs: -16 });   // (P4 EP3: the true peak after AAC is kept <= -2 dBTP by a 15 kHz low-pass at the mux, finish.sh: the new tape and stamp sounds' top end overshot in the AAC encoder)   // (humour loud: the punchier sfx transients overshoot more after AAC: ceiling .66 keeps <= -1.5 dBTP)   // ceiling .78: true peak <= -1.5 dBTP after AAC (it measured -1.2 with .84)
fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); MIX.writeWav(path.join(__dirname, 'out', `mix_p${PART}.wav`), mix);
console.log(`wrote out/mix_p${PART}.wav (${DUR.toFixed(2)} s${M && M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS` : ''})`);
