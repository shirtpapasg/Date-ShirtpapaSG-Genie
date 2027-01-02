// Build: src/index.html + src/engine.js -> dist/index.html (one file, script inlined), assets copied to dist/assets.
// The minifier is home-made (no npm): strip comments and whitespace, then rename identifiers.
//   node tools/build.mjs [--no-mangle] [--without=music,touch,...] [--names]
import fs from 'node:fs';
import zlib from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const FEATURES = ['music', 'touch', 'graph', 'bench', 'autoscale', 'separation'];
export const gz = s => zlib.gzipSync(Buffer.from(s), { level: 9 }).length;

// "//#if a|b" ... "//#endif": the block is dropped when every named feature is switched off
export const preprocess = (src, without = []) => {
  const out = [], stack = [];
  for (const line of src.split('\n')) {
    const m = line.match(/^\s*\/\/#(if|endif)\s*(\S*)/);
    if (!m) { if (!stack.includes(false)) out.push(line); continue; }
    if (m[1] == 'if') stack.push(!m[2].split('|').every(f => without.includes(f))); else stack.pop();
  }
  if (stack.length) throw new Error('unbalanced //#if');
  return out.join('\n');
};

// Tokens: [type, text, newlineBefore]. No regex literals and no template strings are allowed in engine code,
// which is what keeps this tokenizer small and unambiguous.
const tokenize = src => {
  const toks = [], re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(\s+)|('(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*")|(0x[\da-f]+|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)|([A-Za-z_$][\w$]*)|(\.\.\.|\+\+|--|[^\s\w$])/gyi;
  let m, nl = false, pos = 0;
  while ((m = re.exec(src))) {
    pos = re.lastIndex;
    if (m[1]) { if (m[1].startsWith('//')) nl = nl || false; if (m[1].includes('\n')) nl = true; continue; }
    if (m[2]) { if (m[2].includes('\n')) nl = true; continue; }
    const type = m[3] ? 'str' : m[4] ? 'num' : m[5] ? 'id' : 'p';
    if (m[6] == '`' || (m[6] == '/' && /^[(=,:?[{;!&|]$|^$/.test(toks.at(-1)?.[1] ?? ''))) throw new Error('template string or regex literal near offset ' + m.index);
    toks.push([type, m[0], nl]); nl = false;
  }
  if (pos != src.length) throw new Error('tokenizer stopped at offset ' + pos + ': ' + src.slice(pos, pos + 40));
  return toks;
};

const KEYWORDS = 'async await break case catch class const continue default delete do else false finally for function if in instanceof let new null of return switch this throw true try typeof undefined var void while yield'.split(' ');
// every browser global the engine touches; anything else that is not a property gets renamed
const GLOBALS = 'Math document window location performance fetch Image URLSearchParams Uint8Array Uint32Array Int16Array Float32Array Array JSON AudioContext matchMedia innerWidth innerHeight requestAnimationFrame devicePixelRatio'.split(' ');

export const minify = (src, { mangle = true, names = false } = {}) => {
  const toks = tokenize(src), keep = new Set([...KEYWORDS, ...GLOBALS]);
  if (mangle) {
    // an identifier is a property (left alone) when it follows "." or is an object-literal key: {key: or ,key:
    const isProp = i => { const prev = toks[i - 1]?.[1], next = toks[i + 1]?.[1]; return prev == '.' || ((prev == '{' || prev == ',') && next == ':'); };
    const count = new Map();
    toks.forEach((t, i) => { if (t[0] == 'id' && !keep.has(t[1]) && !isProp(i)) count.set(t[1], (count.get(t[1]) || 0) + 1); });
    const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_', short = [];
    for (const a of alphabet) short.push(a);
    for (const a of alphabet) for (const b of alphabet) short.push(a + b);
    const free = short.filter(n => !keep.has(n)), rename = new Map();
    [...count].sort((a, b) => b[1] - a[1]).forEach(([name], i) => rename.set(name, free[i]));
    if (names) console.log([...rename].map(([a, b]) => a + '=' + b).join(' '));
    toks.forEach((t, i) => { if (t[0] == 'id' && rename.has(t[1]) && !isProp(i)) t[1] = rename.get(t[1]); });
  }
  let out = '';
  const word = /[\w$]/;
  for (const [type, text, nl] of toks) {
    const a = out.at(-1) ?? '', b = text[0];
    // keep a line break only where automatic semicolon insertion could matter; everywhere else glue tokens together
    if (nl && !';{,([=+-*/%&|^!~?:<>.'.includes(a) && !';,)]}.=*/%&|^?:<>'.includes(b) && a) out += '\n';
    else if ((word.test(a) && word.test(b)) || (a == '+' && b == '+') || (a == '-' && b == '-') || (type == 'num' && b == '.' && /\d/.test(a))) out += ' ';
    out += text;
  }
  return out.replace(/;}/g, '}');
};
export const minifyHTML = html => html.replace(/<style>([\s\S]*?)<\/style>/, (m, css) => '<style>' + css.replace(/\s*\n\s*/g, '').replace(/;}/g, '}') + '</style>').replace(/>\s*\n\s*</g, '><').replace(/\n\s*/g, ' ').trim();

export const bundle = (opts = {}) => {
  const html = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8'), js = fs.readFileSync(path.join(root, 'src/engine.js'), 'utf8');
  const minJs = minify(preprocess(js, opts.without), opts), minHtml = minifyHTML(html);
  new Function(minJs);   // syntax check: throws if the minifier produced something unparsable
  return { html, js, minJs, minHtml, out: minHtml.replace('/*ENGINE*/', () => minJs) };
};

if (process.argv[1] == fileURLToPath(import.meta.url)) {
  const arg = n => process.argv.find(a => a.startsWith('--' + n));
  const b = bundle({ mangle: !arg('no-mangle'), names: !!arg('names'), without: (arg('without') || '=').split('=')[1].split(',').filter(Boolean) });
  const dist = path.join(root, 'dist');
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });
  fs.writeFileSync(path.join(dist, 'index.html'), b.out);
  // assets: copied as they are, except JSON which is re-serialised without whitespace
  const copy = dir => { for (const f of fs.readdirSync(path.join(root, dir), { withFileTypes: true })) { const rel = path.join(dir, f.name); if (f.isDirectory()) copy(rel); else { fs.mkdirSync(path.join(dist, dir), { recursive: true }); fs.writeFileSync(path.join(dist, rel), f.name.endsWith('.json') ? JSON.stringify(JSON.parse(fs.readFileSync(path.join(root, rel), 'utf8'))) : fs.readFileSync(path.join(root, rel))); } } };
  copy('assets');
  console.log('dist/index.html', b.out.length, 'bytes,', gz(b.out), 'gzipped');
}
