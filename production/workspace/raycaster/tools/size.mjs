// Size report + budget gate. Exit code 1 when the core bundle is over budget.
//   node tools/size.mjs            build in memory and report
// "Core bundle" = what the browser must download before anything is on screen: dist/index.html (engine inlined).
// Maps, sprites and audio are fetched afterwards and are listed separately; they do not count.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { bundle, gz, root, minifyHTML } from './build.mjs';

const BUDGET = 12 * 1024, STRETCH = 8 * 1024;
const b = bundle();
const row = (name, raw, min, gzipped) => console.log(name.padEnd(34) + String(raw).padStart(8) + String(min ?? '').padStart(9) + String(gzipped).padStart(9));
console.log('file'.padEnd(34) + '     raw' + ' minified' + '  gzipped');
console.log('-'.repeat(60));
row('src/index.html', Buffer.byteLength(b.html), Buffer.byteLength(b.minHtml), gz(b.minHtml));
row('src/engine.js', Buffer.byteLength(b.js), Buffer.byteLength(b.minJs), gz(b.minJs));
const core = gz(b.out), onDisk = path.join(root, 'dist/index.html');
row('CORE BUNDLE  dist/index.html', Buffer.byteLength(b.html) + Buffer.byteLength(b.js), Buffer.byteLength(b.out), core);
console.log('   brotli (for reference)'.padEnd(51) + String(zlib.brotliCompressSync(Buffer.from(b.out)).length).padStart(9));
if (!fs.existsSync(onDisk) || fs.readFileSync(onDisk, 'utf8') != b.out) console.log('   note: dist/index.html is missing or stale, run node tools/build.mjs');
console.log('-'.repeat(60));
let assets = 0, assetsGz = 0;
const walk = dir => { for (const f of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) { const rel = path.join(dir, f.name); if (f.isDirectory()) { walk(rel); continue; }
  let data = fs.readFileSync(path.join(root, rel)), min = data;
  if (rel.endsWith('.json')) min = Buffer.from(JSON.stringify(JSON.parse(data)));
  const g = rel.endsWith('.png') ? min.length : gz(min);      // PNG is already deflated; servers do not gzip it again
  assets += min.length; assetsGz += g; row(rel, data.length, min.length, g); } };
walk('assets');
row('ASSETS TOTAL (not in the budget)', '', assets, assetsGz);
console.log('-'.repeat(60));
const pct = n => (100 * core / n).toFixed(1) + '%';
console.log('core bundle gzipped: ' + core + ' bytes');
console.log('  budget  12 KB (' + BUDGET + '): ' + (core <= BUDGET ? 'PASS' : 'FAIL') + '  ' + pct(BUDGET) + ' used, ' + (BUDGET - core) + ' bytes left');
console.log('  stretch  8 KB (' + STRETCH + '):  ' + (core <= STRETCH ? 'PASS' : 'missed') + '  ' + pct(STRETCH) + ' used, ' + (STRETCH - core) + ' bytes left');
process.exit(core <= BUDGET ? 0 : 1);
