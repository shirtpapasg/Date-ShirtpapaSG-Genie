// stills.js <outdir> <t> [t ...]: the page's frame at each time (s, body time), as f_<t>.jpg at 960 wide (looking at fixes before a render)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, ...ts] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: .5 });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 }); fs.mkdirSync(out, { recursive: true });
  for (const t of ts) { const e = await p.evaluate(t => { try { window.render(t); return null; } catch (x) { return x.message + ' ' + String(x.stack).split('\n').slice(1, 4).join(' | '); } }, +t); if (e) console.log('ERR at', t, e);
    await p.waitForTimeout(60); await p.screenshot({ path: path.join(out, 'f_' + (+t).toFixed(2).padStart(7, '0') + '.jpg'), type: 'jpeg', quality: 80 }); }
  await br.close(); })();
