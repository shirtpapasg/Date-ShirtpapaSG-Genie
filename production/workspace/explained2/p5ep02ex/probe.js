// probe: load the page, report errors, save stills at given times: node probe.js <dir> <outprefix> t1 t2 ...
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [dir, pre, ...ts] = process.argv.slice(2); const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message, e.stack && e.stack.split('\n').slice(0, 3).join(' | '))); p.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text(), JSON.stringify(m.location())); });
  await p.goto('file://' + path.resolve(dir, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  for (const t of ts) { await p.evaluate(t => window.render(t), +t); await p.screenshot({ path: `${pre}_${(+t).toFixed(2)}.jpg`, type: 'jpeg', quality: 80 }); }
  await b.close(); })();
