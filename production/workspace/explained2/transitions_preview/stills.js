// stills.js: preview stills for the visual check.   NODE_PATH=$(npm root -g) node stills.js <outdir> t1 t2 ...   (or "every 0.25 a b")
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, ...a] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = [];
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('file://' + path.join(__dirname, process.env.PAGE || 'page.html') + '?part=1&set=' + (process.env.PVSET || '1')); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  let T = a.map(Number); if (a[0] === 'every') { const [st, t0, t1] = a.slice(1).map(Number); T = []; for (let t = t0; t < t1 + 1e-6; t += st) T.push(Math.round(t * 1000) / 1000); }
  for (const t of T) { await p.evaluate((t) => window.render(t), t); await p.screenshot({ path: path.join(out, `s_${t.toFixed(2).padStart(6, '0')}.jpg`), type: 'jpeg', quality: 80 }); }
  console.log('END', await p.evaluate(() => window.PV.END), 'errors', errs.slice(0, 10)); await b.close(); })();
