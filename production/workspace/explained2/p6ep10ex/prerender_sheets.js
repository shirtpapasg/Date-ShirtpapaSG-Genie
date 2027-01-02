// prerender_sheets.js: the pre-render stills gate. One still of EVERY shot (at 80 % of the shot, so its chips have popped), 12 to a contact
// sheet (3 x 4), each labelled "#N  m:ss.s  scene  KIND". node prerender_sheets.js [outDir] [frac]   (then python3 prerender_sheets.py)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const out = process.argv[2] || '/home/user/render_store/p6ep10ex_fix/prerender', fr = +(process.argv[3] || .8); fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errs.push(m.text()); });
  await p.goto('file://' + path.resolve(__dirname, 'page.html')); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const shots = await p.evaluate(() => STAGE.shots.map((s, i) => ({ i, t0: s.t0, kind: s.kind, scene: s.scene, label: s.label, t1: i + 1 < STAGE.shots.length ? STAGE.shots[i + 1].t0 : TL.END })));
  const list = [];
  for (const s of shots) { const t = s.t0 + Math.min((s.t1 - s.t0) * fr, s.t1 - s.t0 - .06); const e = await p.evaluate((x) => { try { window.render(x); return ""; } catch (err) { return String(err && err.stack || err).slice(0, 300); } }, t);
    if (e) errs.push(`#${s.i + 1} ${s.scene} ${e}`); const f = path.join(out, `s${String(s.i + 1).padStart(3, '0')}.jpg`); await p.screenshot({ path: f, type: 'jpeg', quality: 80 }); list.push({ ...s, t, f }); }
  fs.writeFileSync(path.join(out, 'shots.json'), JSON.stringify(list)); console.log(shots.length, 'shots;', errs.length ? 'ERRORS\n' + [...new Set(errs)].join('\n') : 'no page errors'); await b.close(); })();
