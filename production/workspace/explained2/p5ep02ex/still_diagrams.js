// still_diagrams.js: the STAGE GATE stills (1920x1080 PNG) of the two outline diagrams. NODE_PATH=$(npm root -g) node still_diagrams.js <outdir>
const { chromium } = require('playwright'); const path = require('path');
(async () => { const out = process.argv[2] || path.join(__dirname, 'out'); const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  for (const d of ['male', 'female']) { await p.goto('file://' + path.join(__dirname, 'diagrams.html') + '?d=' + d); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
    const f = path.join(out, `p5ep02_diagram_${d}.png`); await p.screenshot({ path: f }); console.log('wrote', f); }
  await b.close(); })();
