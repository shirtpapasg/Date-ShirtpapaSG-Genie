// gst8check.js [out.txt]: THE GUESTS' PICTURES check (teacher, 29 Dec 2026). For every shot, at 12 times: which guests are drawn from the
// teacher's pictures (gst8/: front or side view, which mouth frames) and which are still the code figure (the pose the pictures do not
// have). Writes the table.   NODE_PATH=$(npm root -g) node gst8check.js qa/guest_pictures_ep08.txt
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const out = process.argv[2]; const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const r = await p.evaluate(() => { const rows = [], S = SHOTLIST(), ids = SHOTPOSE8(); let np = 0, nc = 0;
    for (const s of S) { const pic = {}, code = {}; for (let i = 0; i < 12; i++) { const t = s.t0 + (s.t1 - s.t0) * (.02 + .08 * i); window._G8 = []; window.render(t);
        for (const g of window._G8) { if (typeof g.who !== "string") continue; if (g.pic) { np++; const a = pic[g.who] = pic[g.who] || { key: g.key, fr: new Set(), sp: 0, h: Math.round(g.h) }; a.fr.add(g.fr || "-"); a.sp |= g.sp; } else { nc++; code[g.who] = { pose: g.pose, h: Math.round(g.h) }; } } }
      window._G8 = null; rows.push({ i: s.i, id: (ids.find((q) => q.i === s.i) || {}).id, t0: s.t0, kind: s.kind, label: s.label, pic: Object.entries(pic).map(([w, a]) => `${w}=${a.key}${a.sp ? "[talks " + [...a.fr].sort().join(",") + "]" : ""}`), code: Object.entries(code).map(([w, a]) => `${w}(${a.pose})`) }); }
    return { rows, np, nc }; });
  const mmss = (t) => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, "0")}`;
  const L = ['S1 EP8 guests (gst8check.js): shot, id, body time; PICTURE = drawn from the teacher\'s picture; CODE = still the code figure (pose the pictures do not have)'];
  for (const q of r.rows) if (q.pic.length || q.code.length) L.push(`${String(q.i).padStart(3)}  ${String(q.id).padEnd(11)} ${mmss(q.t0).padEnd(7)} PICTURE: ${q.pic.join(" ") || "-"}   CODE: ${q.code.join(" ") || "-"}   | ${String(q.label).slice(0, 120)}`);
  const sp = r.rows.filter((q) => q.pic.length && !q.code.length).length, sc = r.rows.filter((q) => q.code.length).length;
  L.push(`GUEST PICTURE CHECK: ${sp} shots show only pictures; ${sc} shots still have a code figure`);
  if (out) fs.writeFileSync(out, L.join('\n') + '\n'); console.log(L.join('\n')); await br.close(); })();
