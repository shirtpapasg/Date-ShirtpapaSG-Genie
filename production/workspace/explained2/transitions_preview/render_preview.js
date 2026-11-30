// render_preview.js: the preview video. NODE_PATH=$(npm root -g) node render_preview.js [workers=3]
// frames -> RENDER_OUT/pv_chunks/c_NNNNNN.mp4 (150 frames each, kept on a restart) -> pv_video.mp4; also writes out/pv_cues.json (the sound plan).
const { chromium } = require('playwright'); const { spawn, spawnSync } = require('child_process'); const fs = require('fs'), path = require('path');
const SET = process.env.PVSET || '1', PRE = SET === '1' ? 'pv' : 'pv' + SET, FPS = 30, CH = 150, OUT = process.env.RENDER_OUT || path.join(__dirname, 'out'), W = +(process.argv[2] || 3), dir = path.join(OUT, PRE + '_chunks'); fs.mkdirSync(dir, { recursive: true });
const name = (j) => path.join(dir, `c_${String(j[0]).padStart(6, '0')}.mp4`);
async function open() { const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.join(__dirname, 'page.html') + '?part=1&set=' + SET); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 }); return [b, p]; }
(async () => { const t0 = Date.now(); let [b, p] = await open(); const A = await p.evaluate(() => window.PV_AUDIO); fs.mkdirSync(path.join(__dirname, 'out'), { recursive: true }); fs.writeFileSync(path.join(__dirname, 'out', PRE + '_cues.json'), JSON.stringify(A, null, 1)); await b.close();
  const F1 = Math.round(A.END * FPS), jobs = []; for (let f = 0; f < F1; f += CH) jobs.push([f, Math.min(F1, f + CH)]); const all = jobs.map(name);
  await Promise.all(Array.from({ length: W }, async (_, id) => { const [b, p] = await open();
    while (jobs.length) { const j = jobs.shift(), out = name(j); if (fs.existsSync(out)) continue; const tmp = out + '.part.mp4';
      const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(FPS), tmp], { stdio: ['pipe', 'inherit', 'inherit'] });
      for (let i = j[0]; i < j[1]; i++) { await p.evaluate((t) => window.render(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 95 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
      ff.stdin.end(); await new Promise((r) => ff.on('close', r)); fs.renameSync(tmp, out); console.log(`worker ${id}: frames ${j[0]}-${j[1]} done (${jobs.length} left)`); }
    await b.close(); }));
  const list = path.join(dir, 'list.txt'); fs.writeFileSync(list, all.map((f) => `file '${f}'`).join('\n'));
  spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', path.join(OUT, PRE + '_video.mp4')], { stdio: 'inherit' });
  console.log('video done in', ((Date.now() - t0) / 1000 | 0), 's'); })();
