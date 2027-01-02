// figtest.js <out.png> <js expression returning svg> [bg]: draws any helper's picture on a plain ground (looking at figures and the mural before a build)
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { let [out, expr, bg = "#6E747E"] = process.argv.slice(2); if (expr.startsWith("@")) expr = fs.readFileSync(expr.slice(1), "utf8"); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1&nobake7'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const e = await p.evaluate(([x, bg]) => { try { document.getElementById('dyn').innerHTML = `<rect width="1920" height="1080" fill="${bg}"/>` + eval(x); return null; } catch (er) { return er.message + String(er.stack).slice(0, 400); } }, [expr, bg]); if (e) console.log('ERR', e);
  await p.waitForTimeout(150); await p.screenshot({ path: out }); await br.close(); })();
