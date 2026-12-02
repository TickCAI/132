import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
function walk(d) { return fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]); }
let ok = 0, bad = 0;
for (const f of walk(ROOT).filter(f => f.endsWith('.js'))) {
  try { new vm.Script(fs.readFileSync(f, 'utf8'), { filename: f }); ok++; }
  catch (e) { bad++; console.error('FAIL', path.relative(ROOT, f), String(e).split('\n')[0]); }
}
console.log('syntax check:', ok, 'ok,', bad, 'failed');
process.exitCode = bad ? 1 : 0;
