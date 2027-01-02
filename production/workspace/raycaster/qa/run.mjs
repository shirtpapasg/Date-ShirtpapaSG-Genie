// QA: serves dist/ on a local port, drives the game in headless Chromium, saves screenshots and qa/results.json.
//   node qa/run.mjs            everything
//   node qa/run.mjs shots      only the screenshots + smoke checks (fast)
// NOTE: headless Chromium here has no GPU. Frame numbers from this script are software-rendering numbers.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');

const here = path.dirname(fileURLToPath(import.meta.url)), dist = path.join(here, '..', 'dist');
const only = process.argv[2];
const types = { '.html': 'text/html', '.json': 'application/json', '.png': 'image/png' };
const server = http.createServer((req, res) => {
  const file = path.join(dist, decodeURIComponent(req.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!file.startsWith(dist) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream' });
  res.end(fs.readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const url = 'http://127.0.0.1:' + server.address().port + '/';
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = { when: new Date().toISOString(), note: 'headless Chromium, software rendering, no GPU', checks: [], errors: [], bench: [] };
const check = (name, ok, detail) => { results.checks.push({ name, ok: !!ok, detail }); console.log(ok ? 'PASS' : 'FAIL', name, detail ?? ''); };

const browser = await chromium.launch();
results.browser = browser.version();
const open = async (query = '', opts = {}) => {
  const { lock, ...contextOpts } = opts;
  const context = await browser.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1, ...contextOpts });
  const page = await context.newPage();
  // Headless Chromium grants pointer lock but then delivers only a few frames per second while it is held
  // (measured below in the "pointer lock" check). Every test except that one therefore stubs the lock request.
  if (!opts.lock) await page.addInitScript(() => { HTMLCanvasElement.prototype.requestPointerLock = () => {}; });
  page.on('console', m => { if (m.type() == 'error' || m.type() == 'warning') results.errors.push(query + ' console.' + m.type() + ': ' + m.text()); });
  page.on('pageerror', e => results.errors.push(query + ' pageerror: ' + e.message));
  page.on('requestfailed', r => results.errors.push(query + ' requestfailed: ' + r.url()));
  page.on('response', r => { if (r.status() >= 400) results.errors.push(query + ' http ' + r.status() + ': ' + r.url()); });
  await page.goto(url + query);
  await page.waitForFunction(() => window.__s, null, { timeout: 15000 });
  return page;
};
const S = page => page.evaluate(() => window.__s());
const shot = (page, name) => page.screenshot({ path: path.join(here, name) });

try {
  // ---- title + play on each map
  let page = await open();
  await sleep(1200);
  await shot(page, '01-title.png');
  check('title shows both map buttons', (await page.locator('#m button').count()) == 2);
  await page.locator('#b').click();
  const shown = await page.locator('#d').isVisible();
  await page.locator('#b').click();
  check('the small button toggles the frame graph', shown && !(await page.locator('#d').isVisible()));
  for (const [i, name] of [[0, '02-play-charging-bay.png'], [1, '03-play-supply-loop.png']]) {
    await page.locator('#m button').nth(i).click();
    await sleep(1000);
    const a = await S(page);
    await page.keyboard.down('KeyW'); await sleep(700); await page.keyboard.up('KeyW');
    const b = await S(page);
    check('map ' + i + ': W moves the player', Math.hypot(b[1] - a[1], b[2] - a[2]) > 1, 'moved ' + Math.hypot(b[1] - a[1], b[2] - a[2]).toFixed(2) + ' cells');
    await page.keyboard.down('ArrowRight'); await sleep(250); await page.keyboard.up('ArrowRight');
    check('map ' + i + ': ArrowRight turns', (await S(page))[3] > b[3] + .3);
    await page.keyboard.down('ArrowLeft'); await sleep(250); await page.keyboard.up('ArrowLeft');
    await sleep(3200);                                   // let the first wave arrive
    await page.keyboard.down('Space'); await sleep(150);
    await shot(page, name);
    await page.keyboard.up('Space');
    const c = await S(page);
    check('map ' + i + ': playing with robots spawned', c[0] == 1 && c[7] > 2, 'state ' + c[0] + ', ' + c[7] + ' entities, buffer ' + c[8] + 'x' + c[9]);
    if (i == 0) {
      await page.keyboard.press('KeyF'); await sleep(2500);
      await shot(page, '04-frame-graph.png');
      check('F shows the frame graph with stats', await page.locator('#d').isVisible() && /fps avg/.test(await page.locator('#s').textContent()), await page.locator('#s').textContent());
      await page.keyboard.press('KeyF');
      await page.keyboard.press('KeyR'); await sleep(300);
      const r = await S(page);
      check('R restarts the map', r[0] == 1 && r[5] == 0 && r[6] <= 0);
    }
    // back to a menu for the next map: fake losing pointer lock is not possible headless, so reload
    await page.context().close();
    page = await open();
  }
  await page.context().close();

  // ---- real pointer lock: mouse look, pause when the lock is lost, resume
  page = await open('', { lock: true });
  await page.locator('#m button').first().click(); await sleep(500);
  const locked = await page.evaluate(() => !!document.pointerLockElement);
  const before = await S(page);
  const pace = await page.evaluate(() => new Promise(done => { let n = 0; const f = () => { n++; requestAnimationFrame(f); }; requestAnimationFrame(f); setTimeout(() => done(n), 2000); }));
  results.pointerLockFramesIn2s = pace;
  await page.evaluate(() => document.exitPointerLock()); await sleep(400);
  check('pointer lock: losing it pauses', locked && (await S(page))[0] == 2 && (await page.locator('#m h1').textContent()) == 'PAUSED', 'lock granted: ' + locked + '; frames delivered in 2 s while locked: ' + pace + ' (headless artefact, expected about 120)');
  const paused = await S(page);
  await page.locator('#m button').first().click(); await sleep(400);
  const resumed = await S(page);
  check('pointer lock: Resume continues the same game', resumed[0] == 1 && resumed[6] == paused[6] && resumed[5] == paused[5] && before[0] == 1, 'wave ' + paused[6] + ' -> ' + resumed[6]);
  await page.context().close();

  // ---- phone: touch thumbs (emulated touch screen, 844x390 landscape)
  page = await open('', { viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  await page.locator('#m button').first().tap();
  await sleep(500);
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(p => ({ x: p[0], y: p[1], id: p[2] })) });
  const t0 = await S(page);
  await touch('touchStart', [[150, 300, 1]]);
  await touch('touchMove', [[150, 240, 1]]);            // left thumb pushed up = forward
  await sleep(700);
  const t1 = await S(page);
  check('touch: left thumb moves', Math.hypot(t1[1] - t0[1], t1[2] - t0[2]) > 1, 'moved ' + Math.hypot(t1[1] - t0[1], t1[2] - t0[2]).toFixed(2) + ' cells');
  await touch('touchStart', [[150, 240, 1], [650, 200, 2]]);
  await touch('touchMove', [[150, 240, 1], [720, 200, 2]]);   // right thumb dragged right = turn right
  await sleep(300);
  const t2 = await S(page);
  check('touch: right thumb turns', t2[3] > t1[3] + .3, 'angle ' + t1[3].toFixed(2) + ' -> ' + t2[3].toFixed(2));
  await shot(page, '05-phone-touch.png');
  await touch('touchEnd', []);
  await sleep(300);
  const t3 = await S(page), t4 = (await sleep(300), await S(page));
  check('touch: releasing stops the player', Math.hypot(t4[1] - t3[1], t4[2] - t3[2]) < .3);
  await page.context().close();

  // ---- portrait phone renders
  page = await open('?demo=1', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await sleep(5000);
  await shot(page, '06-phone-portrait.png');
  await page.context().close();

  if (only != 'shots') {
    // ---- lose: stand still until the shield is gone
    page = await open();
    await page.locator('#m button').first().click();
    const idleFrom = Date.now();
    await page.waitForFunction(() => window.__s()[0] == 3, null, { timeout: 180000 }).catch(() => {});
    let s = await S(page);
    check('lose: idle player ends with SHIELD DOWN', s[0] == 3 && s[4] == 0 && (await page.locator('#m h1').textContent()) == 'SHIELD DOWN', 'shield ' + s[4] + ' after ' + ((Date.now() - idleFrom) / 1000).toFixed(0) + ' s standing still');
    await shot(page, '07-lose.png');
    await page.locator('#m button').first().click(); await sleep(400);
    s = await S(page);
    check('restart from the end screen', s[0] == 1 && s[4] == 100 && s[5] == 0);
    await page.context().close();

    // ---- win: the demo bot (autopilot on the tour path, aims at visible robots) clears all waves
    for (const m of [0, 1]) {
      page = await open('?demo=1&map=' + m);
      const began = Date.now();
      await page.waitForFunction(() => window.__s()[0] == 3, null, { timeout: 240000 }).catch(() => {});
      s = await S(page);
      check('win: demo bot clears map ' + m, s[0] == 3 && (await page.locator('#m h1').textContent()) == 'ARENA CLEAR', 'score ' + s[5] + ' after ' + ((Date.now() - began) / 1000).toFixed(0) + ' s');
      if (m == 0) await shot(page, '08-win.png');
      await page.context().close();
    }

    // ---- bench: scripted camera path, no input
    for (const q of ['', '&q=0', '&q=1', '&q=3']) for (const m of [0, 1]) {
      const query = '?bench=1&secs=10&map=' + m + q;
      page = await open(query);
      await page.waitForFunction(() => window.__bench, null, { timeout: 60000 });
      const r = await page.evaluate(() => window.__bench);
      results.bench.push({ query, ...r });
      console.log('BENCH', query, JSON.stringify(r));
      if (!q && m == 0) await shot(page, '09-bench-result.png');
      await page.context().close();
    }
  }
} catch (e) {
  results.errors.push('qa script: ' + e.stack);
}
check('no console errors, page errors or failed requests', results.errors.length == 0, results.errors.join(' | '));
if (only != 'shots') fs.writeFileSync(path.join(here, 'results.json'), JSON.stringify(results, null, 1) + '\n');
await browser.close();
server.close();
process.exit(results.checks.every(c => c.ok) ? 0 : 1);
