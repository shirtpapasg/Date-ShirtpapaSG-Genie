// thumb16.js: the buddy thumbnail for P5 EP16 with every word at least 40 px inside the frame (the checker, 18 Dec 2026). It runs the
// series' ../thumb_p4ex.js unchanged except this episode's two words (smaller and moved in), from a temporary copy, and writes thumb_buddy.jpg.
//   NODE_PATH=$(npm root -g) node thumb16.js
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const src = path.join(__dirname, '..', 'thumb_p4ex.js'), tmp = path.join(__dirname, '..', '_thumb_p5ep16ex_tmp.js');
let s = fs.readFileSync(src, 'utf8'); const a = "W2('WHAT\\'S', 'INSIDE?', { s1: 140, s2: 168 })";
if (!s.includes(a)) throw new Error('the p5ep16ex entry changed: update thumb16.js');
fs.writeFileSync(tmp, s.replace(a, "[{ t: 'WHAT\\'S', x: 1216, y: 138, size: 118, fill: '#FFFFFF', rot: -3, anchor: 'end' }, { t: 'INSIDE?', x: 1220, y: 262, size: 142, fill: '#FFD60A', rot: -3, anchor: 'end' }]"));
try { execFileSync('node', [tmp, 'p5ep16ex'], { stdio: 'inherit', env: process.env }); } finally { fs.unlinkSync(tmp); }
