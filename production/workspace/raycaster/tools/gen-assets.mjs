// Generates every runtime asset (maps, sprite sheets, audio patches, manifest) into assets/.
// Nothing here ships in the core bundle. Run: node tools/gen-assets.mjs
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = (f, data) => { const p = path.join(root, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); console.log('wrote', f, data.length, 'bytes'); };

// ---------- minimal PNG encoder (RGBA8, no dependencies) ----------
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(zlib.crc32(td) >>> 0);
  return Buffer.concat([len, td, crc]);
};
export const encodePNG = (w, h, rgba) => {
  const hdr = Buffer.alloc(13); hdr.writeUInt32BE(w, 0); hdr.writeUInt32BE(h, 4); hdr[8] = 8; hdr[9] = 6;
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) Buffer.from(rgba.buffer, y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', hdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
};

// ---------- tiny pixel-art canvas ----------
const S = 32;
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const mul = (c, k) => c.map(v => Math.max(0, Math.min(255, Math.round(v * k))));
const sheet = (cols, rows) => {
  const w = cols * S, h = rows * S, d = new Uint8Array(w * h * 4);
  let ox = 0, oy = 0;
  const s = {
    w, h, d, cols, rows,
    tile(i) { ox = (i % cols) * S; oy = (i / cols | 0) * S; return s; },
    px(x, y, c) { x = Math.round(x); y = Math.round(y); if (x < 0 || y < 0 || x >= S || y >= S) return; const o = ((oy + y) * w + ox + x) * 4; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = 255; },
    get(x, y) { if (x < 0 || y < 0 || x >= S || y >= S) return 0; return d[((oy + y) * w + ox + x) * 4 + 3]; },
    rect(x, y, rw, rh, c) { for (let j = 0; j < rh; j++) for (let i = 0; i < rw; i++) s.px(x + i, y + j, c); },
    ell(cx, cy, rx, ry, c) { for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) if ((x * x) / (rx * rx) + (y * y) / (ry * ry) <= 1.02) s.px(cx + x, cy + y, c); },
    line(x0, y0, x1, y1, c) { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); for (let i = 0; i <= n; i++) s.px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c); },
    outline(c) { const add = []; for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (!s.get(x, y) && (s.get(x - 1, y) || s.get(x + 1, y) || s.get(x, y - 1) || s.get(x, y + 1))) add.push([x, y]); add.forEach(p => s.px(p[0], p[1], c)); },
    noise(amt) { for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const o = ((oy + y) * w + ox + x) * 4, k = 1 + (rnd() - .5) * amt; for (let i = 0; i < 3; i++) d[o + i] = Math.max(0, Math.min(255, d[o + i] * k)); } },
  };
  return s;
};

// ---------- wall textures: 4 opaque 32x32 tiles ----------
const INK = [10, 12, 28];
const walls = sheet(4, 1);
{ // 0: navy panel with a cyan light seam
  const w = walls.tile(0), base = [24, 32, 66];
  w.rect(0, 0, 32, 32, base);
  for (const x of [0, 16]) { w.rect(x, 0, 1, 32, INK); w.rect(x + 1, 0, 1, 32, mul(base, 1.35)); }
  w.rect(0, 0, 32, 1, INK); w.rect(0, 31, 32, 1, INK); w.rect(0, 1, 32, 1, mul(base, 1.3));
  w.noise(.18);
  w.rect(0, 13, 32, 1, [30, 90, 130]); w.rect(0, 14, 32, 2, [90, 230, 255]); w.rect(0, 16, 32, 1, [30, 90, 130]);
  for (const x of [4, 12, 20, 28]) for (const y of [5, 26]) { w.px(x, y, [120, 140, 180]); w.px(x, y + 1, INK); }
}
{ // 1: ribbed wall with a magenta neon band
  const w = walls.tile(1), base = [38, 22, 60];
  w.rect(0, 0, 32, 32, base);
  for (let x = 0; x < 32; x += 8) { w.rect(x, 0, 1, 32, INK); w.rect(x + 1, 0, 2, 32, mul(base, 1.3)); w.rect(x + 7, 0, 1, 32, mul(base, .7)); }
  w.noise(.15);
  const glow = [[70, 22, 80], [150, 40, 140], [255, 80, 210], [255, 190, 240], [255, 80, 210], [150, 40, 140], [70, 22, 80]];
  glow.forEach((c, i) => w.rect(0, 8 + i, 32, 1, c));
  w.rect(0, 0, 32, 1, INK); w.rect(0, 30, 32, 2, INK);
}
{ // 2: vent grille with an amber lamp
  const w = walls.tile(2), base = [40, 46, 56];
  w.rect(0, 0, 32, 32, base);
  for (let y = 12; y < 30; y += 4) { w.rect(3, y, 26, 2, INK); w.rect(3, y + 2, 26, 1, mul(base, 1.4)); }
  w.noise(.15);
  w.rect(0, 0, 1, 32, INK); w.rect(31, 0, 1, 32, INK); w.rect(0, 0, 32, 1, INK); w.rect(0, 31, 32, 1, INK);
  w.ell(16, 6, 6, 3, [120, 80, 20]); w.ell(16, 6, 4, 2, [255, 190, 60]); w.rect(14, 5, 4, 1, [255, 240, 190]);
}
{ // 3: signage screen with green chevrons
  const w = walls.tile(3);
  w.rect(0, 0, 32, 32, [8, 26, 22]);
  for (let y = 0; y < 32; y += 2) w.rect(0, y, 32, 1, [6, 18, 16]);
  for (const ox of [3, 13, 23]) for (let i = 0; i < 7; i++) { const x = ox + (i < 4 ? i : 6 - i); w.rect(x, 9 + i * 2, 3, 2, [70, 255, 160]); }
  w.rect(0, 0, 32, 2, INK); w.rect(0, 30, 32, 2, INK); w.rect(0, 0, 1, 32, INK); w.rect(31, 0, 1, 32, INK);
  w.rect(1, 2, 30, 1, [30, 110, 80]); w.rect(1, 29, 30, 1, [30, 110, 80]);
}

