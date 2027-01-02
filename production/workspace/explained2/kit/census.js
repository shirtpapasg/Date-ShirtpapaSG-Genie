// kit/census.js: what is on screen, where, every <step> s (from P4 EP3 v2's p4ep03/census.js, made shareable for P4 EP1/EP2 v-next).
//   NODE_PATH=$(npm root -g) node ../kit/census.js <epdir> <out.json> [step=.25] [nodir=1] [part=1]
// nodir=1 records the BASE staging (?nodir: the director camera off) for kit/plan_shots.py; nodir=0 the final picture (checks).
// Per sample: t, sc (scene), chars {who: {name, b: tight body box, h: head box, rows: the alpha extent in 12 row bands}} (buddies, GLITCH,
// Uncle Lim, Chilli: from the paintings' alpha), cards [boxes of cards / panels, not bubbles; a 5th value 1 = fixed on the screen (DHUD)],
// labs [boxes of words drawn in the world (not bubbles, not the HUD): label pills, captions, comic words], mir [mirrored words],
// bub [the speech-bubble page keys on screen], hud (count), faces [data-face boxes of guests], hel [buddy helmet paint found],
// sfx [[word, l, t, r, b]: the comic sound-words (data-sfx)], dir (the director camera), cam [the base camera values applied in the frame].
// The checks that read it: kit/plan_shots.py (framing), kit/staging_check.py (GLITCH >= 60 px from a buddy, guests only in their moment,
// no mirrored words, no bike helmet outside the riding windows).
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const [dir0 = '.', out = 'out/census.json', stepS = '.25', nodir = '1', PART = '1'] = process.argv.slice(2), dir = path.resolve(dir0), step = +stepS;
(async () => {
  const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'], args: ['--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.join(dir, 'page.html') + '?part=' + PART + (nodir === '1' ? '&nodir' : '')); await p.waitForFunction(() => window.READY === true, null, { timeout: 120000 });
  await p.evaluate(async () => { window._HB = {};
    for (const im of document.querySelectorAll('image[id^="s_"]')) { const id = im.id.slice(2); if (!/^(pip|momo|basil|glitch|lim|chilli)/.test(id)) continue; const I = new Image(); I.src = im.getAttribute('href');
      try { await I.decode(); } catch (e) { continue; } const c = document.createElement('canvas'), W = c.width = I.naturalWidth, H = c.height = I.naturalHeight, g = c.getContext('2d'); g.drawImage(I, 0, 0);
      const d = g.getImageData(0, 0, W, H).data, A = (x, y) => d[(y * W + x) * 4 + 3] > 128; let y0 = H, y1 = -1, x0 = W, x1 = -1;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (A(x, y)) { if (y < y0) y0 = y; if (y > y1) y1 = y; if (x < x0) x0 = x; if (x > x1) x1 = x; }
      if (y1 < 0) continue; const sx = +im.getAttribute('width') / W, sy = +im.getAttribute('height') / H;
      const rows = []; for (let k = 0; k < 12; k++) { const ya = y0 + (y1 - y0) * k / 12, yb = y0 + (y1 - y0) * (k + 1) / 12; let l = W, r = -1; for (let y = Math.round(ya); y < yb; y += 2) for (let x = 0; x < W; x += 2) if (A(x, y)) { if (x < l) l = x; if (x > r) r = x; } rows.push(r < 0 ? null : [l * sx, r * sx]); }
      window._HB[id] = { body: { l: x0 * sx, r: x1 * sx, t: y0 * sy, b: y1 * sy }, rows, y0: y0 * sy, y1: y1 * sy }; } });
  const END = await p.evaluate(() => TL.END), N = Math.ceil(END / step), all = [];
  for (let i0 = 0; i0 < N; i0 += 40) all.push(...await p.evaluate(([i0, i1, step]) => { const res = [];
    const vis = (el) => { let op = 1; for (let e = el; e && e.id !== 'dyn' && e.tagName; e = e.parentNode) { const tn = e.tagName.toLowerCase(); if (['mask', 'clippath', 'defs', 'pattern', 'symbol', 'filter'].includes(tn)) return -1;
      const o = e.getAttribute && e.getAttribute('opacity'); if (o !== null && o !== undefined && o !== '') op *= +o; } return op; };
    const r1 = (v) => Math.round(v), box = (B) => [r1(B.l), r1(B.t), r1(B.r), r1(B.b)];
    const mapBox = (M, B) => { const P = [[B.l, B.t], [B.r, B.t], [B.l, B.b], [B.r, B.b]].map(([x, y]) => new DOMPoint(x, y).matrixTransform(M)); return { l: Math.min(...P.map((q) => q.x)), r: Math.max(...P.map((q) => q.x)), t: Math.min(...P.map((q) => q.y)), b: Math.max(...P.map((q) => q.y)) }; };
    const inside = (el, sel) => { for (let e = el; e && e.id !== 'dyn'; e = e.parentNode) if (e.matches && e.matches(sel)) return true; return false; };
    for (let i = i0; i < i1; i++) { const t = i * step; window.render(t); const dyn = document.getElementById('dyn'); const chars = {}, cards = [], labs = [], mir = [], faces = []; let hud = 0;
      for (const u of dyn.querySelectorAll('use')) { const hr = u.getAttribute('href') || ''; const m = hr.match(/^#s_((pip|momo|basil|glitch|lim|chilli)\w*)$/); if (!m) continue; const v = vis(u); if (v < .3) continue;
        const M = u.getScreenCTM(), H = window._HB[m[1]]; if (!M || !H) continue; const B = mapBox(M, H.body); if (B.b - B.t < 30 || B.r < 0 || B.l > 1920 || B.b < 0 || B.t > 1080) continue;
        const hh = (H.y1 - H.y0) * .42, head = mapBox(M, { l: H.body.l, r: H.body.r, t: H.y0, b: H.y0 + hh });
        const rows = H.rows.map((rw, k) => rw ? box(mapBox(M, { l: rw[0], r: rw[1], t: H.y0 + (H.y1 - H.y0) * k / 12, b: H.y0 + (H.y1 - H.y0) * (k + 1) / 12 })) : null).filter(Boolean);
        const who = m[2], area = (B.r - B.l) * (B.b - B.t), cur = chars[who];
        if (cur) { // a guest drawn in layers (GLITCH's body + wheels, Chilli's body + face): one box round all of them; a second buddy of the same kind: the bigger
          if (who === 'glitch' || who === 'chilli') { const cb = cur.b; cur.b = [r1(Math.min(cb[0], B.l)), r1(Math.min(cb[1], B.t)), r1(Math.max(cb[2], B.r)), r1(Math.max(cb[3], B.b))]; cur.rows.push(...rows); if (area > cur.area) { cur.h = box(head); cur.area = r1(area); } continue; }
          if (cur.area >= area) continue; }
        chars[who] = { name: m[1], b: box(B), h: box(head), rows, area: r1(area) }; }
      for (const g of dyn.querySelectorAll('[data-face]')) { if (vis(g) < .3) continue; const R = g.getBoundingClientRect(); if (R.width < 6) continue; faces.push([g.getAttribute('data-face'), r1(R.left), r1(R.top), r1(R.right), r1(R.bottom)]);
        const who = g.getAttribute('data-face'); if (chars[who]) chars[who].h = [r1(R.left), r1(R.top), r1(R.right), r1(R.bottom)]; }
      for (const e of dyn.querySelectorAll('rect[rx], text')) { if (inside(e, '[data-bub]') || vis(e) < .3) continue; const R = e.getBoundingClientRect(); if (R.width < 4) continue;
        const isHud = inside(e, '[data-hud]'), tn = e.tagName.toLowerCase(), B = [r1(R.left), r1(R.top), r1(R.right), r1(R.bottom)];
        if (tn === 'text') { const tx = (e.textContent || '').trim(); if (!tx) continue; const M = e.getScreenCTM(); if (M && M.a * M.d - M.b * M.c < 0) mir.push([tx.slice(0, 30), ...B]);
          if (isHud) hud++; else if (R.right > 0 && R.left < 1920 && R.bottom > 0 && R.top < 1080) labs.push(B); continue; }
        if (isHud && e.getAttribute('fill') !== 'none' && R.width >= 100 && R.height >= 40 && R.width <= 1800) { cards.push([...B, 1]); continue; }   // a screen-fixed pill (the place chip, the score bar): no face under it in a new framing
        if (e.getAttribute('fill') === 'none' || R.width < 120 || R.height < 80 || R.width > 1800) { if (isHud) hud++; continue; } cards.push(isHud ? [...B, 1] : B); }
      for (const g of dyn.querySelectorAll('[data-fixcard]')) { if (vis(g) < .3) continue; const R = g.getBoundingClientRect(); if (R.width > 20) cards.push([r1(R.left), r1(R.top), r1(R.right), r1(R.bottom), 1]); }   // a screen overlay (a face cam)
      const sfx = []; for (const g of dyn.querySelectorAll('[data-sfx]')) { const tx = g.querySelector('text'); if (!tx || vis(tx) < .3) continue; const R = tx.getBoundingClientRect(); if (R.width < 4) continue; sfx.push([g.getAttribute('data-sfx'), r1(R.left), r1(R.top), r1(R.right), r1(R.bottom)]); }
      const bub = [...new Set([...dyn.querySelectorAll('[data-bub]')].map((e) => e.getAttribute('data-bub')))];
      const html = dyn.innerHTML, hel = (html.match(/url\(#(hBas|hLil|hSun)|fill="#8B5CF6" stroke="#2B2147" stroke-width="9"/) || [])[0] || '';
      res.push({ t: +t.toFixed(2), sc: window._S.name, chars, cards, labs: labs.slice(0, 250), mir: mir.slice(0, 6), hud, bub, faces, hel, dir: window._DIR ? window._DIR.map((v) => +v.toFixed(3)) : null, sfx, cam: (window._CAMLOG || []).slice(0, 12).map((c) => c.map((v) => +v.toFixed(3))) }); }
    return res; }, [i0, Math.min(N, i0 + 40), step]));
  fs.writeFileSync(path.resolve(out), JSON.stringify(all)); console.log(all.length, 'samples ->', out, errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no page errors'); await b.close(); })();
