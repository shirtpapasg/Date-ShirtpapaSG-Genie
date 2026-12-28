// stills8.js <outdir> [frac=.75]: one still per shot (at frac of its length) + index.json (shot number, shot id = the line or the mark it
// starts on, kind, body time), for stills8.py (the numbered stills sheets, looked at before any render)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, fr = '.75'] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const shots = await p.evaluate(() => SHOTLIST().map((s) => { let id = TL.order.find((k) => Math.abs(CB(k) - s.t0) < .02); if (!id) { const m = Object.keys(TL.marks).filter((k) => Math.abs(TL.marks[k] - s.t0) < .3).sort((a, b) => Math.abs(TL.marks[a] - s.t0) - Math.abs(TL.marks[b] - s.t0))[0]; id = m ? "[" + m + "]" : "[" + (s.scene || "") + "]"; } return { i: s.i, t0: s.t0, t1: s.t1, kind: s.kind, id }; }));
  fs.mkdirSync(out, { recursive: true }); const idx = [];
  for (const s of shots) { const t = Math.min(s.t1 - .12, s.t0 + (s.t1 - s.t0) * +fr); const e = await p.evaluate(t => { try { window.render(t); return null; } catch (x) { return x.message; } }, t); if (e) console.log('ERR shot', s.i, e);
    const f = 's_' + String(s.i).padStart(3, '0') + '.jpg'; await p.screenshot({ path: path.join(out, f), type: 'jpeg', quality: 80 }); idx.push({ ...s, t, f }); }
  fs.writeFileSync(path.join(out, 'index.json'), JSON.stringify(idx)); console.log(idx.length, 'stills'); await br.close(); })();
