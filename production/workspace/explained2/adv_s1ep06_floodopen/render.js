// render.js: frames 0..419 -> /dev/shm/fo_frames/f_NNNN.jpg (3 workers), then encode in make.sh
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const FPS = 60, N = 420, W = +(process.argv[2] || 3), OUT = process.env.FRAMES || '/dev/shm/fo_frames'; fs.mkdirSync(OUT, { recursive: true });
let next = 0;
async function worker() { const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'page.html')); await p.waitForFunction(() => window.READY === true);
  while (next < N) { const i = next++; await p.evaluate(t => window.render(t), i / FPS); fs.writeFileSync(path.join(OUT, `f_${String(i).padStart(4, '0')}.jpg`), await p.screenshot({ type: 'jpeg', quality: 95 })); } await b.close(); }
Promise.all(Array.from({ length: W }, worker)).then(() => console.log('frames done'));
