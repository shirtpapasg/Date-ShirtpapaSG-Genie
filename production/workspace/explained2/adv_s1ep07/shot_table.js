// shot_table.js: the shot list as a Markdown table (for STATE.md): NODE_PATH=$(npm root -g) node shot_table.js > out/shots.md
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch(); const p = await b.newPage(); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const S = await p.evaluate(() => SHOTLIST()); const f = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
  console.log('| # | Body time | Full time (+18 s) | Kind | Scene | What |\n|---|---|---|---|---|---|');
  for (const s of S) console.log(`| ${s.i} | ${f(s.t0)} | ${f(s.t0 + 18)} | ${s.kind} | ${s.scene} | ${s.label.replace(/\|/g, '/')} |`);
  await b.close(); })();
