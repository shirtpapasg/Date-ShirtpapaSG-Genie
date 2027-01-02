// qa_reel.js (reels 2-7, shared; from reel1/qa_reel.js): the reel's own frame-by-frame checks (every frame at 30 fps), standing in for the episode-format scans that need a
// tl_p<part>.json / shot census (qa/shot_rules.py, qa/facing_scan.js). Checks:
//  1. a buddy that speaks shows only its talking painting (<who>_sit_closed|half|wide[_blink]) (shot_rules' moving-mouth rule)
//  2. Dr Shortcut (person2): no arm asked past its cap (armOver), arm length on screen <= B2ARM; exactly two arms drawn
//  3. every word (<text>) wholly inside the frame and inside the text safe zone (y 250 .. 1520), at full opacity or fading
//  4. every speaker is on screen while they speak; nothing travels sideways (so no facing check is needed): reported if anything does
//   NODE_PATH=$(npm root -g) node reels/common/qa_reel.js N   (reels 2-7: GLITCH has no talking painting, so rule 1 skips him; rule 4 finds him by his _POSE entry)
const { chromium } = require('playwright'); const path = require('path');
(async () => { const b = await chromium.launch({ args: ['--allow-file-access-from-files'] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } }); const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'warning') errs.push(m.text()); });
  await p.goto('file://' + path.join(__dirname, '..', 'reel' + process.argv[2], 'page.html')); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const res = await p.evaluate(() => { const bad = { mouth: [], arms: [], text: [], speaker: [], travel: [] }, lastX = {}; let frames = 0;
    for (let f = 0; f < 750; f++) { const t = f / 30; window.render(t); frames++;
      for (const q of window._POSE) { const L = Object.values(TL.lines).find((L) => L.who === q.who && t >= L.t && t < L.end); if (L && q.who !== 'glitch' && !/_sit_(closed|half|wide)(_blink)?$|_sit_blink$/.test(q.name)) bad.mouth.push(`${t.toFixed(2)} ${q.who} ${q.name}`);
        if (lastX[q.who] !== undefined && Math.abs(q.x - lastX[q.who]) > 2) bad.travel.push(`${t.toFixed(2)} ${q.who}`); lastX[q.who] = q.x; }
      for (const F of window._B2) { const arms = F.parts.filter((q) => q.k === 'arm').length; if (arms !== 2 || F.armOver.some((v) => v) || F.armAsk.some((v) => v > F.cap + .002)) bad.arms.push(`${t.toFixed(2)} arms=${arms} ask=${F.armAsk} over=${F.armOver}`); }
      for (const e of document.querySelectorAll('#dyn text')) { let op = 1; for (let g = e; g && g.id !== 'dyn'; g = g.parentNode) { const o = g.getAttribute && g.getAttribute('opacity'); if (o) op *= +o; } if (op < .5) continue;
        const R = e.getBoundingClientRect(); if (R.width < 2) continue; if (R.left < 0 || R.right > 1080 || R.top < 250 || R.bottom > 1520) bad.text.push(`${t.toFixed(2)} "${e.textContent.slice(0, 30)}" ${Math.round(R.left)},${Math.round(R.top)}-${Math.round(R.right)},${Math.round(R.bottom)}`); }
      for (const L of Object.values(TL.lines)) if (t >= L.t && t < L.end) { const on = L.who === 'dr' ? window._B2.length > 0 : window._POSE.some((q) => q.who === L.who); if (!on) bad.speaker.push(`${t.toFixed(2)} ${L.who}`); } }
    return { frames, bad }; });
  await b.close(); console.log('frames', res.frames);
  for (const [k, v] of Object.entries(res.bad)) console.log(k.padEnd(8), v.length ? `${v.length} frame(s): ${[...new Set(v)].slice(0, 8).join(' | ')}` : 'ok');
  console.log('page errors / warnings', errs.length ? [...new Set(errs)].join(' | ') : 'none'); })();
