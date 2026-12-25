// render.js (reels 2-7, shared): the reel's frames -> $OUT/chunks/c_NNNNNN.mp4 (150 frames each, kept for a restart), then $OUT/reelN.mp4 with mix.wav
// (the Explained kit's render path, p6ep08ex/render.js, at 1080 x 1920 and 30 fps). Run mix.js first.
//   NODE_PATH=$(npm root -g) node reels/common/render.js N [workers=3]   (reels 2-7, shared; from reel1/render.js)
const { chromium } = require('playwright'); const { spawn, spawnSync } = require('child_process'); const fs = require('fs'), path = require('path');
const N = process.argv[2], RD = path.join(__dirname, '..', 'reel' + N), TL = JSON.parse(fs.readFileSync(path.join(RD, 'tl.json'))), FPS = 30, CH = 150, OUT = process.env.OUT || '/home/user/render_store/reels/reel' + N;
const W = +(process.argv[3] || 3), F1 = Math.round(TL.beats.END * FPS), dir = path.join(OUT, 'chunks'); fs.mkdirSync(dir, { recursive: true });
const jobs = []; for (let f = 0; f < F1; f += CH) jobs.push([f, Math.min(F1, f + CH)]);
const name = (j) => path.join(dir, `c_${String(j[0]).padStart(6, '0')}.mp4`);
async function worker(id) { const b = await chromium.launch({ args: ['--allow-file-access-from-files'], ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.join(RD, 'page.html')); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  while (jobs.length) { const j = jobs.shift(), out = name(j); if (fs.existsSync(out)) continue; const tmp = out + '.part.mp4';
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-threads', '2', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = j[0]; i < j[1]; i++) { await p.evaluate(t => window.render(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
    ff.stdin.end(); await new Promise(r => ff.on('close', r)); fs.renameSync(tmp, out); console.log(`worker ${id}: frames ${j[0]}-${j[1]} done (${jobs.length} left)`); }
  await b.close(); }
(async () => { const all = jobs.map(name), t0 = Date.now(); await Promise.all(Array.from({ length: W }, (_, i) => worker(i)));
  const list = path.join(dir, 'list.txt'); fs.writeFileSync(list, all.map(f => `file '${f}'`).join('\n'));
  const vid = path.join(OUT, 'video.mp4'); spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', vid], { stdio: 'inherit' });
  spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', vid, '-i', path.join(OUT, 'mix.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', String(TL.beats.END), '-movflags', '+faststart', path.join(OUT, 'reel' + N + '.mp4')], { stdio: 'inherit' });
  console.log('done in', ((Date.now() - t0) / 1000 | 0), 's ->', path.join(OUT, 'reel' + N + '.mp4')); })();
