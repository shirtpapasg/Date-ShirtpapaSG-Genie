const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => { const [dir, out] = process.argv.slice(2); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(dir, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true);
  const L = await p.evaluate(() => window.SHOTLIST()); fs.writeFileSync(out, JSON.stringify(L, null, 1)); for (const s of L) console.log(s.i, s.t0.toFixed(2), s.t1.toFixed(2), (s.t1 - s.t0).toFixed(2), s.label, JSON.stringify(s.cam && s.cam.map((v) => +v.toFixed(1)))); await b.close(); })();
