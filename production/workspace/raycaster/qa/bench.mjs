// Quick bench runner: node qa/bench.mjs "?bench=1&secs=5&q=1" ["?bench=1..." ...]  (serves dist/ itself)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const server = http.createServer((req, res) => {
  const file = path.join(dist, req.url.split('?')[0].replace(/\/$/, '/index.html'));
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': file.endsWith('.html') ? 'text/html' : file.endsWith('.png') ? 'image/png' : 'application/json' });
  res.end(fs.readFileSync(file));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const args = process.argv.slice(2).filter(a => a[0] == '?');
const browser = await chromium.launch(process.env.CHROME_ARGS ? { args: process.env.CHROME_ARGS.split(' ') } : {});
for (const query of args.length ? args : ['?bench=1']) {
  const page = await (await browser.newContext({ viewport: { width: 960, height: 540 }, deviceScaleFactor: 1 })).newPage();
  page.on('pageerror', e => console.log('pageerror', e.message));
  await page.goto('http://127.0.0.1:' + server.address().port + '/' + query);
  await page.waitForFunction(() => window.__bench, null, { timeout: 120000 });
  console.log(query, JSON.stringify(await page.evaluate(() => window.__bench)));
  await page.context().close();
}
await browser.close(); server.close();
