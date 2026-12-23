// gate.js <outdir> [i0 i1]: the pre-render stills gate. For every shot: one still at mid-shot, and one at the frame (of 9 samples) where a
// v2 person's arm is longest or, failing that, a walker is mid-stride (else at 85 %). Writes m_NNN.jpg, w_NNN.jpg and labels.json;
// gate_sheet.py tiles them 12 a sheet with shot number, time and scene.   NODE_PATH=$(npm root -g) node gate.js <outdir>
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [out, i0 = '1', i1 = '9999'] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const shots = await p.evaluate(() => SHOTLIST().map((s) => ({ i: s.i, t0: s.t0, t1: s.t1, scene: s.scene, label: s.label }))); fs.mkdirSync(out, { recursive: true }); const lab = fs.existsSync(path.join(out, 'labels.json')) ? JSON.parse(fs.readFileSync(path.join(out, 'labels.json'))) : {};
  const draw = (t) => p.evaluate(t => { try { window._B2 = []; window.render(t); return null; } catch (x) { return x.message + ' ' + String(x.stack).split('\n').slice(1, 3).join(' | '); } }, t);
  for (const s of shots) { if (s.i < +i0 || s.i > +i1) continue; const d = s.t1 - s.t0, tm = s.t0 + d * .5, n = String(s.i).padStart(3, '0'); let e = await draw(tm); if (e) console.log('ERR shot', s.i, e); await p.screenshot({ path: path.join(out, `m_${n}.jpg`), type: 'jpeg', quality: 74 });
    let best = s.t0 + d * .85, bv = -1; for (let k = 0; k < 9; k++) { const t = Math.min(s.t1 - .05, s.t0 + d * (.06 + .11 * k)); const v = await p.evaluate(t => { try { window._B2 = []; window.render(t); } catch (x) { return -1; } let m = 0; for (const f of window._B2) { for (const q of f.parts) if (q.k === 'arm') m = Math.max(m, q.len); if (f.pose === 'walk') m = Math.max(m, .5); } return m; }, t); if (v > bv + .02) { bv = v; best = t; } }
    if (Math.abs(best - tm) < .15) best = s.t0 + d * .85; e = await draw(best); await p.screenshot({ path: path.join(out, `w_${n}.jpg`), type: 'jpeg', quality: 74 });
    lab[n] = { i: s.i, tm, tw: best, scene: s.scene, label: s.label }; }
  fs.writeFileSync(path.join(out, 'labels.json'), JSON.stringify(lab)); console.log(Object.keys(lab).length, 'shots'); await br.close(); })();
