// bud8check.js [out.txt]: the OFFICIAL BUDDY POSES check (teacher, 29 Dec 2026). For every shot, at 12 times: which picture each buddy shows
// (it must be one of the 18 in bud8/: no old painting, no folded arms), that nothing else is drawn inside a buddy's group (no code face,
// mouth, arm or item). Writes the pose table.   NODE_PATH=$(npm root -g) node bud8check.js qa/buddy_poses_ep08.txt
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const out = process.argv[2]; const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const r = await p.evaluate(() => { const rows = [], bad = []; let n = 0; const dyn = document.getElementById('dyn');
    for (const s of SHOTPOSE8()) { const seen = {}; for (let i = 0; i < 12; i++) { const t = s.t0 + (s.t1 - s.t0) * (.02 + .08 * i); window._POSE = []; try { window.render(t); } catch (e) { bad.push(`shot ${s.i}: ERR ${e.message}`); continue; }
        for (const q of window._POSE) { if (!/^(pip|momo|basil)$/.test(q.who)) continue; n++; (seen[q.who] = seen[q.who] || new Set()).add(q.name.replace(q.who + '_o_', '')); if (!/_o_/.test(q.name) || !BUD8[q.name]) bad.push(`shot ${s.i} ${s.id}: ${q.who} drawn from ${q.name}`); }
        for (const u of dyn.querySelectorAll('use')) { const h = u.getAttribute('href') || '', m = h.match(/^#s_((pip|momo|basil)_\w+)$/); if (!m) continue; if (!BUD8[m[1]]) bad.push(`shot ${s.i} ${s.id}: old picture ${m[1]} on screen`);
          else { if (u.parentNode.children.length !== 1) bad.push(`shot ${s.i} ${s.id}: ${u.parentNode.children.length - 1} thing(s) drawn with ${m[1]} in its own group`); } } }
      rows.push({ i: s.i, id: s.id, pip: seen.pip ? [...seen.pip].join('+') : '', momo: seen.momo ? [...seen.momo].join('+') : '', basil: seen.basil ? [...seen.basil].join('+') : '' }); }
    window._POSE = null; return { rows, bad: [...new Set(bad)], n }; });
  const L = ['S1 EP8 buddy poses (bud8check.js): shot, id, Pip, Momo, Basil (blank = not in the shot)', ...r.rows.filter((q) => q.pip || q.momo || q.basil).map((q) => `${String(q.i).padStart(3)}  ${q.id.padEnd(12)} ${q.pip.padEnd(10)} ${q.momo.padEnd(10)} ${q.basil}`)];
  const cnt = {}; for (const q of r.rows) for (const w of ['pip', 'momo', 'basil']) if (q[w]) for (const ps of q[w].split('+')) cnt[w + '_' + ps] = (cnt[w + '_' + ps] || 0) + 1;
  L.push('uses per picture: ' + Object.keys(cnt).sort().map((k) => `${k} ${cnt[k]}`).join(', '));
  const sum = `BUDDY POSE CHECK: ${r.n} buddy draws in ${r.rows.filter((q) => q.pip || q.momo || q.basil).length} shots; not an official picture or something drawn over it: ${r.bad.length}`; L.push(sum); for (const b of r.bad.slice(0, 30)) L.push('  ' + b);
  if (out) fs.writeFileSync(out, L.join('\n') + '\n'); console.log(L.slice(-2 - Math.min(30, r.bad.length)).join('\n')); await br.close(); })();
