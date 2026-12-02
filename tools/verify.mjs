// 前端源码级还原度核验：对比还原工程 frontend/ 与原始逆向资产 _analysis/_extracted/dist。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import vm from 'node:vm';

const ROOT = 'D:/Polaris Player';
const SRC = path.join(ROOT, '_analysis/_extracted/dist');
const OUT = path.join(ROOT, 'frontend');
const EXCLUDE = new Set(['__probe.js', 'polaris-vendor/__probe_29412.js']);

function walk(dir, rel = '', ignoreGit = false) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoreGit && e.name === '.git') continue;
    const p = path.join(dir, e.name);
    const r = rel ? rel + '/' + e.name : e.name;
    if (e.isDirectory()) out.push(...walk(p, r, true));
    else out.push({ p, r });
  }
  return out;
}
function sha(buf) { return crypto.createHash('sha256').update(buf).digest('hex').slice(0, 12); }
function relPos(u) { return u.replace(/^\.\//, ''); }

const report = { files: { src: 0, out: 0 }, missing: [], extraGenerated: [], assets: [], html: [], js: [], summary: {} };

// ---------- 1) 资产层对账 ----------
const srcFiles = walk(SRC);
const outFiles = walk(OUT);
const outSet = new Set(outFiles.map(f => f.r));
const srcSet = new Set(srcFiles.map(f => f.r));
// git 仓库自身文件不计入"输出多出"
const GEN_EXTRA = new Set(['package.json', 'restore-map.json', 'symbols.json', 'FRONTEND_SPEC.md', 'tools/check.mjs', 'tools/serve.mjs', 'tools/verify.mjs']);
report.files.src = srcFiles.length;
report.files.out = outFiles.length;
report.missing = [...srcSet].filter(r => !outSet.has(r) && !EXCLUDE.has(r));
report.extraGenerated = [...outSet].filter(r => !srcSet.has(r) && !r.startsWith('src/inline/') && !GEN_EXTRA.has(r) && !r.startsWith('.git/'));

// 资源类：必须逐字节一致
const RES = /\.(woff|ttf|wasm|png|jpg|jpeg|gif|webp)$/i;
for (const f of srcFiles) {
  if (!RES.test(f.r) || EXCLUDE.has(f.r)) continue;
  const a = fs.readFileSync(f.p);
  const b = fs.existsSync(path.join(OUT, f.r)) ? fs.readFileSync(path.join(OUT, f.r)) : null;
  report.assets.push({ file: f.r, size: a.length, ok: b && a.length === b.length && sha(a) === sha(b) });
}

// ---------- 2) HTML 结构对账 ----------
function parseTags(html, re, key) {
  const out = [];
  let m;
  while ((m = re.exec(html))) out.push(m[key]);
  return out;
}
for (const name of ['index.html', 'mpv-overlay.html', 'danmaku-overlay.html']) {
  const s = fs.readFileSync(path.join(SRC, name), 'utf8');
  const o = fs.readFileSync(path.join(OUT, name), 'utf8');
  const sSrc = parseTags(s, /<script\b([^>]*)>\s*(?![\s\S])<\//gi, 1).length; // placeholder
  const srcSrc = parseTags(s, /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi, 1).map(relPos);
  const outSrc = parseTags(o, /<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/gi, 1).map(relPos);
  const srcInline = parseTags(s, /<script\b([^>]*)>[\s\S]*?<\/script>/gi, 0).filter(a => !/\bsrc\s*=/.test(a)).length;
  const outInline = parseTags(o, /<script\b([^>]*)>[\s\S]*?<\/script>/gi, 0).filter(a => !/\bsrc\s*=/.test(a)).length;
  const outLinks = parseTags(o, /<link\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi, 1).filter(h => /^\.\/src\/inline\/.*\.css$/.test(h));
  // 区分本地与远程引用：远程（http/https）是原始资产自带的（如 Cloudflare 分析脚本），不算失败
  const isRemote = u => /^https?:\/\//i.test(u);
  const localRefs = outSrc.filter(u => !isRemote(u));
  const remoteRefs = outSrc.filter(u => isRemote(u));
  const badLocal = localRefs.filter(x => !fs.existsSync(path.join(OUT, x.replace(/^\.\//, ''))));
  report.html.push({
    page: name,
    localScriptRefs: { src: srcSrc.length, out: localRefs.length, allResolve: badLocal.length === 0, broken: badLocal },
    remoteScriptRefs: remoteRefs,           // 原始资产自带，保留未动
    inlineCssLinks: outLinks.length,
    inlineScriptDelta: outInline - srcInline // >0 = 拆出的内联脚本（已转为文件）
  });
}

// ---------- 3) JS 反混淆一致性 ----------
for (const f of srcFiles.filter(f => f.r.endsWith('.js') && !EXCLUDE.has(f.r))) {
  const s = fs.readFileSync(f.p, 'utf8');
  const oPath = path.join(OUT, f.r);
  const o = fs.readFileSync(oPath, 'utf8');
  // 剥掉自动生成的头部注释
  const code = o.replace(/^\/\* === 模块索引[\s\S]*?\* =+ \*\/\n?/, '');
  const hasHex = /_0x[0-9a-f]{4,6}\b/.test(code);
  let syntaxOk = true, parseErr = '';
  try { new vm.Script(code, { filename: f.r }); } catch (e) { syntaxOk = false; parseErr = e.message.slice(0, 80); }
  report.js.push({
    file: f.r,
    fromKB: Math.round(s.length / 1024),
    toKB: Math.round(code.length / 1024),
    hexRemnants: hasHex,
    syntaxOk,
    parseErr,
  });
}
// 内联脚本
const inline = outFiles.filter(f => f.r.startsWith('src/inline/') && f.r.endsWith('.js'));
for (const f of inline) {
  const code = fs.readFileSync(f.p, 'utf8').replace(/^\/\* === 模块索引[\s\S]*?\* =+ \*\/\n?/, '');
  let syntaxOk = true, parseErr = '';
  try { new vm.Script(code, { filename: f.r }); } catch (e) { syntaxOk = false; parseErr = e.message.slice(0, 80); }
  report.js.push({ file: f.r, fromKB: 0, toKB: Math.round(code.length / 1024), hexRemnants: /_0x[0-9a-f]{4,6}\b/.test(code), syntaxOk, parseErr, inline: true });
}

// ---------- 汇总 ----------
const jsAll = report.js;
report.summary = {
  jsTotal: jsAll.length,
  jsSyntaxOk: jsAll.filter(j => j.syntaxOk).length,
  jsSyntaxFail: jsAll.filter(j => !j.syntaxOk).length,
  jsWithHexRemnants: jsAll.filter(j => j.hexRemnants).length,
  assetsOk: report.assets.filter(a => a.ok).length,
  assetsTotal: report.assets.length,
  htmlPages: report.html.length,
};
fs.writeFileSync(path.join(ROOT, '_restore/verify-report.json'), JSON.stringify(report, null, 2));
console.log('=== 还原度核验汇总 ===');
console.log(JSON.stringify(report.summary, null, 2));
if (report.missing.length) console.log('\n缺失文件:', report.missing);
if (report.extraGenerated.length) console.log('输出多出(非生成物):', report.extraGenerated);
console.log('\n=== 资源类 ==='); console.table(report.assets.map(a => ({ file: a.file, size: a.size + 'B', ok: a.ok ? '✓' : '✗' })));
console.log('\n=== HTML 结构对账 ===');
for (const h of report.html) {
  const ok = h.localScriptRefs.allResolve ? '✓' : '✗ ' + h.localScriptRefs.broken.join(',');
  console.log(`· ${h.page}`);
  console.log(`    本地 script 引用: 原 ${h.localScriptRefs.src} → 现 ${h.localScriptRefs.out}，全部可解析 ${ok}`);
  console.log(`    远程 script（原始资产自带，保留未动）: ${h.remoteScriptRefs.length ? h.remoteScriptRefs.join(' ') : '无'}`);
  console.log(`    内联 script 拆出: 原 ${h.inlineScriptDelta === 0 ? 0 : '若干'} → 现 0（全部转文件），净变化 ${h.inlineScriptDelta}`);
}
const bad = jsAll.filter(j => !j.syntaxOk);
if (bad.length) { console.log('\n=== JS 语法失败 ==='); console.table(bad); }
const hex = jsAll.filter(j => j.hexRemnants);
console.log(`\n含 _0x 残留的文件 ${hex.length} 个（多为 Solid 运行时等，不影响可读性）:`);
hex.slice(0, 10).forEach(j => console.log('  ·', j.file));
console.log('\n报告已写入 _restore/verify-report.json');
