// thumb.js (P4 EP8 Explained): draws window.THUMB() (s3.js: P3 style, one big object, 2-3 words, the P4 Science chip) and saves
// thumb_ex.jpg at 1280x720 (media: not committed).   NODE_PATH=$(npm root -g) node thumb.js
const { chromium } = require('playwright'); const path = require('path'); const { execFileSync } = require('child_process');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  await p.evaluate(() => window.THUMB()); const png = path.join(__dirname, 'out', 'thumb_full.png'); await p.screenshot({ path: png });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', path.join(__dirname, 'thumb_ex.jpg')]); console.log('thumb_ex.jpg'); await b.close(); })();
