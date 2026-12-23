// rulescan.js: the painted-buddy paw rules and the needle-with-float rule, shot by shot (6 samples a shot). Exit code 1 if any breaks.
//  PAW-COUNT   at most two paws of one buddy in a picture (and at most two gloved hands, two grippers)
//  PAW-BODY    a buddy's drawn paw is never in the same picture as that buddy's painted body (a painting never gets a drawn arm);
//              the head-only portrait disc (budHead) is allowed
//  PAW-LOOSE   every paw / hand / gripper insert comes in from a frame edge (none floats loose in the picture)
//  note-OWNER  (listed, not a failure) a paws-only insert with no portrait disc of the paw's owner: silent inserts, the fur colour says who
//  NEEDLE      a compass needle on water always lies on its float (the bottle cap): never a bare needle on the water
const { chromium } = require('playwright'); const path = require('path');
(async () => { const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  const errs = []; p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  const res = await p.evaluate(() => { const bad = [], seen = { paws: 0, needle: 0, pics: 0 }; window._LIMBON = 1;
    for (const s of SHOTLIST()) { const once = {}; for (let i = 0; i < 6; i++) { const t = s.t0 + (s.t1 - s.t0) * (.04 + .18 * i); window._LIMB = []; window._BUDS = []; window._ND = [];
        try { window.render(t); } catch (e) { bad.push(['ERR', s.i, t, e.message]); continue; } seen.pics++;
        const say = (rule, msg) => { if (!once[rule + msg]) { once[rule + msg] = 1; bad.push([rule, s.i, +t.toFixed(2), s.label.slice(0, 44) + ' · ' + msg]); } };
        const L = window._LIMB.filter((q) => q.x > -120 && q.x < 2040 && q.y > -120 && q.y < 1200), B = window._BUDS, N = window._ND, cnt = {}; for (const q of L) cnt[q.what] = (cnt[q.what] || 0) + 1; if (L.length) seen.paws++;
        for (const [k, n] of Object.entries(cnt)) if (n > 2) say('PAW-COUNT', n + ' x ' + k);
        for (const q of L) { if (q.loose) say('PAW-LOOSE', q.what + ' at ' + Math.round(q.x) + ',' + Math.round(q.y) + ' does not come in from a frame edge');
          if (q.what.startsWith('paw ')) { const who = q.what.slice(4); if (B.some((b) => b.who === who && !b.portrait)) say('PAW-BODY', who + "'s drawn paw with " + who + "'s painted body in the same picture");
            if (!B.some((b) => b.who === who && b.portrait)) say('note-OWNER', who + "'s paw with no portrait of " + who); } }
        if (N.includes('needle')) { seen.needle++; if (!N.includes('float')) say('NEEDLE', 'a needle on the water with no float under it'); } } }
    window._LIMBON = 0; window._BUDS = null; window._ND = null; return { bad, seen }; });
  const by = {}; for (const b of res.bad) { (by[b[0]] = by[b[0]] || []).push(b); console.log(`${b[0].padEnd(10)} shot ${b[1]} at ${b[2]} s (${b[3]})`); }
  if (errs.length) console.log('PAGE ERRORS', errs.slice(0, 3).join(' | '));
  console.log(`RULE SCAN: ${res.seen.pics} pictures, ${res.seen.paws} with an insert limb, ${res.seen.needle} with a needle on water; ` + ['PAW-COUNT', 'PAW-BODY', 'PAW-LOOSE', 'NEEDLE', 'ERR', 'note-OWNER'].map((k) => `${k} ${(by[k] || []).length}`).join(', '));
  await br.close(); process.exit(res.bad.filter((b) => !b[0].startsWith('note')).length || errs.length ? 1 : 0); })();
