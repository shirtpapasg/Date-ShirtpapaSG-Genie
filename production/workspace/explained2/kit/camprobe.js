// kit/camprobe.js: the BASE staging's own camera, frame by frame (every camOn / camMix value through kit/director.js CAMHOOK, keyed by its
// call site), for kit/plan_shots.py: where the scenes' own cuts are (a jump), and where their own moves are (a push-in, pull-back or pan:
// the cut-based director turns each into still shots that change on cuts).
//   NODE_PATH=$(npm root -g) node ../kit/camprobe.js <epdir> <out.json> [fps=30] [part=1] [final=0]
// Output: {fps, END, frames: [[scene, [[site#n, z, cx, cy], ...]], ...]}. Draws nothing on screen (calls the scene functions only).
// final=1: the FINAL picture's camera (the director on, the base camera frozen as rendered): frames = [[scene, dir [z, cx, cy] | null,
// [[z, cx, cy], ...] (the base camera values applied)], ...] for kit/motion_check.py.
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [dir0 = '.', out = 'out/camprobe.json', fpsS = '30', PART = '1', FINAL = '0'] = process.argv.slice(2), dir = path.resolve(dir0), FPS = +fpsS;
(async () => { const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'], args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(dir, 'page.html') + '?part=' + PART + (FINAL === '1' ? '' : '&nodir')); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  const END = await p.evaluate(() => TL.END), N = Math.floor(END * FPS), frames = []; const T0 = Date.now();
  for (let i0 = 0; i0 < N; i0 += 300) frames.push(...await p.evaluate(([i0, i1, fps, FINAL]) => { const res = [], fin = FINAL === '1'; window._CAMPROBE = !fin;
    const S = TL.scenes, sceneAt = (t) => { for (let i = S.length - 1; i >= 0; i--) if (t >= S[i].t0) return S[i]; return S[0]; };
    for (let i = i0; i < i1; i++) { const t = Math.min(TL.END - .001, i / fps), s = sceneAt(t); window._S = s; window._T = t; window._BP = {}; window._SAID = {}; window._BUBAT = null; window._CAMLOG = [];
      if (fin) { const f = SC[s.name]; window._CAMPROBE = false;
        try { window.dirPrepare(t, (tt) => { const s2 = sceneAt(tt); window._S = s2; window._T = tt; window._BP = {}; window._SAID = {}; window._BUBAT = null; const f2 = SC[s2.name]; return f2 ? f2(tt, s2) : ""; });
          window._S = s; window._T = t; window._BP = {}; window._SAID = {}; window._BUBAT = null; window.dirFrame(t, () => f ? f(t, s) : ""); } catch (e) { }
        res.push([s.name, window._DIR ? window._DIR.map((v) => +v.toFixed(4)) : null, (window._CAMLOG || []).map((c) => [+c[0].toFixed(4), +c[1].toFixed(2), +c[2].toFixed(2)])]); continue; }
      try { window.dirPrepare(t, () => ""); window._CAMLOG = []; const f = SC[s.name]; if (f) f(t, s); } catch (e) { }
      res.push([s.name, window._CAMLOG.map((c) => [c[0].replace(/^at /, '').replace(/\(?file:\/\/\S*\/([^/]+\.js):(\d+):(\d+)\)?/, '$1:$2:$3'), +c[1].toFixed(4), +c[2].toFixed(2), +c[3].toFixed(2)])]); }
    window._CAMPROBE = false; return res; }, [i0, Math.min(N, i0 + 300), FPS, FINAL]));
  fs.writeFileSync(path.resolve(out), JSON.stringify({ fps: FPS, END, frames })); await b.close();
  console.log(frames.length, 'frames ->', out, 'in', ((Date.now() - T0) / 1000) | 0, 's', errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no page errors'); })();
