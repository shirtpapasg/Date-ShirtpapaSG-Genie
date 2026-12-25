// ss.js <outdir> <name=expr> ...: stills at times given as page expressions (e.g. c02=LA("c02")+1, clink=MK("clink")+.5); a contact sheet all.jpg is NOT made here (see ssheet.py)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, ...ex] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 }); fs.mkdirSync(out, { recursive: true });
  for (const e of ex) { const i = e.indexOf('='), name = e.slice(0, i), xp = e.slice(i + 1); const r = await p.evaluate(x => { try { const t = eval(x); window.render(t); return 't=' + t.toFixed(2); } catch (er) { return 'ERR ' + er.message + ' ' + String(er.stack).split('\n')[1]; } }, xp); if (r.startsWith('ERR')) console.log(name, r);
    await p.waitForTimeout(60); await p.screenshot({ path: path.join(out, name + '.jpg'), type: 'jpeg', quality: 80 }); }
  await br.close(); })();
