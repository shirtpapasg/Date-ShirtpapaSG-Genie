// kit/shot_check.js <epdir> <out.json> [step=.1] [part=1]: the STAGED-SHOT census (29 Nov 2026; kit/stage.js). Samples the page every
// <step> s, plus the last frame before and the first frame after every cut, and records for each sample: the shot (window.SHOTLIST, the
// data-shot marker), each character on screen with its painted (alpha) body box and HEAD box (buddies: the alpha extent of the top 45 % of
// the painting, plus Basil's deerstalker, data-hat; GLITCH: all his painted parts, the top 50 %, antenna included; a guest: its data-face
// box), every speech-bubble page (data-bub: the bubble with its tail), every comic sound-word (data-sfx) and every label card (data-lab).
// qa/shot_rules.py reads it with the timeline and checks the six rules of the staged-shot method.
//   NODE_PATH=$(npm root -g) node ../kit/shot_check.js . out/shot_census.json .1
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [dir0 = '.', out = 'out/shot_census.json', stepS = '.1', PART = '1'] = process.argv.slice(2), dir = path.resolve(dir0), step = +stepS;
(async () => {
  const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'], args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(dir, 'page.html') + '?part=' + PART); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  // each painting's alpha box and the alpha extent of its top band (image units)
  await p.evaluate(async () => { window._AB = {};
    for (const im of document.querySelectorAll('image[id^="s_"]')) { const id = im.id.slice(2); if (!/^(pip|momo|basil|glitch|lim|chilli)/.test(id)) continue; const I = new Image(); I.src = im.getAttribute('href');
      try { await I.decode(); } catch (e) { continue; } const c = document.createElement('canvas'), W = c.width = I.naturalWidth, H = c.height = I.naturalHeight, g = c.getContext('2d'); g.drawImage(I, 0, 0);
      const d = g.getImageData(0, 0, W, H).data, A = (x, y) => d[(y * W + x) * 4 + 3] > 100; let y0 = H, y1 = -1, x0 = W, x1 = -1;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (A(x, y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
      if (y1 < 0) continue; const band = /^glitch/.test(id) ? .5 : .45, yb = y0 + band * (y1 - y0); let hl = W, hr = -1;
      for (let y = y0; y < yb; y += 2) for (let x = 0; x < W; x += 2) if (A(x, y)) { if (x < hl) hl = x; if (x > hr) hr = x; }
      window._AB[id] = { W, H, x0, x1, y0, y1, yb, hl, hr }; } });
  const shots = await p.evaluate(() => window.SHOTLIST ? window.SHOTLIST() : []), END = await p.evaluate(() => TL.END);
  const ts = []; for (let t = 0; t < END - .02; t += step) ts.push(+t.toFixed(3));
  for (const s of shots.slice(1)) ts.push(+(Math.ceil(s.t0 * 30 - 1e-6) / 30 - 1 / 30 + .001).toFixed(4), +(Math.ceil(s.t0 * 30 - 1e-6) / 30 + .001).toFixed(4));
  ts.sort((a, b) => a - b);
  const samples = [];
  for (let i = 0; i < ts.length; i += 50) samples.push(...await p.evaluate((T) => T.map((t) => { window.render(t); const dyn = document.getElementById('dyn');
    const vis = (el) => { let op = 1; for (let e = el; e && e.id !== 'dyn' && e.tagName; e = e.parentNode) { const tn = e.tagName.toLowerCase(); if (['mask', 'clippath', 'defs', 'pattern', 'symbol', 'filter'].includes(tn)) return 0;
        const o = e.getAttribute && e.getAttribute('opacity'); if (o !== null && o !== undefined && o !== '') op *= +o; if (e.getAttribute && e.getAttribute('data-layer') === 'bg') return -1; } return op; };
    const R4 = (R) => [Math.round(R.left), Math.round(R.top), Math.round(R.right), Math.round(R.bottom)];
    const sh = dyn.querySelector('[data-shot]'), chars = {};
    const merge = (who, key, bx) => { const c = chars[who] = chars[who] || {}; c[key] = c[key] ? [Math.min(c[key][0], bx[0]), Math.min(c[key][1], bx[1]), Math.max(c[key][2], bx[2]), Math.max(c[key][3], bx[3])] : bx; };
    for (const u of dyn.querySelectorAll('use[href^="#s_"]')) { const id = u.getAttribute('href').slice(3), A = window._AB[id]; if (!A) continue; const v = vis(u); if (v < .3) continue;
      const cp = u.closest('[clip-path]'); if (cp && /hatPaw|#s4|#fc/.test(cp.getAttribute('clip-path'))) continue;   // a paw over the hat, the score bar's face chips, a face cam
      if (u.closest('[data-hud]')) continue;
      const who = id.split('_')[0], M = u.getScreenCTM(); if (!M) continue;
      const pt = (x, y) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f];
      const box = (xa, xb, ya, yb2) => { const P = [pt(xa, ya), pt(xb, ya), pt(xa, yb2), pt(xb, yb2)]; return [Math.round(Math.min(...P.map((q) => q[0]))), Math.round(Math.min(...P.map((q) => q[1]))), Math.round(Math.max(...P.map((q) => q[0]))), Math.round(Math.max(...P.map((q) => q[1])))]; };
      const sx = +((document.getElementById('s_' + id) || {}).getAttribute ? document.getElementById('s_' + id).getAttribute('width') : A.W) / A.W, sy = sx;
      merge(who, 'body', box(A.x0 * sx, A.x1 * sx, A.y0 * sy, A.y1 * sy));
      // the frozen-pose check (29 Nov 2026): the painting drawn and its exact screen transform. The same painting with the same transform is
      // the same pixels, so a run of equal signatures is a frozen pose; rot / tx / ty measure the motion of a raised-arm pose
      { const c = chars[who]; c.sig = (c.sig || '') + id + ':' + [M.a, M.b, M.c, M.d].map((v) => v.toFixed(4)).join(',') + ',' + M.e.toFixed(1) + ',' + M.f.toFixed(1) + ';';
        if (!c.pose) { c.pose = id; c.rot = +(Math.atan2(M.b, M.a) * 180 / Math.PI).toFixed(2); c.tx = +M.e.toFixed(1); c.ty = +M.f.toFixed(1); } }
      if (who === 'glitch') merge(who, 'parts', box(A.x0 * sx, A.x1 * sx, A.y0 * sy, A.y1 * sy)); else merge(who, 'head', box(A.hl * sx, A.hr * sx, A.y0 * sy, A.yb * sy)); }
    if (chars.glitch) { const g = chars.glitch.body; chars.glitch.head = [g[0], g[1], g[2], Math.round(g[1] + .5 * (g[3] - g[1]))]; }
    for (const h of dyn.querySelectorAll('[data-hat]')) { if (vis(h) < .3 || h.closest('[data-hud]')) continue; const hc = h.closest('[clip-path]'); if (hc && /#s4|#fc/.test(hc.getAttribute('clip-path'))) continue; let hb = null; for (const q of h.querySelectorAll('path, circle')) { const cq = q.closest('[clip-path]'); if (cq && h.contains(cq)) continue; const R = q.getBoundingClientRect(); if (R.width < 1) continue; const r = R4(R); hb = hb ? [Math.min(hb[0], r[0]), Math.min(hb[1], r[1]), Math.max(hb[2], r[2]), Math.max(hb[3], r[3])] : r; }   // the hat's visible outline only (the tweed stripes inside its clip paths are not measured)
      if (hb && chars.basil) { merge('basil', 'head', hb); chars.basil.hat = hb; } }
    for (const f of dyn.querySelectorAll('[data-face]')) { const who = f.getAttribute('data-face'); if (who === 'glitch' || vis(f) < .3) continue; const R = f.getBoundingClientRect(); if (R.width > 2) merge(who, 'head', R4(R)); }
    const bub = []; for (const g of dyn.querySelectorAll('[data-bub]')) { if (vis(g) < .3) continue; const R = g.getBoundingClientRect(); if (R.width > 4) bub.push([g.getAttribute('data-bub'), ...R4(R)]); }
    const sfx = []; for (const g of dyn.querySelectorAll('[data-sfx]')) { const tx = g.querySelector('text'); if (!tx || vis(tx) < .3) continue; const R = g.getBoundingClientRect(); if (R.width > 4) sfx.push([g.getAttribute('data-sfx'), ...R4(R)]); }
    // GLITCH's screen eyes are a face (teacher, 29 Nov: "fix the eyes"): anything in his screen readout (data-gscr) that overlaps them
    const geyes = []; for (const e of dyn.querySelectorAll('[data-geyes]')) { if (vis(e) < .3) continue; const E = e.getBoundingClientRect(); if (E.width < 2) continue; let cov = 0;
      const g = e.parentNode.querySelector('[data-gscr]');
      if (g) for (const q of g.querySelectorAll('rect, path, text, circle, ellipse')) { const Q = q.getBoundingClientRect(); const ix = Math.max(0, Math.min(E.right, Q.right) - Math.max(E.left, Q.left)), iy = Math.max(0, Math.min(E.bottom, Q.bottom) - Math.max(E.top, Q.top));
        if (ix * iy > 0 && !(q.tagName === 'rect' && Q.width > E.width * 1.5 && Q.height > E.height * 1.5 && q.getAttribute('opacity') && +q.getAttribute('opacity') < .2)) cov = Math.max(cov, ix * iy / (E.width * E.height)); }
      geyes.push([...R4(E), +cov.toFixed(3)]); }
    // ART CHECKS (29 Nov 2026, the live P4 EP3): Basil painted only (each Basil sprite's image file; any code-drawn hat), Pip's goggles whole
    const art = { basilSprites: [], codeHat: 0, gog: [] };
    for (const u of dyn.querySelectorAll('use[href^="#s_basil"]')) { if (vis(u) < .3 || u.closest('[data-hud]')) continue; const cp = u.closest('[clip-path]'); if (cp && /#s4|#fc|hatPaw/.test(cp.getAttribute('clip-path'))) continue;
      const im = document.getElementById(u.getAttribute('href').slice(1)); art.basilSprites.push((im && (im.getAttribute('href') || '')).replace(/^.*\//, '')); }
    for (const h of dyn.querySelectorAll('[data-hat]')) if (vis(h) >= .3 && !h.closest('[data-hud]')) art.codeHat++;
    for (const g of dyn.querySelectorAll('[data-gog]')) { if (vis(g) < .3) continue; const L = [...g.querySelectorAll('rect')].filter((r) => (r.getAttribute('fill') || '').includes('gLens')).map((r) => r.getBoundingClientRect());
      if (!L.length) continue; const top = g.parentNode; let cov = 0, after = false;
      for (const e of top.querySelectorAll('*')) { if (e === g) { after = true; continue; } if (!after || g.contains(e) || !['path', 'ellipse', 'circle', 'rect', 'use'].includes(e.tagName)) continue;
        const Q = e.getBoundingClientRect(); for (const R of L) { const ix = Math.max(0, Math.min(R.right, Q.right) - Math.max(R.left, Q.left)), iy = Math.max(0, Math.min(R.bottom, Q.bottom) - Math.max(R.top, Q.top)); cov = Math.max(cov, ix * iy / Math.max(1, R.width * R.height)); } }
      art.gog.push(+cov.toFixed(3)); }
    const lab = []; for (const g of dyn.querySelectorAll('[data-lab]')) { if (vis(g) < .3) continue; const R = g.getBoundingClientRect(); if (R.width > 4) lab.push(R4(R)); }
    return { t, shot: sh ? +sh.getAttribute('data-shot') : 0, kind: sh ? sh.getAttribute('data-kind') : '', chars, bub, sfx, lab, geyes, art }; }), ts.slice(i, i + 50)));
  fs.writeFileSync(path.resolve(out), JSON.stringify({ shots, END, samples, errors: errs.slice(0, 20) }));
  console.log(samples.length, 'samples,', shots.length, 'shots,', errs.length, 'page errors'); await b.close(); })();
