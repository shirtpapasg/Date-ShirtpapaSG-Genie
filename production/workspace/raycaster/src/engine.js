// Neon Mop-Up: a minimal DDA raycasting arena engine. Vanilla JS, Canvas 2D software framebuffer.
// Sections: assets / world / renderer / sim / audio / input / debug / core loop.
// Build notes: tools/build.mjs strips comments + whitespace and renames every non-property identifier,
// so variables have readable names here while object PROPERTIES are kept short by hand
// (entity fields are documented at `spawn`). Lines between "//#if name" and "//#endif" are optional
// features that tools/cuts.mjs can remove to measure what each one costs.
(async () => {
const sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, hypot = Math.hypot, ceil = Math.ceil, TAU = Math.PI * 2;
const $ = id => document.getElementById(id);
const on = (target, type, fn) => target.addEventListener(type, fn, { passive: false });
const canvas = $('c'), ctx = canvas.getContext('2d', { alpha: false }), menuEl = $('m'), overlay = $('o');
const query = new URLSearchParams(location.search), param = (key, fallback) => +(query.get(key) || fallback);
const benchSecs = param('bench', 0) && param('secs', 10), demo = param('demo', 0), auto = benchSecs || demo;

// ---------------------------------------------------------------- assets
const load = file => fetch('assets/' + file).then(res => res.json());
const manifest = await load('manifest.json'), patches = await load(manifest.audio), maps = [], tiles = [];
for (const sheet of manifest.sheets) {
  // every sheet is cut into square tiles of ABGR Uint32 texels; texel 0 means transparent
  const image = new Image, size = sheet.size, scratch = document.createElement('canvas'), sctx = scratch.getContext('2d', { willReadFrequently: true });
  image.src = 'assets/' + sheet.file;
  await image.decode();
  scratch.width = image.width; scratch.height = image.height;
  sctx.drawImage(image, 0, 0);
  for (let y = 0; y < image.height; y += size) for (let x = 0; x < image.width; x += size) {
    const tile = new Uint32Array(sctx.getImageData(x, y, size, size).data.buffer);
    tile.s = size;
    tiles.push(tile);
  }
}

// ---------------------------------------------------------------- world state
const STEP = 1000 / 60, DT = 1 / 60;
const P = { x: 2, y: 2, px: 2, py: 2, a: 0, da: 0, vx: 0, vy: 0, hp: 100 };   // player; px/py = previous tick, da = last tick's turn
const keys = {};
let map, mapIndex = 0, grid, MW, flow, lastCell, fogR, fogG, fogB, floorA, floorB, lineCol, ceilCol, ceilLine;
let state = 0;            // 0 menu (attract), 1 playing, 2 paused, 3 finished
let ents = [], queue = [], wave, waveT, spawnT, score, time = 0, seed = 1;
let fireCd = 0, beamT = 0, kick = 0, hurtT = 0, bob = 0, bannerT = 0, tourI = 1;
let mouseFire = 0, touchFire = 0, stickX = 0, stickY = 0, hud = '';
let hitSide, hitCell;

const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;   // seeded, so bench runs repeat exactly
const abgr = c => 255 << 24 | c[2] << 16 | c[1] << 8 | c[0];

const setMap = async index => {
  mapIndex = index;
  map = maps[index] || (maps[index] = await load(manifest.maps[index].file));
  MW = map.grid[0].length;
  grid = new Uint8Array(MW * map.grid.length);
  map.grid.forEach((row, y) => { for (let x = 0; x < MW; x++) grid[y * MW + x] = +row[x] || 0; });
  flow = new Int16Array(grid.length);
  fogR = map.fog[0]; fogG = map.fog[1]; fogB = map.fog[2];
  floorA = abgr(map.floor[0]); floorB = abgr(map.floor[1]); lineCol = abgr(map.line); ceilCol = abgr(map.ceil); ceilLine = abgr(map.cline);
  P.x = P.px = map.start[0]; P.y = P.py = map.start[1]; P.a = map.start[2]; P.da = P.vx = P.vy = 0;
  ents = []; queue = [];
};

// DDA grid walk. Returns the ray parameter t of the first wall hit; with the un-normalised camera rays used by
// the renderer that is the perpendicular distance (no fisheye), with unit rays it is the plain distance.
const cast = (ox, oy, dx, dy) => {
  let mx = ox | 0, my = oy | 0;
  const ddx = abs(1 / dx), ddy = abs(1 / dy), sx = dx < 0 ? -1 : 1, sy = dy < 0 ? -MW : MW;
  let sdx = (dx < 0 ? ox - mx : mx + 1 - ox) * ddx, sdy = (dy < 0 ? oy - my : my + 1 - oy) * ddy, cell = my * MW + mx;
  for (;;) {
    if (sdx < sdy) { sdx += ddx; cell += sx; hitSide = 0; } else { sdy += ddy; cell += sy; hitSide = 1; }
    if (hitCell = grid[cell]) return hitSide ? sdy - ddy : sdx - ddx;
  }
};
const solid = (x, y) => grid[(y | 0) * MW + (x | 0)];
const blocked = (x, y, r) => solid(x - r, y - r) || solid(x + r, y - r) || solid(x - r, y + r) || solid(x + r, y + r);
// move a circle-ish body axis by axis so it slides along walls; returns 1 if it touched one
const slide = (body, dx, dy, r) => {
  let bump = 0;
  if (blocked(body.x + dx, body.y, r)) bump = 1; else body.x += dx;
  if (blocked(body.x, body.y + dy, r)) bump = 1; else body.y += dy;
  return bump;
};
// breadth-first distance field from the player's cell: robots without line of sight walk downhill on it
const reflow = () => {
  const list = [lastCell];
  flow.fill(999);
  flow[lastCell] = 0;
  for (let i = 0; i < list.length; i++) for (const step of [1, -1, MW, -MW]) {
    const next = list[i] + step;
    if (!grid[next] && flow[next] > flow[list[i]] + 1) { flow[next] = flow[list[i]] + 1; list.push(next); }
  }
};

// entity fields: ty 0 robot / 1 orb / 2 pickup / 3 pop effect / 4 dead; x,y + px,py (previous tick);
// f tile index; s size in cells; z lift above floor; k kind (from manifest); hp; st 1 while charging; t timer;
// cd cooldown; sd strafe side; ph animation phase; fl white-flash timer; vx,vy orb velocity; d depth (render)
const spawn = (ty, x, y, f, s) => {
  const e = { ty: ty, x: x, y: y, px: x, py: y, f: f, s: s, z: 0, k: 0, hp: 0, los: 0, u: 0, v: 0, st: 0, t: 0, cd: 1 + rnd(), sd: rnd() < .5 ? 1 : -1, ph: rnd() * 9, fl: 0, vx: 0, vy: 0, d: 0 };
  ents.push(e);
  return e;
};

// ---------------------------------------------------------------- renderer (software framebuffer)
// Pixel-count ladder, not fixed sizes: the buffer keeps the window's aspect ratio so pixels stay square.
const AREAS = [230400, 129600, 86400, 57600, 36864, 20736];
const fixedQ = query.get('q');
let quality = fixedQ ? +fixedQ : 1, RW, RH, F, plane, frameImg, px, zbuf, column = new Uint32Array(256), scaleChanges = 0;
const resize = () => {
  const aspect = innerWidth / innerHeight;
  RH = Math.sqrt(AREAS[quality] / aspect) & ~1;
  RW = RH * aspect & ~1;
  canvas.width = RW; canvas.height = RH;
  frameImg = ctx.createImageData(RW, RH);
  px = new Uint32Array(frameImg.data.buffer);
  zbuf = new Float32Array(RW);
  plane = aspect < 1 ? .5 : .66;      // half-width of the camera plane = tan(hfov/2)
  F = RW / 2 / plane;                  // focal length in pixels: a 1-cell wall at distance 1 is F pixels tall
};
on(window, 'resize', resize);

const fog = d => 256 / (1 + d * d * map.fogK) | 0;
// blend a texel toward the fog colour; amount 256 = untouched, 0 = all fog
const shade = (c, amount) => {
  const rest = 256 - amount;
  return 255 << 24 | ((c >> 16 & 255) * amount + fogB * rest >> 8) << 16 | ((c >> 8 & 255) * amount + fogG * rest >> 8) << 8 | (c & 255) * amount + fogR * rest >> 8;
};

const render = alpha => {
  const cx = P.px + (P.x - P.px) * alpha, cy = P.py + (P.y - P.py) * alpha, angle = P.a - P.da * (1 - alpha);
  const dx = cos(angle), dy = sin(angle), plx = -dy * plane, ply = dx * plane, half = RH >> 1;

  // floor + ceiling: one world-space row per scanline, 16.16 fixed point, fog is constant along a row
  for (let y = half; y < RH; y++) {
    const d = F / 2 / (y - half + .5), amount = fog(d), width = (.03 + d * .012) * 65536;
    const stepX = d * 2 * plx / RW * 65536 | 0, stepY = d * 2 * ply / RW * 65536 | 0;
    const a = shade(floorA, amount), b = shade(floorB, amount), line = shade(lineCol, amount), c = shade(ceilCol, amount), cl = shade(ceilLine, amount);
    let fx = (cx + d * (dx - plx)) * 65536 | 0, fy = (cy + d * (dy - ply)) * 65536 | 0, i = y * RW, j = (RH - 1 - y) * RW;
    for (let x = 0; x < RW; x++) {
      px[i++] = (fx & 65535) < width || (fy & 65535) < width ? line : (fx ^ fy) & 65536 ? a : b;
      px[j++] = (fx & 131071) < width || (fy & 131071) < width ? cl : c;
      fx += stepX; fy += stepY;
    }
  }

  // walls: one DDA ray per column. The texture column is fog-shaded once (32 texels) and then only copied.
  for (let x = 0; x < RW; x++) {
    const k = 2 * x / RW - 1, rx = dx + plx * k, ry = dy + ply * k, d = zbuf[x] = cast(cx, cy, rx, ry);
    const tile = tiles[map.walls[hitCell - 1]], size = tile.s, amount = fog(d) * (hitSide ? .7 : 1) | 0;
    let u = hitSide ? cx + d * rx : cy + d * ry;
    u = (u - (u | 0)) * size | 0;
    if (hitSide ? ry < 0 : rx > 0) u = size - 1 - u;
    for (let i = 0; i < size; i++) column[i] = shade(tile[i * size + u], amount);
    const height = F / d, top = half - height / 2, step = size / height;
    let y = max(0, ceil(top)), v = (y - top) * step;
    for (let i = y * RW + x, end = min(RH, top + height); y < end; y++, i += RW, v += step) px[i] = column[v & size - 1];
  }

  // sprites: painter's order far to near, clipped per column against the wall depth buffer
  for (const e of ents) {
    e.u = e.px + (e.x - e.px) * alpha - cx; e.v = e.py + (e.y - e.py) * alpha - cy;
    e.d = dx * e.u + dy * e.v;
  }
  ents.sort((p, q) => q.d - p.d);
  for (const e of ents) if (e.d > .15) {
    const size = F / e.d * e.s, x0 = RW / 2 * (1 + (dx * e.v - dy * e.u) / plane / e.d) - size / 2, bottom = half + F / e.d * (.5 - e.z), y0 = bottom - size;
    const tile = tiles[e.f], step = tile.s / size, amount = fog(e.d), yStart = max(0, ceil(y0)), yEnd = min(RH, bottom);
    for (let x = max(0, ceil(x0)), xEnd = min(RW, x0 + size); x < xEnd; x++) if (zbuf[x] > e.d) {
      const u = (x - x0) * step | 0;
      for (let y = yStart; y < yEnd; y++) {
        const c = tile[((y - y0) * step | 0) * tile.s + u];
        if (c) px[y * RW + x] = e.fl > 0 ? -1 : shade(c, amount);
      }
    }
  }

  // view-model + beam, drawn straight into the framebuffer (no fog)
  if (state) {
    const size = min(RH * .5, RW * .6) | 0, gx = RW * .62 - size / 2 + sin(bob) * RH * .015 | 0, gy = RH - size * .8 + abs(cos(bob)) * RH * .02 + kick * RH * .06 | 0;
    const tile = tiles[manifest.gun], step = tile.s / size;
    if (beamT > 0) for (let y = half; y < gy + size * .25; y++) {
      const k = (y - half) / (gy + size * .25 - half), mid = RW / 2 + k * (gx + size / 2 - RW / 2), w = 1 + k * RH * .012;
      for (let x = mid - w | 0; x <= mid + w; x++) px[y * RW + x] = abs(x - mid) < w * .45 ? -1 : lineCol;
    }
    for (let y = max(0, gy); y < RH; y++) for (let x = 0; x < size; x++) {
      const c = tile[((y - gy) * step | 0) * tile.s + (x * step | 0)];
      if (c) px[y * RW + gx + x] = c;
    }
  }
  ctx.putImageData(frameImg, 0, 0);
};

// ---------------------------------------------------------------- audio (synth patches from assets/audio)
let AC, master, noise, nextNote = 0, noteI = 0, muted = 0;
const voice = (p, t, mul) => {
  const gain = AC.createGain(), isNoise = p.w == 'noise', src = isNoise ? AC.createBufferSource() : AC.createOscillator(), pitch = isNoise ? src.playbackRate : src.frequency;
  if (isNoise) { src.buffer = noise; src.loop = true; } else src.type = p.w;
  t += p.t || 0;
  pitch.setValueAtTime(p.f[0] * mul, t);
  pitch.exponentialRampToValueAtTime(p.f[1] * mul, t + p.d);
  gain.gain.setValueAtTime(p.v, t);
  gain.gain.exponentialRampToValueAtTime(.001, t + p.d);
  src.connect(gain); gain.connect(master);
  src.start(t); src.stop(t + p.d);
};
const sfx = name => { if (AC) for (const p of patches.sfx[name]) voice(p, AC.currentTime, 1); };
const audioOn = () => {   // must run inside a user gesture
  if (AC) return AC.resume();
  AC = new AudioContext;
  master = AC.createGain(); master.connect(AC.destination);
  noise = AC.createBuffer(1, 22050, 22050);
  const data = noise.getChannelData(0);
  for (let i = 0; i < 22050; i++) data[i] = Math.random() * 2 - 1;
};

// ---------------------------------------------------------------- sim (fixed 60 Hz tick)
const banner = text => { $('n').textContent = text; bannerT = 2; };
const finish = won => {
  state = 3; hud = '';
  sfx(won ? 'win' : 'lose');
  document.exitPointerLock();
  menu(won ? 'ARENA CLEAR' : 'SHIELD DOWN', 'score ' + score);
};
const hurt = amount => {
  if (auto) return;
  P.hp -= amount; hurtT = .35;
  sfx('hurt');
  if (P.hp <= 0) { P.hp = 0; finish(0); }
};

const tick = () => {
  time += DT;
  P.px = P.x; P.py = P.y;
  let fire = keys.Space | mouseFire | touchFire;
  //#if bench
  if (auto) {
    // scripted camera: follow the map's "tour" polyline at constant speed, turn rate-limited
    const goal = map.tour[tourI % map.tour.length], gx = goal[0] - P.x, gy = goal[1] - P.y, dist = hypot(gx, gy);
    let aim = Math.atan2(gy, gx);
    fire = time * 3 & 1;
    if (demo) for (const e of ents) if (!e.ty && e.los) { aim = Math.atan2(e.y - P.y, e.x - P.x); fire = 1; }   // demo bot: face a visible robot
    if (dist < .05) tourI++; else { P.x += gx / dist * 2.5 * DT; P.y += gy / dist * 2.5 * DT; }
    aim -= P.a;
    aim -= Math.round(aim / TAU) * TAU;
    P.da = max(-.06, min(.06, aim));
  } else
  //#endif
  {
    const c = cos(P.a), s = sin(P.a), fwd = (keys.KeyW | keys.ArrowUp) - (keys.KeyS | keys.ArrowDown) + stickY, side = (keys.KeyD | 0) - (keys.KeyA | 0) + stickX;
    let wx = c * fwd - s * side, wy = s * fwd + c * side;
    const len = max(1, hypot(wx, wy));
    // ease velocity toward the wish direction: quick to start, no ice-skating
    P.vx += (wx / len * 3.4 - P.vx) * .22; P.vy += (wy / len * 3.4 - P.vy) * .22;
    slide(P, P.vx * DT, P.vy * DT, .2);
    P.da = ((keys.ArrowRight | 0) - (keys.ArrowLeft | 0)) * 2.8 * DT;
    bob += hypot(P.vx, P.vy) * DT * 2.4;
  }
  P.a += P.da;
  const cell = (P.y | 0) * MW + (P.x | 0), c = cos(P.a), s = sin(P.a);
  if (cell != lastCell) { lastCell = cell; reflow(); }

  // hitscan beam: nearest robot within its radius of the aim ray and in front of the wall
  fireCd -= DT; beamT -= DT; hurtT -= DT; bannerT -= DT; kick *= .8;
  if (fire && fireCd <= 0) {
    fireCd = .2; beamT = .07; kick = 1;
    sfx('zap');
    let best, reach = cast(P.x, P.y, c, s);
    for (const e of ents) if (!e.ty) {
      const ex = e.x - P.x, ey = e.y - P.y, along = ex * c + ey * s;
      if (along > 0 && along < reach && abs(ex * s - ey * c) < e.s * .4 + .08) { best = e; reach = along; }
    }
    if (best) {
      best.fl = .09;
      if (--best.hp > 0) sfx('hit'); else { score += best.k.score; best.ty = 3; best.f = best.k.frames[3]; best.t = .3; sfx('pop'); }
    }
  }

  for (const e of ents) {
    const ex = P.x - e.x, ey = P.y - e.y, dist = hypot(ex, ey), k = e.k;
    e.px = e.x; e.py = e.y; e.fl -= DT;
    if (e.ty == 1) {                                  // orb: flies straight, pops on walls, stings on contact
      if (slide(e, e.vx * DT, e.vy * DT, .06)) e.ty = 4; else if (dist < .4) { e.ty = 4; hurt(e.hp); }
    } else if (e.ty == 2) {                           // battery: hovers, tops the shield up
      e.z = .12 + sin(time * 3 + e.ph) * .05;
      if (dist < .6 && P.hp < 100) { e.ty = 4; P.hp = min(100, P.hp + 30); sfx('cell'); }
    } else if (e.ty == 3) {                           // pop effect
      e.s += DT * 2;
      if ((e.t -= DT) < 0) e.ty = 4;
    } else {                                          // robot
      e.los = cast(e.x, e.y, ex / dist, ey / dist) > dist;
      e.cd -= DT;
      e.f = k.frames[e.st ? 2 : time * 6 + e.ph & 1];
      if (e.st) {
        // telegraph: stand still and glow for k.charge seconds, then act
        if (e.t < .12) e.fl = .03;
        if ((e.t -= DT) < 0) {
          e.st = 0; e.cd = 1.2 + rnd();
          if (k.shot) { const orb = spawn(1, e.x, e.y, manifest.orb, .3); orb.z = .35; orb.vx = ex / dist * k.shot; orb.vy = ey / dist * k.shot; orb.hp = k.dmg; sfx('shot'); }
          else if (dist < k.range + .3) { hurt(k.dmg); sfx('bump'); }
        }
      } else {
        let mx, my;
        if (e.los) {
          if (dist < k.range && e.cd < 0) { e.st = 1; e.t = k.charge; sfx('charge'); }
          // hold the preferred distance band; inside it, circle-strafe
          const want = dist > k.keep + .6 ? 1 : dist < k.keep - .6 ? -1 : 0, strafe = e.sd * (want ? .35 : .8);
          mx = (ex * want - ey * strafe) / dist; my = (ey * want + ex * strafe) / dist;
        } else {
          let here = (e.y | 0) * MW + (e.x | 0), best = here;
          for (const step of [1, -1, MW, -MW]) if (flow[here + step] < flow[best]) best = here + step;
          mx = best % MW + .5 - e.x; my = (best / MW | 0) + .5 - e.y;
          const len = hypot(mx, my) || 1;
          mx /= len; my /= len;
        }
        //#if separation
        for (const o of ents) if (!o.ty && o != e) {   // soft push so robots do not stack into one sprite
          const ox = e.x - o.x, oy = e.y - o.y, gap = hypot(ox, oy);
          if (gap < .7 && gap > 0) { mx += ox / gap * .6; my += oy / gap * .6; }
        }
        //#endif
        if (dist < .45 && !k.keep) mx = my = 0;
        if (slide(e, mx * k.speed * DT, my * k.speed * DT, .25)) e.sd = -e.sd;
      }
    }
  }
  ents = ents.filter(e => e.ty < 4);

  // waves: drip-feed the queue through far-away spawn points, then a short breather
  if (queue.length) {
    if ((spawnT -= DT) < 0) {
      let at;
      do at = map.spawns[rnd() * map.spawns.length | 0]; while (hypot(at[0] - P.x, at[1] - P.y) < 4);
      const k = queue.pop(), e = spawn(0, at[0], at[1], k.frames[0], k.size);
      e.k = k; e.hp = k.hp; spawnT = .7;
      sfx('spawn');
    }
  } else if (!ents.some(e => !e.ty) && (waveT -= DT) < 0) {
    if (++wave) score += 250;
    if (wave == map.waves.length) { if (benchSecs) wave = 0; else return finish(1); }
    for (const group of map.waves[wave]) for (let i = 0; i < group[1]; i++) queue.push(manifest.kinds[group[0]]);
    for (const at of map.cells) if (!ents.some(e => e.ty == 2 && e.x == at[0])) spawn(2, at[0], at[1], manifest.cell, .4);
    waveT = 2.5; spawnT = 1;
    banner('WAVE ' + (wave + 1) + ' / ' + map.waves.length);
    sfx('wave');
  }
  hud = 'SHIELD ' + P.hp + ' · SCORE ' + score + ' · WAVE ' + (wave + 1) + '/' + map.waves.length + ' · BOTS ' + (queue.length + ents.reduce((n, e) => n + !e.ty, 0));
};

// ---------------------------------------------------------------- menus + game flow
const menu = (title, sub) => {
  menuEl.innerHTML = '<h1>' + title + '</h1><p>' + sub + '</p>' + (state == 2 ? '<button data-i=-1>Resume</button>' : '') + manifest.maps.map((entry, i) => '<button data-i=' + i + '>' + entry.name + '</button>').join('');
  overlay.style.display = '';
};
const lock = () => { if (!auto && matchMedia('(pointer:fine)').matches) canvas.requestPointerLock(); };
const start = async index => {
  await setMap(index);
  seed = 1; time = 0; score = 0; wave = -1; waveT = 1; tourI = 1; P.hp = 100; lastCell = -1; acc = 0; nextNote = 0;
  //#if bench
  if (auto) { P.x = P.px = map.tour[0][0]; P.y = P.py = map.tour[0][1]; benchT = 0; benchDts = []; benchCpu = []; }
  //#endif
  state = 1;
  overlay.style.display = 'none';
};
on(overlay, 'click', ev => {
  const index = ev.target.dataset.i;
  if (index) {
    audioOn(); lock();
    if (index < 0) { state = 1; overlay.style.display = 'none'; } else start(+index);
  }
});
on(document, 'pointerlockchange', () => {
  if (!document.pointerLockElement && state == 1) { state = 2; menu('PAUSED', 'score ' + score); }
});

// ---------------------------------------------------------------- input
on(window, 'keydown', ev => {
  keys[ev.code] = 1;
  if (ev.code == 'KeyR' && state) start(mapIndex);
  if (ev.code == 'KeyM' && AC) master.gain.value = (muted ^= 1) ? 0 : 1;
  //#if graph
  if (ev.code == 'KeyF') toggleGraph();
  //#endif
  if (state == 1 && (ev.code == 'Space' || ev.code.slice(0, 3) == 'Arr')) ev.preventDefault();
});
on(window, 'keyup', ev => { keys[ev.code] = 0; });
on(canvas, 'mousedown', () => { mouseFire = 1; if (state == 1 && !document.pointerLockElement) lock(); });
on(window, 'mouseup', () => { mouseFire = 0; });
on(document, 'mousemove', ev => { if (document.pointerLockElement) P.a += ev.movementX * .0025; });
//#if touch
// two thumb zones: left half = movement stick (relative to where the thumb landed), right half = drag to aim + hold to zap
let moveId = -1, lookId = -1, moveX, moveY, lookX;
const touch = ev => {
  if (state != 1 || ev.target.tagName == 'BUTTON') return;
  ev.preventDefault();
  for (const t of ev.changedTouches) {
    if (ev.type == 'touchstart') {
      if (t.clientX < innerWidth / 2) { moveId = t.identifier; moveX = t.clientX; moveY = t.clientY; }
      else { lookId = t.identifier; lookX = t.clientX; touchFire = 1; }
    } else if (ev.type == 'touchmove') {
      if (t.identifier == moveId) { stickX = max(-1, min(1, (t.clientX - moveX) / 45)); stickY = max(-1, min(1, (moveY - t.clientY) / 45)); }
      if (t.identifier == lookId) { P.a += (t.clientX - lookX) * .007; lookX = t.clientX; }
    } else {
      if (t.identifier == moveId) { moveId = -1; stickX = stickY = 0; }
      if (t.identifier == lookId) { lookId = -1; touchFire = 0; }
    }
  }
};
for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) on(window, type, touch);
//#endif

// ---------------------------------------------------------------- debug: frame pacing
// ring of the last 240 requestAnimationFrame deltas. "Over" counts allow 1 ms of timer jitter (17.7 / 34.3 ms).
const ring = new Float32Array(240).fill(16.7), round2 = v => Math.round(v * 100) / 100;
let frames = 0, graphOn = 0, cpuEma = 4, cooldown = 120;
//#if graph|bench
const stats = list => {
  const sorted = Array.from(list).sort((p, q) => q - p), n = sorted.length, worst = ceil(n / 100);
  let sum = 0, low = 0, over16 = 0, over33 = 0;
  sorted.forEach((v, i) => { sum += v; if (i < worst) low += v; over16 += v > 17.7; over33 += v > 34.3; });
  return { frames: n, avgFps: round2(1000 * n / sum), low1Fps: round2(1000 * worst / low), worstMs: round2(sorted[0]), p99Ms: round2(sorted[n * .01 | 0]), p95Ms: round2(sorted[n * .05 | 0]), p50Ms: round2(sorted[n >> 1]), over16_7: over16, over33: over33 };
};
//#endif
//#if graph
const gctx = $('g').getContext('2d');
const toggleGraph = () => { $('d').style.display = (graphOn ^= 1) ? 'block' : 'none'; };
on($('b'), 'click', toggleGraph);
const drawGraph = cpu => {
  gctx.clearRect(0, 0, 240, 64);
  for (let i = 0; i < 240; i++) {
    const v = ring[(frames + i) % 240];
    gctx.fillStyle = v > 34.3 ? '#f46' : v > 17.7 ? '#fc3' : '#3f9';
    gctx.fillRect(i, 64 - v * 1.5, 1, v * 1.5);
  }
  gctx.fillStyle = '#fff8';
  gctx.fillRect(0, 39, 240, 1); gctx.fillRect(0, 14, 240, 1);      // 16.7 ms and 33.3 ms guide lines
  if (frames % 15 == 0) {
    const r = stats(ring.subarray(0, min(frames, 240)));
    $('s').textContent = r.avgFps + ' fps avg · 1% low ' + r.low1Fps + ' · worst ' + r.worstMs + ' ms · >16.7ms ' + r.over16_7 + ' · >33ms ' + r.over33 + ' · last ' + r.frames + ' frames · ' + RW + 'x' + RH + ' q' + quality + ' · cpu ' + round2(cpu) + ' ms';
  }
};
//#endif
//#if bench
let benchT = 0, benchDts = [], benchCpu = [];
//#endif

// ---------------------------------------------------------------- core loop
// Fixed 60 Hz simulation in an accumulator, rendering once per display frame with the leftover fraction
// used to interpolate positions, so motion is smooth on 60, 90, 120 and 144 Hz screens alike.
let last = 0, acc = 0, hudText;
const frame = now => {
  requestAnimationFrame(frame);
  const dt = last ? now - last : 0, t0 = performance.now();
  last = now;
  if (dt > 0 && dt < 1000) ring[frames++ % 240] = dt;      // gaps over 1 s are a hidden tab, not a slow frame
  if (state == 1) {
    acc += min(dt, 100);                                    // never simulate more than 6 ticks in one frame
    for (; acc >= STEP && state == 1; acc -= STEP) tick();
  } else if (!state) P.a += dt * 2e-4;                      // attract mode: slow spin behind the menu
  render(state == 1 ? acc / STEP : 1);
  const cpu = performance.now() - t0;

  // HUD lives in the DOM: crisp text for free, and it only touches layout when something changed
  if (hud != hudText) $('h').textContent = hudText = hud;
  $('v').style.opacity = max(0, hurtT * 3);
  $('n').style.opacity = state == 1 ? max(0, min(1, bannerT)) : 0;

  //#if autoscale
  // resolution scaling: compare smoothed sim+render time with the display's frame period (smallest recent delta)
  cpuEma += (cpu - cpuEma) * .05;
  if (!fixedQ && --cooldown < 0) {
    const period = max(4, min.apply(0, ring));
    if (cpuEma > period * .55 && quality < 5) { quality++; cooldown = 90; scaleChanges++; resize(); }
    else if (cpuEma < period * .2 && quality) { quality--; cooldown = 240; scaleChanges++; resize(); }
  }
  //#endif
  //#if music
  if (AC && state == 1) {
    if (nextNote < AC.currentTime) nextNote = AC.currentTime + .05;
    for (; nextNote < AC.currentTime + .15; nextNote += patches.music.step) {
      const midi = map.music[noteI++ % map.music.length];
      if (midi) voice(patches.music.voice, nextNote, 440 * 2 ** ((midi - 69) / 12));
    }
  }
  //#endif
  //#if graph
  if (graphOn) drawGraph(cpu);
  //#endif
  //#if bench
  if (benchSecs && state == 1 && dt) {
    benchT += dt;
    if (benchT > 500) { benchDts.push(dt); benchCpu.push(cpu); }      // first half second is warm-up
    if (benchT > 500 + benchSecs * 1000) {
      const r = stats(benchDts), c = stats(benchCpu);
      r.cpuAvgMs = round2(benchCpu.reduce((p, q) => p + q) / c.frames); r.cpuP99Ms = c.p99Ms; r.cpuWorstMs = c.worstMs;
      r.width = RW; r.height = RH; r.quality = quality; r.scaleChanges = scaleChanges; r.seconds = benchSecs; r.map = map.name; r.dpr = devicePixelRatio; r.simTime = round2(time);
      window.__bench = r;
      state = 3; hud = '';
      menu('BENCH DONE', JSON.stringify(r).split(',').join(', '));
    }
  }
  //#endif
};

// test hook for the QA script: [state, x, y, angle, shield, score, wave, entities, width, height]
window.__s = () => [state, P.x, P.y, P.a, P.hp, score, wave, ents.length, RW, RH];

resize();
await setMap(param('map', 0));
if (auto) start(mapIndex); else menu('NEON MOP-UP', 'a tiny raycasting arena · pick a map');
requestAnimationFrame(frame);
})();
