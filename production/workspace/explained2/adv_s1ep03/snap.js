// snap.js: render an svg expression in the episode page (art checks): node snap.js out.jpg "<js expression returning svg>" [t]
const { chromium } = require('playwright'); const path = require('path');
(async () => { const [out, expr, t = '5'] = process.argv.slice(2); const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text()); });
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const err = await p.evaluate(([e, t]) => { try { const T_ = +t; document.getElementById('dyn').innerHTML = (new Function('t', 'return ' + e))(T_); return null; } catch (x) { return x.message + ' ' + x.stack; } }, [expr, t]);
  if (err) console.log('EVAL ERR', err); await p.screenshot({ path: out, type: 'jpeg', quality: 80 }); await b.close(); })();
