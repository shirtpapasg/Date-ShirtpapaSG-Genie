// bake_glitch3.js: GLITCH v0.3's code stand-in body poses (glitch3.js G3BAKE) -> art/glitch_v3<pose>.png (1000 x 1200 px, transparent).
//   NODE_PATH=$(npm root -g) node bake_glitch3.js     (a stand-in until the teacher's paintings arrive; the face is drawn live on top)
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 500, height: 600 }, deviceScaleFactor: 2 });
  const lib = ['../kit/style.js', 'lib.js', 'glitch3.js'];
  fs.mkdirSync(path.join(__dirname, 'art'), { recursive: true }); const tmp = path.join(__dirname, 'art', '_bake.html');
  fs.writeFileSync(tmp, `<html><head><style>@font-face{font-family:Fredoka;font-weight:700;src:url(../../fonts/node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2) format("woff2")} html,body{margin:0;background:transparent}</style></head><body><svg id="v" xmlns="http://www.w3.org/2000/svg" width="500" height="600" viewBox="0 0 500 600"></svg></body></html>`); await p.goto('file://' + tmp);
  const src = fs.readFileSync(path.join(__dirname, 'glitch3.js'), 'utf8').split('/* ---------------- the screen face')[0];
  await p.evaluate((s) => { window.SPR = {}; (0, eval)(s.replace(/^const /gm, 'var ')); }, src);
  await p.evaluate(() => document.fonts.load('700 20px Fredoka'));
  fs.mkdirSync(path.join(__dirname, 'art'), { recursive: true });
  for (const it of await p.evaluate(() => G3BAKE)) { await p.evaluate((svg) => { document.getElementById('v').innerHTML = svg; }, it.svg);
    await p.screenshot({ path: path.join(__dirname, 'art', it.name + '.png'), omitBackground: true }); console.log('baked', it.name); }
  fs.unlinkSync(tmp); await b.close(); })();
