// b2scan.js: the body scans for the v2 people (person2 / cast2 in e7art2.js). Every fault the teacher has reported is a measured rule here.
//   node b2scan.js exprs <file.txt> ...   scan drawings given as expressions (the model sheet, test stagings)
//   node b2scan.js shots                  scan every shot of the film at 6 times, and what moves between t and t + 0.25 s
// Rules: ARM (shoulder to mitten never over the cap: no tube arms) · LIMBS (two arms, two legs; a named person drawn once, except on a model sheet) ·
// SEAT (seated facing us: the legs are drawn over the body) · PELVIS (the bean overlaps both leg tops: no missing hips) ·
// SUPPORT (feet on the ground, or the figure says what holds it up: nobody floats) · HOLD (every thing declared with b2obj() has a mitten
// on it: no ownerless or missing hands) · FACING (a figure that travels faces the way it goes) · SLIDE (a figure that travels is walking).
// Exit code 1 if any rule fails.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
(async () => { const [mode, ...files] = process.argv.slice(2); const br = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  const warns = []; p.on('console', (m) => { if (m.type() === 'warning' && m.text().startsWith('person2')) warns.push(m.text()); }); p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.resolve(__dirname, 'page.html') + '?part=1' + (mode === 'exprs' ? '&nobake7' : '')); await p.waitForFunction(() => window.READY === true, null, { timeout: 90000 });
  await p.evaluate(() => { window.b2rules = (F, O, where) => { const bad = [], NAMED = {};
      for (const f of F) { const who = f.name + (f.uid !== undefined ? " #" + f.uid : "");
        f.armLen.forEach((d, i) => { if (d > f.cap * 1.002) bad.push(["ARM", where, `${who} (${f.pose}) ${i ? "far" : "near"} arm asked for ${d} heads, cap ${f.cap}`]); });
        if (f.arms !== 2 || f.legs !== 2) bad.push(["LIMBS", where, `${who}: ${f.arms} arms, ${f.legs} legs`]);
        if (f.key && f.key[0] !== "x" && !/msheet/.test(where)) { NAMED[f.key] = (NAMED[f.key] || 0) + 1; if (NAMED[f.key] === 2) bad.push(["LIMBS", where, `${who} is drawn twice in one picture`]); }
        if (f.seated && f.front && !f.legsOver) bad.push(["SEAT", where, `${who}: seated facing us with the legs behind the body`]);
        if (!(f.pelvis >= .2)) bad.push(["PELVIS", where, `${who}: the body overlaps the leg tops by only ${f.pelvis} heads`]);
        if (!f.on) bad.push(["SUPPORT", where, `${who} (${f.pose}${f.rot ? ", turned " + f.rot : ""}): feet off the ground and nothing named that holds the figure up`]);
        else if (f.on === "ground" && !f.rot && Math.max(...f.feet) < -.25) bad.push(["SUPPORT", where, `${who}: both feet ${(-Math.max(...f.feet)).toFixed(2)} heads above the ground`]); }
      for (const o of O) { if (o.by) continue; let best = 1e9; for (const f of F) for (const hw of (f.handsW || [])) best = Math.min(best, Math.hypot(hw[0] - o.x, hw[1] - o.y)); if (best > o.r) bad.push(["HOLD", where, `${o.name}: nearest mitten is ${Math.round(best)} px away (allowed ${o.r})`]); }
      return bad; }; });
  let bad = [], nfig = 0, npic = 0;
  if (mode === 'exprs') { for (const f of files) { const r = await p.evaluate(([x, f]) => { window._B2 = []; window._B2O = []; try { eval(x); } catch (e) { return { err: e.message }; } return { n: window._B2.length, bad: window.b2rules(window._B2, window._B2O, f) }; }, [fs.readFileSync(f, 'utf8'), f]); if (r.err) { console.log('ERR', f, r.err); bad.push(['ERR', f, r.err]); continue; } npic++; nfig += r.n; bad = bad.concat(r.bad); } }
  else { const r = await p.evaluate(() => { const bad = []; let nfig = 0, npic = 0; for (const s of SHOTLIST()) { const where = (t) => `shot ${s.i} at ${t.toFixed(2)} s (${String(s.label).slice(0, 40)})`, seen = {};
        for (let i = 0; i < 6; i++) { const t = s.t0 + (s.t1 - s.t0) * (.04 + .18 * i), snap = (tt) => { window._B2 = []; window._B2O = []; try { window.render(tt); } catch (e) { bad.push(["ERR", where(tt), e.message]); } return [window._B2, window._B2O]; };
          const [F, O] = snap(t); if (!F.length) continue; npic++; nfig = Math.max(nfig, F.length); for (const b of window.b2rules(F, O, where(t))) { const k = b[0] + b[2]; if (!seen[k]) { seen[k] = 1; bad.push(b); } }
          const t2 = Math.min(s.t1 - .02, t + .25); if (t2 <= t) continue; const [G] = snap(t2);
          for (const f of F) { const g = G.find((q) => q.key === f.key && q.pose === f.pose) || G.find((q) => q.key === f.key); if (!g) continue; const dx = g.x - f.x, dy = g.y - f.y; if (Math.hypot(dx, dy) < 3) continue; const who = f.name + (f.uid !== undefined ? " #" + f.uid : "");
            if (f.face && Math.abs(dx) > 2 && Math.sign(dx) !== f.face) { const k = "FACING" + who; if (!seen[k]) { seen[k] = 1; bad.push(["FACING", where(t), `${who} travels ${dx > 0 ? "right" : "left"} but faces ${f.face > 0 ? "right" : "left"}`]); } }
            if (!f.face && Math.abs(dx) > 6) { const k = "FACINGF" + who; if (!seen[k]) { seen[k] = 1; bad.push(["FACING", where(t), `${who} travels sideways while drawn front-on`]); } }
            if (f.pose !== "walk" && f.on === "ground") { const k = "SLIDE" + who; if (!seen[k]) { seen[k] = 1; bad.push(["SLIDE", where(t), `${who} moves ${Math.round(Math.hypot(dx, dy))} px in 0.25 s in the ${f.pose} pose (not walking)`]); } } } } }
      return { bad, nfig, npic }; }); bad = r.bad; nfig = r.nfig; npic = r.npic; }
  const by = {}; for (const b of bad) (by[b[0]] = by[b[0]] || []).push(b); for (const b of bad) console.log(b[0].padEnd(8), b[1], '·', b[2]); for (const w of warns) console.log('WARN', w);
  console.log(`B2 SCAN (${mode}): ${npic} pictures with v2 people${mode === 'exprs' ? ', ' + nfig + ' figures' : ''}; ` + ['ARM', 'LIMBS', 'SEAT', 'PELVIS', 'SUPPORT', 'HOLD', 'FACING', 'SLIDE', 'ERR'].map((k) => `${k} ${(by[k] || []).length}`).join(', '));
  await br.close(); process.exit(bad.length ? 1 : 0); })();
