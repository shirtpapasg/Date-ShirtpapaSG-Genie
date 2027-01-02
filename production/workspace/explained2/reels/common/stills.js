// stills.js <reel number> [t1 t2 ...]: the stills gate (reel 1's stills.js, made shared). One still per shot (reels/reelN/shots.json, or the times given), tiled 12 per sheet with each still's time,
// into $OUT (default /home/user/render_store/reels/reelN/stills). Also prints every page error, the poses drawn and person2's arm checks.
//   NODE_PATH=$(npm root -g) node reels/common/stills.js 2 [t1 t2 ...]        SAFE=1 shades the top 250 px and bottom 400 px (the text safe zone)
const { chromium } = require('playwright'); const { spawnSync } = require('child_process'); const fs = require('fs'), path = require('path');
const N = process.argv[2], DIR = path.join(__dirname, '..', 'reel' + N), OUT = process.env.OUT || `/home/user/render_store/reels/reel${N}/stills`; fs.mkdirSync(OUT, { recursive: true });
const SHOTS = process.argv.length > 3 ? process.argv.slice(3).map(Number) : JSON.parse(fs.readFileSync(path.join(DIR, 'shots.json')));
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message)); p.on('console', (m) => { if (m.type() === 'warning' || m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto('file://' + path.join(DIR, 'page.html')); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  if (process.env.SAFE) await p.evaluate(() => { window.SAFE = 1; });
  const files = [];
  for (const t of SHOTS) { const info = await p.evaluate((t) => { window.render(t); return { pose: window._POSE.map((q) => q.name), b2: window._B2.map((q) => ({ pose: q.pose, arms: q.armAsk, over: q.armOver })) }; }, t);
    const f = path.join(OUT, `s_${t.toFixed(2).padStart(5, '0')}.png`); await p.screenshot({ path: f }); files.push([t, f]); console.log(t.toFixed(2), JSON.stringify(info)); }
  await b.close();
  for (let i = 0; i < files.length; i += 12) { const g = files.slice(i, i + 12), args = [], fl = [];
    g.forEach(([t, f], j) => { args.push('-i', f); fl.push(`[${j}:v]scale=360:640,drawbox=x=0:y=0:w=150:h=46:color=black@0.7:t=fill,drawtext=fontfile=${path.join(__dirname, '../reel1/fonts/poppins-latin-700-normal.woff2').replace(/:/g, '\\:')}:text='${t.toFixed(2)} s':x=10:y=8:fontsize=28:fontcolor=white[v${j}]`); });
    const n = g.length, cols = Math.min(6, n), rows = Math.ceil(n / cols), lay = g.map((_, j) => `${(j % cols) * 360}_${Math.floor(j / cols) * 640}`).join('|');
    const sheet = path.join(OUT, `sheet_${i / 12 + 1}.jpg`);
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args, '-filter_complex', fl.join(';') + ';' + g.map((_, j) => `[v${j}]`).join('') + `xstack=inputs=${n}:layout=${lay}:fill=black[o]`, '-map', '[o]', '-q:v', '3', sheet], { stdio: 'inherit' });
    console.log('sheet', sheet, r.status); } })();
