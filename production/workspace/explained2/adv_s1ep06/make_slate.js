// make_slate.js: the 18 s INTRO PLACEHOLDER slate -> $FINAL/slate.mp4 (1920x1080, 60 fps, H.264 as the episode's chunks, silent AAC stereo
// 48 kHz). The series intro TheOneApp_Adventure_intro_v5.mp4 is not in this container; make_full.sh swaps the real file in.
//   NODE_PATH=$(npm root -g) node make_slate.js [seconds=18]
const { chromium } = require('playwright'); const { spawnSync } = require('child_process'); const path = require('path'), fs = require('fs');
(async () => { const SEC = +(process.argv[2] || 18), F = process.env.FINAL || '/dev/shm/adv_s1ep06', jpg = path.join(F, 'slate.jpg'); fs.mkdirSync(F, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  await p.evaluate((SEC) => { document.getElementById('dyn').innerHTML = `<rect width="1920" height="1080" fill="#0B0E14"/><rect x="60" y="60" width="1800" height="960" rx="30" fill="none" stroke="#FFB52E" stroke-width="8" stroke-dasharray="40 26"/>`
    + T(960, 430, "INTRO v5 GOES HERE", 150, "#F0E6D2", { ls: 6 }) + T(960, 560, "TheOneApp_Adventure_intro_v5.mp4", 60, "#FFB52E") + T(960, 660, "placeholder slate · " + SEC + " s · swap with make_full.sh <intro file>", 44, "#C9D3DC", { w: 600 })
    + T(960, 880, "TheOneApp, Adventure · S1 EP6 · Seven Days to the Swarm · 2D preview build · not for upload", 38, "#8C96A2", { w: 600 }); }, SEC);
  await p.screenshot({ path: jpg, type: 'jpeg', quality: 95 }); await b.close();
  const v = path.join(F, '_slate_v.mp4'), buf = fs.readFileSync(jpg), n = Math.round(SEC * 60);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '60', '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', '60', v], { input: Buffer.concat(Array(n).fill(buf)), stdio: ['pipe', 'inherit', 'inherit'], maxBuffer: 1 << 30 });
  if (r.status) process.exit(1);
  spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', v, '-f', 'lavfi', '-t', String(SEC), '-i', 'anullsrc=r=48000:cl=stereo', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', path.join(F, 'slate.mp4')], { stdio: 'inherit' });
  fs.unlinkSync(v); console.log('wrote', path.join(F, 'slate.mp4')); })();