// ---------- sprites: 12 tiles (4x3), transparent background ----------
const bots = sheet(4, 3);
const burst = (t, a, b) => { // "pop" frame: sparks, not gore
  for (let i = 0; i < 12; i++) { const an = i * Math.PI / 6 + .2, r0 = 3 + (i % 2) * 2, r1 = 10 + (i % 3) * 2; t.line(16 + Math.cos(an) * r0, 17 + Math.sin(an) * r0, 16 + Math.cos(an) * r1, 17 + Math.sin(an) * r1, i % 2 ? a : b); }
  t.ell(16, 17, 3, 3, [255, 255, 255]);
  for (const p of [[5, 8], [26, 7], [7, 27], [25, 26], [16, 3]]) t.px(p[0], p[1], [255, 255, 255]);
};
const sweeper = (i, eye, phase, charge) => {
  const t = bots.tile(i), body = [84, 104, 128];
  t.ell(16, 25, 13, 5, mul(body, .55));            // skirt
  t.ell(16, 23, 13, 5, body);                       // chassis
  t.ell(16, 20, 10, 4, mul(body, 1.35));            // dome
  t.ell(13, 19, 4, 1, mul(body, 1.7));              // highlight
  t.rect(9, 23, 14, 3, INK); t.rect(10, 24, 12, 1, eye);  // visor
  if (charge) { t.rect(8, 22, 16, 1, eye); t.rect(12, 24, 8, 1, [255, 255, 255]); }
  t.line(16, 16, 16, 10, [160, 170, 190]); t.ell(16, 9, 1, 1, charge ? [255, 90, 60] : [255, 220, 80]);  // antenna
  const b = [250, 210, 70];                         // spinning side brushes
  if (phase) { t.line(3, 26, 1, 29, b); t.line(4, 27, 6, 30, b); t.line(29, 26, 31, 29, b); t.line(28, 27, 26, 30, b); }
  else { t.line(3, 27, 0, 27, b); t.line(4, 28, 4, 31, b); t.line(29, 27, 31, 27, b); t.line(28, 28, 28, 31, b); }
  t.outline(INK);
};
sweeper(0, [90, 240, 255], 0); sweeper(1, [90, 240, 255], 1); sweeper(2, [255, 90, 60], 1, 1);
{ const t = bots.tile(3); burst(t, [255, 220, 80], [90, 240, 255]); }
const sprayer = (i, eye, phase, charge) => {
  const t = bots.tile(i), shell = [226, 228, 236];
  const mop = [190, 90, 230];
  t.ell(16, 28, 10, 2, mul(mop, .6));
  for (let x = 7; x <= 25; x += 2) t.line(x, 26, x + (phase ? 1 : -1), 31, (x >> 1) & 1 ? mop : mul(mop, 1.3));  // mop strands
  t.rect(11, 10, 11, 17, shell); t.rect(11, 10, 2, 17, mul(shell, .7)); t.rect(20, 10, 2, 17, [255, 255, 255]);  // column
  t.rect(13, 13, 7, 9, INK); t.rect(14, 14 + (phase ? 1 : 0), 5, 7 - (phase ? 1 : 0), [60, 150, 255]); t.rect(14, 14 + (phase ? 1 : 0), 5, 1, [170, 220, 255]);  // soap tank
  t.ell(16, 6, 5, 4, mul(shell, .85)); t.ell(16, 6, 3, 2, INK); t.ell(16, 6, 1, 1, eye);   // head + lens
  t.line(22, 15, 27, 11, [120, 130, 150]); t.line(22, 16, 27, 12, [80, 88, 110]);          // spray arm
  if (charge) { t.ell(28, 10, 3, 3, [255, 120, 210]); t.ell(28, 10, 1, 1, [255, 255, 255]); } else t.rect(27, 10, 2, 2, [255, 200, 80]);
  t.outline(INK);
};
sprayer(4, [90, 240, 255], 0); sprayer(5, [90, 240, 255], 1); sprayer(6, [255, 90, 60], 1, 1);
{ const t = bots.tile(7); burst(t, [255, 120, 210], [255, 255, 255]); }
{ // 8: battery cell pickup
  const t = bots.tile(8);
  t.rect(13, 6, 6, 3, [200, 205, 215]);
  t.rect(10, 9, 12, 19, [52, 60, 84]); t.rect(11, 10, 10, 17, [30, 210, 120]); t.rect(11, 10, 2, 17, [150, 255, 200]);
  t.line(17, 12, 14, 18, [255, 255, 255]); t.line(14, 18, 18, 18, [255, 255, 255]); t.line(18, 18, 15, 24, [255, 255, 255]);
  t.outline(INK);
}
{ // 9: soap-plasma orb (enemy shot)
  const t = bots.tile(9);
  t.ell(16, 16, 9, 9, [200, 50, 170]); t.ell(16, 16, 7, 7, [255, 110, 220]); t.ell(16, 16, 4, 4, [255, 200, 240]); t.ell(15, 15, 2, 2, [255, 255, 255]);
}
{ // 10: zapper view-model (seen from behind the emitter)
  const t = bots.tile(10), metal = [58, 66, 96];
  for (let y = 9; y < 32; y++) { const hw = 3 + (y - 9) * .32; for (let x = Math.round(16 - hw); x <= Math.round(16 + hw); x++) t.px(x, y, x < 15 ? mul(metal, .7) : x > 17 ? mul(metal, 1.3) : metal); }
  t.rect(15, 11, 2, 21, [90, 240, 255]); t.rect(16, 11, 1, 21, [210, 250, 255]);
  for (const y of [15, 21, 27]) { const hw = 3 + (y - 9) * .32; t.rect(Math.round(16 - hw), y, Math.round(hw * 2) + 1, 1, INK); }
  t.rect(7, 26, 3, 6, mul(metal, .8)); t.rect(23, 26, 3, 6, mul(metal, 1.2));
  t.ell(16, 8, 3, 3, [90, 240, 255]); t.ell(16, 8, 1, 1, [255, 255, 255]);
  t.outline(INK);
}
out('assets/sprites/walls.png', encodePNG(walls.w, walls.h, walls.d));
out('assets/sprites/bots.png', encodePNG(bots.w, bots.h, bots.d));

