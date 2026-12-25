// kit/adv_thumb.js: the TheOneApp, Adventure YouTube thumbnail (3 Dec 2026). Run from an episode folder (its page.html has the art):
//   NODE_PATH=$(npm root -g) node ../kit/adv_thumb.js <ep> <out.jpg>
// The series look: the Adventure card's colours (a night-navy slanted plate with a gold rim, the hook question in the orange-to-gold fill
// with a thick dark ink outline), the episode's own hook scene behind it with the faces large, and the corner pill
// "TheOneApp Adventure · EP<n>". No small words: the hook and the pill only. 1280 x 720 JPEG (rendered at 1920 x 1080, scaled down).
const { chromium } = require('playwright'); const path = require('path'); const { execFileSync } = require('child_process');
const SCENES = {
  // EP1: IS IT ALIVE? with the robot dog (its LIVING sticker), Momo and Pip leaning in
  1: { q: 'IS IT ALIVE?', scene: `vdCU(5, 700, 700, 1.8, 8)
        + stageCast("momo", 300, 1250, 1050, 5, { poses: [[0, "thinking"]], look: 4 })
        + stageCast("pip", 1640, 1250, 1000, 5, { flip: true, poses: [[0, "surprised"]], look: -4 })
        + TF(960, 1000, 2.0, toyDog(5, { sticker: "LIVING" })) + TF(1180, 1005, 1.2, bowlA1())` },
  // EP2: IS BASIL A PLANT? with Basil sitting in the big flower pot, the watering can sprinkling him
  2: { q: 'IS BASIL A PLANT?', scene: `gdCU(5, 400, 820, 2.2, 8)
        + basilPot(5, 860, 1260, 1.1, { poses: [[0, "surprised"]], sign: false })
        + TF(1430, 480, 1.1, sprinkle(5.3))` },
  // EP3: IS A FERN A FUNGUS? with Basil hugging the air beside Fernando in the dark shed, its FUNGI sign with the orange ?
  3: { q: 'IS A FERN A FUNGUS?', scene: `shedSet(5, { door: .6 })
        + stageCast("basil", 560, 1300, 1000, 5, { poses: [[0, "surprised"]], look: 5 })
        + TF(1320, 1060, 1.9, fernando(5, { tag: trailSign(5, "FUNGI", "#B0703A", { q: 1, qk: .8 }) }))` },
};
(async () => {
  const [ep, out] = process.argv.slice(2); const S = SCENES[+ep];
  const b = await chromium.launch({ ignoreDefaultArgs: ['--disable-dev-shm-usage'] }); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  p.on('pageerror', (e) => console.log('PAGEERR', e.message));
  await p.goto('file://' + path.resolve('page.html') + '?part=1'); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
  const err = await p.evaluate(([scene, q, ep]) => { try {
    const fill = `<defs><linearGradient id="thG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset=".55" stop-color="#FFB53D"/><stop offset="1" stop-color="#FF7A2F"/></linearGradient></defs>`;
    const size = q.length > 12 ? 150 : 175, w = Math.min(1840, tw(q, size, 900) + 180);
    const plate = `<g transform="translate(960 170) rotate(-3)"><rect x="${-w / 2 - 10}" y="-118" width="${w + 20}" height="236" rx="34" fill="#F2C14E" stroke="#120E2E" stroke-width="12"/>`
      + `<rect x="${-w / 2 + 6}" y="-102" width="${w - 12}" height="204" rx="26" fill="#1B2A5C"/>`
      + `<text x="0" y="${size * .36}" text-anchor="middle" font-family="Fredoka, 'Baloo 2', sans-serif" font-weight="700" font-size="${size}" letter-spacing="3" fill="url(#thG)" stroke="#120E2E" stroke-width="${size * .14}" stroke-linejoin="round" paint-order="stroke">${q}</text></g>`;
    const pill = `<g transform="translate(1880 1010)"><rect x="-780" y="-58" width="780" height="116" rx="58" fill="#1B2A5C" stroke="#F2C14E" stroke-width="9"/>`
      + `<text x="-390" y="22" text-anchor="middle" font-family="Fredoka, 'Baloo 2', sans-serif" font-weight="700" font-size="58" fill="#fff">TheOneApp Adventure · EP${ep}</text></g>`;
    document.getElementById('dyn').innerHTML = fill + (new Function('return ' + scene))() + `<rect width="1920" height="1080" fill="none" stroke="#120E2E" stroke-width="16"/>` + plate + pill;
    return null; } catch (x) { return x.message; } }, [S.scene, S.q, ep]);
  if (err) console.log('EVAL ERR', err);
  const png = out.replace(/\.jpg$/, '_full.png'); await p.screenshot({ path: png }); await b.close();
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', out]);
  require('fs').unlinkSync(png); console.log('wrote', out, require('fs').statSync(out).size, 'bytes');
})();
