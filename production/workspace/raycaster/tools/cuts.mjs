// "Where to cut size first": rebuilds the core bundle in memory with one thing removed at a time and prints
// the MEASURED gzip saving. Feature cuts use the //#if markers in src/engine.js. Each variant is syntax-checked
// by the build; only the full build is play-tested by qa/run.mjs (variants can be smoke-tested with
// node tools/build.mjs --without=name, then node qa/run.mjs shots).
import { bundle, gz, FEATURES } from './build.mjs';

const full = gz(bundle().out), rows = [];
const add = (name, size, note = '') => rows.push([name, full - size, size, note]);
for (const f of FEATURES) add('without ' + f, gz(bundle({ without: [f] }).out));
add('without graph + bench (all debug tools)', gz(bundle({ without: ['graph', 'bench'] }).out));
add('without every optional feature', gz(bundle({ without: FEATURES }).out), 'floor of this code base');
add('identifier renaming OFF', gz(bundle({ mangle: false }).out), 'negative = what renaming buys');
{ // the help text on the title screen is plain HTML; measure it by removing the paragraph
  const b = bundle(), out = b.out.replace(/<p>Zap[\s\S]*?<\/p>/, '');
  add('without the help paragraph in index.html', gz(out));
  add('without the <style> block (unstyled!)', gz(b.out.replace(/<style>[\s\S]*?<\/style>/, '')), 'shows what the CSS costs');
}
rows.sort((a, b) => b[1] - a[1]);
console.log('full core bundle: ' + full + ' bytes gzipped\n');
console.log('cut'.padEnd(44) + 'saves'.padStart(7) + 'result'.padStart(8));
for (const [name, saved, size, note] of rows) console.log(name.padEnd(44) + String(saved).padStart(7) + String(size).padStart(8) + (note ? '   ' + note : ''));