// 4x preview on a dark background so the art can be eyeballed (qa only, never shipped)
const preview = (sh, f) => {
  const k = 6, w = sh.w * k, h = sh.h * k, d = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = ((y / k | 0) * sh.w + (x / k | 0)) * 4, p = (y * w + x) * 4, a = sh.d[o + 3];
    const bg = ((x / k / S | 0) + (y / k / S | 0)) & 1 ? 52 : 40;
    d[p] = a ? sh.d[o] : bg; d[p + 1] = a ? sh.d[o + 1] : bg; d[p + 2] = a ? sh.d[o + 2] : bg + 12; d[p + 3] = 255;
  }
  out(f, encodePNG(w, h, d));
};
preview(walls, 'qa/preview-walls.png'); preview(bots, 'qa/preview-bots.png');

// ---------- maps ----------
// grid chars: '.' floor, '1'..'9' wall using tile index walls[n-1]. Coordinates are in cells, y grows downward.
const maps = [
  {
    file: 'maps/charging-bay.json', name: 'Charging Bay',
    grid: [
      '1111111111111111',
      '1..............1',
      '1..............1',
      '1..22......22..1',
      '1..2........2..1',
      '1..............1',
      '1..............1',
      '1......33......1',
      '1......33......1',
      '1..............1',
      '1..............1',
      '1..2........2..1',
      '1..22......22..1',
      '1..............1',
      '1..............1',
      '1111111111111111'],
    walls: [0, 1, 2, 3], start: [2.5, 8, 0],
    fog: [8, 10, 30], fogK: .035, floor: [[16, 20, 44], [22, 28, 58]], line: [40, 210, 255], ceil: [12, 12, 30], cline: [200, 50, 170],
    spawns: [[1.5, 1.5], [14.5, 1.5], [1.5, 14.5], [14.5, 14.5], [8, 1.5], [8, 14.5]],
    cells: [[5.5, 5.5], [10.5, 10.5]],
    waves: [[[0, 3]], [[0, 3], [1, 2]], [[0, 4], [1, 3]], [[0, 5], [1, 4]]],
    tour: [[1.8, 1.8], [14.2, 1.8], [14.2, 5.8], [1.8, 5.8], [1.8, 10.2], [14.2, 10.2], [14.2, 14.2], [1.8, 14.2]],
    music: [45, 0, 57, 0, 52, 0, 57, 60, 45, 0, 57, 0, 55, 0, 52, 0, 41, 0, 53, 0, 48, 0, 53, 57, 43, 0, 55, 0, 50, 0, 59, 0],
  },
  {
    file: 'maps/supply-loop.json', name: 'Supply Loop',
    grid: [
      '11111111111111111111',
      '1.....2......2.....1',
      '1.....2......2.....1',
      '1.....2......2.....1',
      '1..................1',
      '1.....2......2.....1',
      '1.....2..33..2.....1',
      '122.222..33..222.221',
      '1..................1',
      '1..................1',
      '1..3..3..44..3..3..1',
      '1..................1',
      '1..................1',
      '11111111111111111111'],
    walls: [1, 0, 2, 3], start: [3.5, 11.5, 0],
    fog: [22, 10, 26], fogK: .045, floor: [[30, 18, 34], [38, 24, 44]], line: [80, 255, 150], ceil: [18, 10, 20], cline: [255, 180, 60],
    spawns: [[2.5, 2.5], [17.5, 2.5], [9.5, 2], [1.5, 8.5], [18.5, 8.5], [9.5, 12.2]],
    cells: [[3, 2], [16.5, 2], [10, 8.5]],
    waves: [[[1, 3]], [[0, 4], [1, 2]], [[0, 4], [1, 4]], [[0, 6], [1, 5]]],
    tour: [[1.8, 11.5], [18.2, 11.5], [18.2, 8.5], [16.5, 8.5], [16.5, 4.5], [3.5, 4.5], [3.5, 8.5], [1.8, 8.5]],
    music: [38, 0, 50, 53, 0, 50, 57, 0, 36, 0, 48, 52, 0, 48, 55, 0, 41, 0, 53, 57, 0, 53, 60, 0, 43, 0, 55, 59, 0, 55, 62, 0],
  },
];

