// kit/preview.js: a quick low-resolution render of an episode page (no sound) to check the picture before the full render: the director's
// shots, the 10-second rule (python3 ../qa/hold_check.py on the result), contact sheets. NOT for upload.
//   NODE_PATH=$(npm root -g) node ../kit/preview.js <epdir> <out.mp4> [fps=4] [t0=0] [t1=END] [scale=.25] [query=""]
// scale .25 = 480x270 (the page is drawn at 1920x1080 and shrunk by the browser); query is added to page.html's (e.g. "&nodir").
// Writes JPEG frames to ffmpeg; one browser, so it is light enough to run beside a full render.
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
const [dir0 = '.', out = 'preview.mp4', fpsS = '4', t0S = '0', t1S = '', scS = '.25', q = ''] = process.argv.slice(2), dir = path.resolve(dir0), FPS = +fpsS, SC = +scS;
(async () => { const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: SC }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(dir, 'page.html') + '?part=1' + q); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const END = await p.evaluate(() => TL.END), t0 = +t0S, t1 = t1S ? Math.min(+t1S, END) : END, n = Math.floor((t1 - t0) * FPS + 1e-6), T0 = Date.now();
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2', path.resolve(out)], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) { await p.evaluate((t) => window.render(t), t0 + i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 85 }); if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); await b.close();
  console.log(`${n} frames (${t0}-${t1.toFixed(2)} s at ${FPS} fps) in ${((Date.now() - T0) / 1000) | 0} s -> ${out}`, errs.length ? 'PAGE ERRORS ' + [...new Set(errs)].join(' | ') : 'no page errors'); })();
