// bake6.js: the EP6 sets (e6sets.js E6SET) -> bg6/<name>.jpg at 2304x1296 (world -192..2112 x -108..1188).
//   NODE_PATH=$(npm root -g) node bake6.js [name ...]
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1.2 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?nobake6'); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  let names = process.argv.slice(2); if (!names.length) names = await p.evaluate(() => Object.keys(E6SET));
  for (const n of names) { const e = await p.evaluate(x => { try { document.getElementById('dyn').innerHTML = `<g transform="translate(160 90) scale(.8333)">${E6SET[x]()}</g>`; return null; } catch (er) { return er.message; } }, n); if (e) console.log('ERR', n, e);
    await p.screenshot({ path: path.join(__dirname, 'bg6', n + '.jpg'), type: 'jpeg', quality: 90 }); console.log('baked', n); }
  await b.close(); })();
