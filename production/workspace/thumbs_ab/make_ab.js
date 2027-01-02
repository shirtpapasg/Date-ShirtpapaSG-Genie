// make_ab.js: alternative thumbnails (A and B) for YouTube Studio's "Test & Compare" (click-rate push, 6 Dec 2026).
//   NODE_PATH=$(npm root -g) node make_ab.js all                  every entry in ab_list.js
//   NODE_PATH=$(npm root -g) node make_ab.js <videoId>[:A|:B] ... one video (both variants) or one variant
//   NODE_PATH=$(npm root -g) node make_ab.js sheet                sheet.jpg (+ sheet_1.jpg, sheet_2.jpg): current | A | B per video
//   NODE_PATH=$(npm root -g) node make_ab.js probe <ex|sau> <folder> <part|t> '<expr>' out.png   one cut-out, for trying things
// Every picture is the series' own art: cut-outs drawn by the episode's own engine page (explained2/<ep>/page.html, or the Explored
// page sau/<ep>/<ep>_page.html), frames of those pages, and the teacher's buddy paintings (explained2/characters/sprites/poses/, only
// scaled, flipped and outlined). No AI images, no stock. Nothing here uploads anything: the teacher sets the test in YouTube Studio.
// How it differs from explained2/thumb_v2.js (the style of most current thumbnails: buddy at the left, words top right, a burst):
// A = a buddy (or the Explored pupil) huge on the RIGHT, cropped by the frame, facing the subject, with a 2-3 word question on the left;
// B = the subject itself drawn huge, one or two surprising words. Scratch files go to /dev/shm/thumbs_ab (the disk is nearly full).
process.env.TMPDIR = '/dev/shm';
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const HERE = __dirname, WS = path.resolve(HERE, '..'), EX = path.join(WS, 'explained2'), SAU = path.join(WS, 'sau');
const TMP = '/dev/shm/thumbs_ab'; fs.mkdirSync(TMP, { recursive: true });
const W = 1280, H = 720, INK = '#1E1638';
const FONT = path.join(EX, 'fonts/node_modules/@fontsource/nunito/files/nunito-latin-900-normal.woff2');
const FRED = path.join(EX, 'fonts/node_modules/@fontsource/fredoka/files/fredoka-latin-700-normal.woff2');
const LIST = require('./ab_list.js');
const file = (p) => 'file://' + path.resolve(p);
const size = (png) => { const d = fs.readFileSync(png); return [d.readUInt32BE(16), d.readUInt32BE(20)]; };

/* ---- cut-outs (transparent PNGs) and frames, drawn by the episode's own engine ---- */
async function openPage(b, eng, folder, arg) {
  const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', (e) => console.log('PAGEERR', folder, e.message));
  if (eng === 'ex') { await p.goto(file(path.join(EX, folder, 'page.html')) + '?part=' + (arg || 1)); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 }); }
  else { await p.goto(file(path.join(SAU, folder, folder + '_page.html'))); await p.waitForFunction(() => window.READY === true, null, { timeout: 60000 });
    await p.evaluate((t) => window.render(t), +(arg || 1)); }
  return p;
}
async function cutOut(b, c, name) {   // c = { eng, ep, arg, expr } -> { png, w, h }
  const p = await openPage(b, c.eng, c.ep, c.arg);
  const box = await p.evaluate(([eng, e]) => { document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent';
    let r;
    if (eng === 'ex') { const d = document.getElementById('dyn'); d.innerHTML = eval(e); r = d.getBoundingClientRect(); }
    else { const v = document.getElementById('v'); [...v.children].forEach((k) => { if (k.tagName !== 'defs') k.style.display = 'none'; });
      const g = el('g', {}, v); eval(e); r = g.getBoundingClientRect(); }
    const pad = 14, x = Math.max(0, Math.floor(r.left - pad)), y = Math.max(0, Math.floor(r.top - pad));
    return { x, y, width: Math.min(1920, Math.ceil(r.right + pad)) - x, height: Math.min(1080, Math.ceil(r.bottom + pad)) - y }; }, [c.eng, c.expr]);
  const png = path.join(TMP, `cut_${name}.png`); await p.screenshot({ path: png, omitBackground: true, clip: box }); await p.close(); return { png, w: box.width, h: box.height };
}
async function frame(b, c, name) {   // a full 1920x1080 frame of an Explored page at time t, its labels, captions and tag hidden
  const p = await openPage(b, 'sau', c.ep, c.t);
  await p.evaluate((hide) => { ['head', 'tag', 'caps', 'prog', 'progBg', 'shelf', 'kwFly', 'fade', ...(hide || [])].forEach((i) => { const e = document.getElementById(i); if (e) e.style.display = 'none'; });
    if (window.HIDE_EXTRA) window.HIDE_EXTRA(); }, c.hide);
  if (c.js) await p.evaluate(c.js);
  const png = path.join(TMP, `frame_${name}.png`); await p.screenshot({ path: png }); await p.close(); return { png, w: 1920, h: 1080 };
}

