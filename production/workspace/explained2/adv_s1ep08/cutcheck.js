// cutcheck.js <outdir>: the frames either side of every cut, from the page (before the render), for cutcheck.py (the > 35 % rule of
// ../qa/shot_rules.py, measured the same way: 96x54, any colour channel by more than 18 levels)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const out = process.argv[2]; fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const S = await p.evaluate(() => SHOTLIST()); fs.writeFileSync(path.join(out, 'shots.json'), JSON.stringify(S));
  for (const s of S.slice(1)) { const k = Math.ceil(s.t0 * 60 - 1e-6); for (const [n, f] of [['a', k - 1], ['b', k]]) { await p.evaluate(t => window.render(t), f / 60); await p.screenshot({ path: path.join(out, `c${String(s.i).padStart(3, '0')}${n}.jpg`), type: 'jpeg', quality: 90 }); } }
  await b.close(); })();
