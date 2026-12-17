// proxy.js <out.mp4> [fps=4] [t0 t1]: a quick low-rate proxy of the page (960x540) for running the video checks before the full render
const { chromium } = require('playwright'); const { spawn } = require('child_process'); const path = require('path');
(async () => { const [out, fpsS = '4', a = '0', z] = process.argv.slice(2), FPS = +fpsS; const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 }); const END = z ? +z : await p.evaluate(() => TL.END);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-vf', 'scale=960:540', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = Math.round(+a * FPS); i < END * FPS; i++) { await p.evaluate(t => window.render(t), i / FPS); const buf = await p.screenshot({ type: 'jpeg', quality: 80 }); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close(); console.log('wrote', out); })();
