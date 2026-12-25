// make_shot_table.js: the staged shots as a markdown table (for STATE.md)   NODE_PATH=$(npm root -g) node make_shot_table.js > /tmp/shots.md
const { chromium } = require('playwright'); const path = require('path');
(async () => { const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const S = await p.evaluate(() => STAGE.shots.map((s) => [s.t0, s.kind, s.scene, s.label || ''])); await br.close();
  const f = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  console.log(`## Shots (${S.length} staged shots; cuts only in the gaps between lines; 2 camera moves; body times)\n| # | Start | Kind | Scene | What |\n|---|---|---|---|---|`);
  S.forEach(([t, k, sc, l], i) => console.log(`| ${i + 1} | ${f(t)} | ${k} | ${sc} | ${l.length > 150 ? l.slice(0, 150) + '...' : l} |`)); })();
