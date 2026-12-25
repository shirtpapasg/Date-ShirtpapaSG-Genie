// chunkdiff.js <old ep dir> <out.json> [step=1]: which 300-frame render chunks CHANGE between an older copy of the episode (e.g. the last
// commit, unpacked beside symlinks of the shared kit) and this folder: both pages render every step-th frame to SVG text, and the texts
// are hashed and compared, chunk by chunk. A set whose baked picture changed is named in SETS (its frames count as changed although the
// SVG text is the same). Prints the changed chunks' first frames (for redo.sh).   NODE_PATH=$(npm root -g) node chunkdiff.js /dev/shm/cmp/explained2/adv_s1ep06 out/chunkdiff.json
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'); const SETS = (process.env.SETS || 'e6_hall').split(',');
(async () => { const [old, out, step = '1'] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] });
  const run = async (dir) => { const p = await br.newPage({ viewport: { width: 192, height: 108 } }); p.on('pageerror', e => console.log('PAGEERR', dir, e.message)); await p.goto('file://' + path.resolve(dir, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
    const END = await p.evaluate(() => TL.END), N = Math.ceil(END * 60), H = [];
    for (let c = 0; c * 300 < N; c++) H.push(await p.evaluate(([f0, f1, st, SETS]) => { let h = 5381, hall = 0; const el = document.getElementById('dyn'); for (let f = f0; f < f1; f += st) { window.render(f / 60); const s = el.innerHTML; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; if (SETS.some((k) => s.includes('#s_' + k) || s.includes(k + '"'))) hall = 1; } return [h, hall]; }, [c * 300, Math.min(N, c * 300 + 300), +step, SETS]));
    await p.close(); return { N, H }; };
  const [A, B] = await Promise.all([run(old), run(__dirname)]); const ch = [];
  for (let c = 0; c < B.H.length; c++) { const why = c >= A.H.length || (c + 1) * 300 > A.N ? 'new' : A.H[c][0] !== B.H[c][0] ? 'svg' : B.H[c][1] ? 'set' : ''; if (why) ch.push([c * 300, why]); }
  fs.writeFileSync(out, JSON.stringify({ oldFrames: A.N, newFrames: B.N, changed: ch })); console.log(B.H.length, 'chunks;', ch.length, 'changed:', ch.filter((x) => x[1] === 'svg').length, 'svg,', ch.filter((x) => x[1] === 'set').length, 'baked set only,', ch.filter((x) => x[1] === 'new').length, 'new'); console.log(ch.map((x) => x[0]).join(' ')); await br.close(); })();
