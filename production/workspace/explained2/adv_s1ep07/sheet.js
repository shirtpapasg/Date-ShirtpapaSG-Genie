// sheet.js: stills from the page for looking at (before the render): node sheet.js <outdir> <t0> <t1> <step>  -> <outdir>/f_<t>.jpg
// then sheet.py tiles them 3 x 3 with their times (the house rule: look at stills every 1 s before and after the render)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, a, b, st] = process.argv.slice(2); fs.mkdirSync(out, { recursive: true }); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  for (let t = +a; t < +b - 1e-6; t += +st) { const e = await p.evaluate(t => { try { window.render(t); return null; } catch (x) { return x.message; } }, t); if (e) console.log('ERR at', t.toFixed(2), e);
    await p.screenshot({ path: path.join(out, `f_${t.toFixed(2).padStart(7, '0')}.jpg`), type: 'jpeg', quality: 70 }); }
  await br.close(); })();