// validation: a broken map must fail here, not in the browser
const validate = m => {
  const H = m.grid.length, W = m.grid[0].length, fail = msg => { throw new Error(m.name + ': ' + msg); };
  const solid = (x, y) => m.grid[y | 0][x | 0] != '.';
  m.grid.forEach((r, y) => { if (r.length != W) fail('row ' + y + ' has length ' + r.length); for (const ch of r) if (ch != '.' && !(m.walls[+ch - 1] >= 0)) fail('unknown wall char ' + ch); });
  for (let x = 0; x < W; x++) if (!solid(x, 0) || !solid(x, H - 1)) fail('open border');
  for (let y = 0; y < H; y++) if (!solid(0, y) || !solid(W - 1, y)) fail('open border');
  const clear = (x, y, r, what) => { for (const a of [-r, r]) for (const b of [-r, r]) if (solid(x + a, y + b)) fail(what + ' blocked at ' + x.toFixed(2) + ',' + y.toFixed(2)); };
  clear(m.start[0], m.start[1], .3, 'start');
  m.spawns.forEach(p => clear(p[0], p[1], .3, 'spawn')); m.cells.forEach(p => clear(p[0], p[1], .3, 'cell'));
  m.tour.forEach((p, i) => { const q = m.tour[(i + 1) % m.tour.length], n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .1); for (let k = 0; k <= n; k++) clear(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n, .25, 'tour'); });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!solid(x, y) && !m.spawns.some(p => Math.hypot(p[0] - x - .5, p[1] - y - .5) >= 4.5)) fail('no spawn far enough from cell ' + x + ',' + y);
  // flood fill: every floor cell reachable from the start
  const seen = new Set([(m.start[1] | 0) * W + (m.start[0] | 0)]), q = [...seen];
  for (let i = 0; i < q.length; i++) for (const o of [1, -1, W, -W]) { const n = q[i] + o; if (!seen.has(n) && m.grid[n / W | 0][n % W] == '.') { seen.add(n); q.push(n); } }
  const floor = m.grid.join('').split('').filter(c => c == '.').length;
  if (seen.size != floor) fail('unreachable floor cells: ' + (floor - seen.size));
};
// compact one-row-per-line JSON so maps stay hand-editable
const mapJSON = m => '{\n' + Object.entries(m).filter(e => e[0] != 'file').map(([k, v]) => '  ' + JSON.stringify(k) + ': ' + (k == 'grid' ? '[\n    ' + v.map(r => JSON.stringify(r)).join(',\n    ') + '\n  ]' : JSON.stringify(v))).join(',\n') + '\n}\n';
for (const m of maps) { validate(m); out('assets/' + m.file, mapJSON(m)); }

