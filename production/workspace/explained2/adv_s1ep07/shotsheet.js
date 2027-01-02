// shotsheet.js <outdir> [i0 i1] [frac=.75]: one still per shot (at frac of its length), for looking at before the render; then sheet.py tiles them
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, i0 = '1', i1 = '9999', fr = '.75'] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const shots = await p.evaluate(() => window.SHOTLIST ? SHOTLIST() : []); console.log(shots.length, 'shots'); fs.mkdirSync(out, { recursive: true });
  for (const s of shots) { if (s.i < +i0 || s.i > +i1) continue; const t = Math.min(s.t1 - .12, s.t0 + (s.t1 - s.t0) * +fr); const e = await p.evaluate(t => { try { window.render(t); return null; } catch (x) { return x.message + ' ' + String(x.stack).split('\n').slice(1, 4).join(' | '); } }, t); if (e) console.log('ERR shot', s.i, s.t0.toFixed(1), s.label.slice(0, 50), e);
    await p.screenshot({ path: path.join(out, 'f_' + t.toFixed(2).padStart(7, '0') + '.jpg'), type: 'jpeg', quality: 72 }); }
  await br.close(); })();
