// make_slate.js <outdir>: the 18 s PLACEHOLDER for the series intro (TheOneApp_Adventure_intro_v5.mp4 is not on this machine, 17 Dec
// 2026): 18 stills (one a second, a count on each) -> <outdir>/slate_NN.png; finish.sh turns them into slate.mp4 (1920x1080, 60 fps, a soft
// tick each second) and joins it in front of the episode body. swap_intro.sh puts the real intro in its place.
const { chromium } = require('playwright'); const path = require('path');
(async () => { const out = process.argv[2] || '/dev/shm/adv_s1ep05/slate'; require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); const F = 'data:font/woff2;base64,' + require('fs').readFileSync(path.resolve(__dirname, '..', 'fonts/node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2')).toString('base64');   // (a data URL: a page made with setContent may not load a file:// font)
  for (let i = 0; i < 18; i++) { await p.setContent(`<style>@font-face{font-family:Fredoka;font-weight:700;src:url(${F}) format("woff2")}html,body{margin:0;background:#1B2A5C;font-family:Fredoka;color:#fff;height:100%}
      .w{position:absolute;inset:60px;border:10px dashed #FFC83A;border-radius:40px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px}
      h1{font-size:150px;margin:0;color:#FFC83A;letter-spacing:4px} p{font-size:52px;margin:0} .s{font-size:40px;color:#B9C6E8} .c{font-size:90px;color:#fff}</style>
      <div class="w"><h1>INTRO v5 GOES HERE</h1><p>TheOneApp_Adventure_intro_v5.mp4</p><p class="s">18 s placeholder · swap it with swap_intro.sh (ffmpeg concat) · the episode body follows</p><p class="c">0:${String(i).padStart(2, '0')} / 0:18</p>
      <p class="s">TheOneApp, Adventure · S1 EP5 “The Fuzz That Ate the Island” · 2D preview · not uploaded</p></div>`); await p.evaluate(() => document.fonts.load('700 20px Fredoka').then(() => document.fonts.ready));
    await p.screenshot({ path: path.join(out, `slate_${String(i).padStart(2, '0')}.png`) }); }
  await b.close(); console.log('18 slate stills ->', out); })();