/* ---- the 1280x720 composition ---- */
const fx = (id, line, lw, glow) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
  ${line ? `<feGaussianBlur in="SourceAlpha" stdDeviation="${lw * .55}"/><feComponentTransfer result="fat"><feFuncA type="linear" slope="40" intercept="-3"/></feComponentTransfer><feFlood flood-color="${line}"/><feComposite in2="fat" operator="in" result="edge"/>` : `<feMerge result="fat"><feMergeNode in="SourceAlpha"/></feMerge><feMerge result="edge"><feMergeNode in="SourceGraphic"/></feMerge>`}
  ${glow ? `<feGaussianBlur in="fat" stdDeviation="14"/><feOffset dy="6"/><feComponentTransfer result="gb"><feFuncA type="linear" slope=".9"/></feComponentTransfer><feFlood flood-color="${glow}"/><feComposite in2="gb" operator="in" result="gl"/>` : ''}
  <feMerge>${glow ? '<feMergeNode in="gl"/>' : ''}<feMergeNode in="edge"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
function background(bg, imgs) {
  if (bg.frame) { const f = imgs[bg.frame], z = bg.zoom || 1, cx = bg.cx || 960, cy = bg.cy || 540, k = W / 1920;   // zoom about (cx, cy) of the 1920 frame
    return `<g transform="translate(${W / 2} ${H / 2}) scale(${z * k}) translate(${-cx} ${-cy})"><image href="${file(f.png)}" width="1920" height="1080"/></g>`
      + (bg.dim ? `<rect width="${W}" height="${H}" fill="${bg.dimCol || '#000'}" opacity="${bg.dim}"/>` : ''); }
  const [cx, cy] = bg.at || [640, 360];
  let s = `<defs><radialGradient id="bgG" gradientUnits="userSpaceOnUse" cx="${cx}" cy="${cy}" r="${bg.r || 900}"><stop offset="0" stop-color="${bg.c[0]}"/><stop offset=".45" stop-color="${bg.c[1]}"/><stop offset="1" stop-color="${bg.c[2]}"/></radialGradient>
    <radialGradient id="bgV" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${bg.vig === undefined ? .4 : bg.vig}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#bgG)"/>`;
  if (bg.rings) for (let i = 1; i <= 7; i++) s += `<circle cx="${cx}" cy="${cy}" r="${i * 130}" fill="none" stroke="#fff" stroke-width="34" opacity="${bg.rings}"/>`;
  if (bg.rays) { const n = 20, R = 1800; let r = ''; for (let i = 0; i < n; i++) { const a0 = (i / n) * 2 * Math.PI, a1 = a0 + Math.PI / n;
      r += `<path d="M${cx} ${cy} L${(cx + R * Math.cos(a0)).toFixed(1)} ${(cy + R * Math.sin(a0)).toFixed(1)} L${(cx + R * Math.cos(a1)).toFixed(1)} ${(cy + R * Math.sin(a1)).toFixed(1)}z"/>`; }
    s += `<g fill="#fff" opacity="${bg.rays}">${r}</g>`; }
  if (bg.dots) { let d = ''; for (let y = 20; y < H; y += 44) for (let x = (y / 44 % 2) * 22; x < W; x += 44) d += `<circle cx="${x}" cy="${y}" r="5"/>`; s += `<g fill="#fff" opacity="${bg.dots}">${d}</g>`; }
  return s + `<rect width="${W}" height="${H}" fill="url(#bgV)"/>`;
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
function word(w) {   // big outlined words; box: a solid sticker behind them (colour), for the highest contrast
  const sz = w.size, sw = Math.round(sz * (w.sw || .2)), fill = w.fill || '#fff';
  let box = '';
  if (w.box) { const est = w.boxW || sz * .62 * w.t.length, x0 = w.anchor === 'end' ? -est : w.anchor === 'start' ? 0 : -est / 2;
    box = `<rect x="${x0 - sz * .22}" y="${-sz * .86}" width="${est + sz * .44}" height="${sz * 1.06}" rx="${sz * .2}" fill="${w.box}" stroke="${w.boxLine || '#fff'}" stroke-width="8"/>`; }
  return `<g transform="translate(${w.x} ${w.y}) rotate(${w.rot || 0})" filter="url(#wsh)">${box}<text text-anchor="${w.anchor || 'middle'}" font-family="NunitoB" font-weight="900" font-size="${sz}" letter-spacing="${w.ls === undefined ? -2 : w.ls}" fill="${fill}" stroke="${w.stroke || INK}" stroke-width="${sw}" stroke-linejoin="round" paint-order="stroke">${esc(w.t)}</text></g>`;
}
async function make(b, vid, v) {
  const th = LIST[vid][v], ent = LIST[vid]; if (!th) throw new Error(`no ${vid}:${v}`);
  const imgs = {};
  for (const [n, c] of Object.entries(th.cuts || {})) imgs[n] = await cutOut(b, { eng: ent.eng, ep: ent.ep, arg: ent.arg, ...c, expr: c.expr || c }, `${vid}_${v}_${n}`);
  for (const [n, c] of Object.entries(th.frames || {})) imgs[n] = await frame(b, { ep: ent.ep, ...c }, `${vid}_${v}_${n}`);
  let tag = null; if (th.tag !== false && ent.eng === 'ex') tag = await cutOut(b, { eng: 'ex', ep: ent.ep, arg: ent.arg, expr: 'logo(0, 40, 40, 1)' }, `${vid}_tag`);
  let defs = '', body = '', i = 0;
  for (const L of th.layers || []) { if (L.svg) { body += L.svg; continue; } const id = 'f' + (i++); let src, w, h;
    if (L.cut) { const c = imgs[L.cut]; src = c.png; if (L.w) { w = L.w; h = L.w * c.h / c.w; } else { h = L.h; w = L.h * c.w / c.h; } }
    else { src = path.join(EX, 'characters/sprites/poses', L.buddy + '.png'); if (!fs.existsSync(src)) throw new Error('no buddy art: ' + L.buddy); const [pw, ph] = size(src); h = L.h; w = L.h * pw / ph; }
    defs += fx(id, L.line, L.lw || 8, L.glow);
    body += `<g transform="translate(${L.x + w / 2} ${L.y + h / 2}) rotate(${L.rot || 0}) scale(${L.flip ? -1 : 1} 1)" filter="url(#${id})"><image href="${file(src)}" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}"/></g>`; }
  let tagS = '';
  if (tag) { const tw = 210; tagS = `<image href="${file(tag.png)}" x="12" y="10" width="${tw}" height="${tw * tag.h / tag.w}"/>`; }
  else if (th.tag !== false && ent.eng === 'sau') tagS = `<g transform="translate(14 12)"><rect width="300" height="50" rx="25" fill="#1b1b3a" stroke="#fff" stroke-width="3"/><text x="150" y="34" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="27" fill="#fff">TheOneApp <tspan fill="#ffd60a">Explored</tspan></text></g>`;
  const html = `<!doctype html><meta charset="utf-8"><style>@font-face{font-family:NunitoB;font-weight:900;src:url(${file(FONT)})}@font-face{font-family:Fredoka;font-weight:700;src:url(${file(FRED)})}html,body{margin:0;background:#000}svg{display:block}</style>
  <svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${background(th.bg, imgs)}<defs>${defs}<filter id="wsh" x="-20%" y="-30%" width="140%" height="170%"><feDropShadow dx="0" dy="9" stdDeviation="5" flood-color="${INK}" flood-opacity=".6"/></filter></defs>
  ${body}${(th.words || []).map(word).join('')}${tagS}</svg>`;
  const tmp = path.join(TMP, `${vid}_${v}.html`); fs.writeFileSync(tmp, html); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto(file(tmp)); await p.evaluate(() => Promise.all([document.fonts.load('900 40px NunitoB'), document.fonts.load('700 40px Fredoka')]).then(() => document.fonts.ready)); await p.waitForLoadState('networkidle');
  const out = path.join(HERE, vid, v + '.jpg'); fs.mkdirSync(path.dirname(out), { recursive: true });
  let q = 92; do { await p.screenshot({ path: out, type: 'jpeg', quality: q }); q -= 4; } while (fs.statSync(out).size > 1.9e6 && q > 60);
  await p.close(); console.log(path.relative(HERE, out), Math.round(fs.statSync(out).size / 1024) + ' KB', (th.words || []).map((w) => w.t).join(' '));
}

/* ---- the comparison sheets: a row per video, current | A | B at 480x270, the short title on the left ---- */
async function sheet(b) {
  const ids = Object.keys(LIST), TW = 250, IW = 480, IH = 270;
  const row = (id) => { const e = LIST[id], im = (n) => `<div><p>${n === 'current' ? 'CURRENT' : n + ': ' + esc((e[n].words || []).map((w) => w.t).join(' '))}</p><img src="${file(path.join(HERE, id, n + '.jpg'))}?${Date.now()}" width="${IW}" height="${IH}"></div>`;
    return `<div class="r"><div class="t"><b>${esc(e.short)}</b><br><span>${id}</span></div>${['current', 'A', 'B'].map(im).join('')}</div>`; };
  const page = async (list, out) => { const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#0F0F0F;font:700 20px sans-serif;color:#fff;width:${TW + 3 * IW + 120}px}
    .r{display:flex;gap:20px;padding:10px 20px;align-items:flex-end}.t{width:${TW}px;padding-bottom:110px;font-size:22px;line-height:1.25}.t span{font-size:14px;color:#aaa}p{margin:4px 0;font-size:15px;color:#ccc}img{display:block;border-radius:8px}</style>${list.map(row).join('')}`;
    const tmp = path.join(TMP, 'sheet.html'); fs.writeFileSync(tmp, html); const p = await b.newPage({ viewport: { width: TW + 3 * IW + 120, height: 300 } }); await p.goto(file(tmp)); await p.waitForLoadState('networkidle');
    await p.screenshot({ path: path.join(HERE, out), type: 'jpeg', quality: 82, fullPage: true }); await p.close(); console.log(out, Math.round(fs.statSync(path.join(HERE, out)).size / 1024) + ' KB'); };
  await page(ids, 'sheet.jpg'); await page(ids.slice(0, 5), 'sheet_1.jpg'); await page(ids.slice(5), 'sheet_2.jpg');
}

if (require.main === module) (async () => { let a = process.argv.slice(2); const b = await chromium.launch();
  try {
    if (a[0] === 'probe') { const [, eng, ep, arg, expr, out] = a; const c = await cutOut(b, { eng, ep, arg, expr }, 'probe'); fs.copyFileSync(c.png, out); console.log(out, c.w, c.h); return; }
    if (a[0] === 'probeex') { const [, ep, part, out, ...ts] = a; const p = await openPage(b, 'ex', ep, part);
      for (const t of ts) { await p.evaluate((x) => window.render(x), +t); await p.screenshot({ path: `${out}_${t}.png` }); } return; }
    if (a[0] === 'probeframe') { const [, ep, t, out] = a; const c = await frame(b, { ep, t: +t }, 'probe'); fs.copyFileSync(c.png, out); console.log(out); return; }
    if (a.includes('all')) a = [...Object.keys(LIST), ...a.filter((x) => x === 'sheet')];
    for (const k of a) { if (k === 'sheet') { await sheet(b); continue; } const [vid, v] = k.split(':'); for (const x of v ? [v] : ['A', 'B']) await make(b, vid, x); }
  } finally { await b.close(); } })();