// ---------- audio: synth patches, not samples ----------
// A patch is a list of voices. Voice: w = oscillator type or "noise", f = [startHz, endHz] (for noise: playback-rate sweep),
// d = seconds, v = peak gain, t = start offset in seconds (optional).
const note = (m, t, d = .12, v = .1, w = 'triangle') => ({ w, f: [440 * 2 ** ((m - 69) / 12), 440 * 2 ** ((m - 69) / 12)].map(x => +x.toFixed(1)), d, v, t });
const audio = {
  sfx: {
    zap: [{ w: 'sawtooth', f: [1500, 260], d: .1, v: .1 }, { w: 'sine', f: [2400, 900], d: .06, v: .08 }],
    hit: [{ w: 'square', f: [520, 940], d: .05, v: .08 }],
    pop: [{ w: 'noise', f: [2.2, .3], d: .28, v: .22 }, { w: 'square', f: [330, 55], d: .22, v: .12 }],
    charge: [{ w: 'triangle', f: [180, 880], d: .4, v: .09 }],
    shot: [{ w: 'square', f: [760, 240], d: .16, v: .07 }],
    bump: [{ w: 'sawtooth', f: [140, 60], d: .12, v: .14 }],
    hurt: [{ w: 'noise', f: [1.1, .4], d: .16, v: .25 }, { w: 'sine', f: [220, 110], d: .16, v: .2 }],
    cell: [note(76, 0, .08, .12, 'sine'), note(83, .08, .14, .12, 'sine')],
    spawn: [{ w: 'sine', f: [140, 520], d: .22, v: .07 }],
    wave: [note(57, 0), note(64, .1), note(69, .2, .25)],
    win: [note(60, 0), note(64, .12), note(67, .24), note(72, .36, .5)],
    lose: [note(57, 0, .2), note(53, .2, .2), note(48, .4, .6)],
  },
  music: { step: .21, voice: { w: 'triangle', f: [1, 1], d: .19, v: .045 } },
};
out('assets/audio/patches.json', JSON.stringify(audio, null, 1) + '\n');

// ---------- manifest: the only file the engine knows by name ----------
// Tiles are numbered across sheets in order (walls.png = 0..3, bots.png = 4..15). Append new sheets at the end.
const manifest = {
  maps: maps.map(m => ({ name: m.name, file: m.file })),
  sheets: [{ file: 'sprites/walls.png', size: 32 }, { file: 'sprites/bots.png', size: 32 }],
  audio: 'audio/patches.json',
  // frames = [idle A, idle B, charging, pop]; keep = preferred distance (cells); shot = orb speed (0 = close-range bump)
  kinds: [
    { name: 'sweeper', frames: [4, 5, 6, 7], size: .75, hp: 2, speed: 2.5, keep: 0, range: 1.1, charge: .45, shot: 0, dmg: 6, score: 100 },
    { name: 'sprayer', frames: [8, 9, 10, 11], size: .85, hp: 3, speed: 1.7, keep: 4.5, range: 8, charge: .7, shot: 5.5, dmg: 10, score: 200 },
  ],
  cell: 12, orb: 13, gun: 14,
};
out('assets/manifest.json', JSON.stringify(manifest, null, 1) + '\n');
