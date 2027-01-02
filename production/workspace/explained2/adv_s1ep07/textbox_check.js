// textbox_check.js [step=0.5] (S1 EP6 QA round 2): TEXT CROSSING ITS OWN BOX. Steps through the page (every step s, plus 0.3 s into
// every shot) and, for every <text> drawn, finds its own box: the last filled <rect> drawn before it among its earlier siblings (or its
// parents' earlier siblings, three levels up, also one level down into a sibling group) that holds the text's centre and is not a
// backdrop (under 60 % of the frame). The text's rendered rectangle (getBoundingClientRect: the real glyph run with its letter-spacing)
// must lie inside that box, 3 px clear of its left and right edges (4 % of the box's width for a box under 75 px). Lists every text that does not, once, with its first time. Not looked at: comic sound-words (their burst is a path, not a box) and text under 9 px tall (a bubble or card in the first frames of its pop-in).
//   NODE_PATH=$(npm root -g) node textbox_check.js > qa/textbox_check.txt      (exit 1 when any text crosses its box)
const { chromium } = require('playwright'); const path = require('path');
(async () => { const step = +(process.argv[2] || .5); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const { END, shots } = await p.evaluate(() => ({ END: TL.END, shots: SHOTLIST().map((s) => s.t0) })); const ts = new Set(); for (let t = 0; t < END; t += step) ts.add(Math.round(t * 100) / 100); for (const s of shots) ts.add(Math.round((s + .3) * 100) / 100);
  const T = [...ts].sort((a, b) => a - b), seen = new Map(); let nText = 0, nBoxed = 0;
  for (const t of T) { const r = await p.evaluate((t) => { window.render(t); const out = [], root = document.getElementById('dyn'); let n = 0, nb = 0;
      const boxOf = (te, tr) => { const cx = (tr.left + tr.right) / 2, cy = (tr.top + tr.bottom) / 2; let el = te;
        const ok = (q) => { if (q.tagName !== 'rect') return null; const f = q.getAttribute('fill'); if (!f || f === 'none' || q.hasAttribute('data-obst') || q.hasAttribute('data-face')) return null; const b = q.getBoundingClientRect(); if (b.width * b.height > .6 * 1920 * 1080 || b.width < 8) return null; return cx > b.left && cx < b.right && cy > b.top && cy < b.bottom ? b : null; };
        for (let lv = 0; lv < 4 && el && el !== root; lv++) { for (let s = el.previousElementSibling; s; s = s.previousElementSibling) { let b = ok(s); if (!b && s.tagName === 'g') { const ch = [...s.children].reverse(); for (const c of ch) { b = ok(c); if (b) break; } } if (b) return b; } el = el.parentElement; } return null; };
      for (const te of root.querySelectorAll('text')) { const tr = te.getBoundingClientRect(); if (te.closest('[data-sfx]') || tr.height < 9 || tr.width < 4 || tr.right < 0 || tr.left > 1920 || tr.bottom < 0 || tr.top > 1080) continue; let op = 1; for (let e = te; e && e !== root; e = e.parentElement) op *= +(e.getAttribute('opacity') || 1); if (op < .3) continue; n++;
        const b = boxOf(te, tr); if (!b) continue; nb++; const m = Math.min(3, b.width * .04), l = b.left + m - tr.left, rr = tr.right - (b.right - m); if (l > 0 || rr > 0) out.push({ txt: te.textContent.slice(0, 60), over: Math.round(Math.max(l, rr) * 10) / 10, side: l > rr ? 'left' : 'right', tw: Math.round(tr.width), bw: Math.round(b.width) }); }
      return { out, n, nb }; }, t); nText += r.n; nBoxed += r.nb;
    for (const o of r.out) { const k = o.txt + '|' + o.bw; if (!seen.has(k)) seen.set(k, { ...o, t, n: 1 }); else { const s = seen.get(k); s.n++; s.over = Math.max(s.over, o.over); } } }
  console.log(`TEXT-IN-BOX CHECK: ${T.length} sample times, ${nText} text runs seen, ${nBoxed} with a box of their own`);
  for (const o of seen.values()) console.log(`  CROSSES  first at ${String(Math.floor(o.t / 60)).padStart(2)}:${(o.t % 60).toFixed(1).padStart(4, '0')} (${o.n} samples)  "${o.txt}"  text ${o.tw} px in a box of ${o.bw} px: over the ${o.side} edge by up to ${o.over} px`);
  console.log(seen.size ? `RESULT: ${seen.size} text(s) cross their box` : 'RESULT: PASS (no text crosses its own box)'); await br.close(); process.exit(seen.size ? 1 : 0); })();
