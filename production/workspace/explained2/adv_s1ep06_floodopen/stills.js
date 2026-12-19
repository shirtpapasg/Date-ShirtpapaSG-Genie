const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, ...ts] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: .5 });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => console.log('LOG', m.text())); await p.goto('file://' + path.resolve(__dirname, 'page.html')); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 }); fs.mkdirSync(out, { recursive: true });
  for (const t of ts) { const e = await p.evaluate(t => { try { window.render(t); return null; } catch (x) { return x.message + ' ' + String(x.stack).split('\n').slice(1, 4).join(' | '); } }, +t); if (e) console.log('ERR at', t, e);
    await p.screenshot({ path: path.join(out, 'f_' + (+t).toFixed(2).padStart(5, '0') + '.jpg'), type: 'jpeg', quality: 80 }); }
  await br.close(); })();
