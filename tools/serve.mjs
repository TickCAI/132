import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MOCK = process.env.MOCK !== '0';
const MOCK_FILE = path.join(ROOT, 'tools/mock-tauri.js');
const START_PORT = Number(process.env.PORT || 4173);
const MAX_PORT_TRIES = 12;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm'
};

const INJECT = '<script src="/__mock/tauri.js"></script>';

function injectMock(html) {
  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b[^>]*>/i, m => m + INJECT);
  }
  if (/<html\b[^>]*>/i.test(html)) {
    return html.replace(/<html\b[^>]*>/i, m => m + '<head>' + INJECT + '</head>');
  }
  return INJECT + html;
}

function handler(req, res) {
  let p;
  try { p = decodeURIComponent((req.url || '/').split('?')[0]); }
  catch { res.writeHead(400).end('bad request'); return; }
  if (p === '/') p = '/index.html';

  if (MOCK && p === '/__mock/tauri.js') {
    fs.readFile(MOCK_FILE, (err, data) => {
      if (err) { res.writeHead(500).end('mock bridge missing'); return; }
      res.writeHead(200, { 'Content-Type': 'text/javascript; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(data);
    });
    return;
  }

  const rel = path.normalize(p).replace(/^([/\\]|[A-Za-z]:)/, '');
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }

  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 Not Found: ' + p); return; }
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    if (path.extname(file).toLowerCase() === '.html' && MOCK && fs.existsSync(MOCK_FILE)) {
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
      res.end(injectMock(data.toString('utf8')));
      return;
    }
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  });
}

async function start() {
  for (let i = 0; i < MAX_PORT_TRIES; i++) {
    const port = START_PORT + i;
    const server = http.createServer(handler);
    const result = await new Promise(resolve => {
      const onError = err => { server.removeListener('listening', onListening); resolve({ ok: false, err }); };
      const onListening = () => { server.removeListener('error', onError); resolve({ ok: true }); };
      server.once('error', onError);
      server.once('listening', onListening);
      server.listen(port);
    });
    if (result.ok) {
      // 兜底：运行期若再抛 error，不让进程崩掉
      server.on('error', err => console.error('[serve] server error:', err.message));
      console.log(`frontend ready: http://127.0.0.1:${port}/index.html`);
      console.log(`  mock bridge: ${MOCK ? 'on' : 'off'} (MOCK=0 to disable), root: ${ROOT}`);
      if (i > 0) console.log(`  note: port ${START_PORT} was busy, fell back to ${port}`);
      return;
    }
    if (result.err.code !== 'EADDRINUSE') throw result.err;
    console.warn(`[serve] port ${port} busy (EADDRINUSE), trying ${port + 1} ...`);
    try { server.close(); } catch {}
  }
  throw new Error(`no free port in ${START_PORT}..${START_PORT + MAX_PORT_TRIES - 1}`);
}

start().catch(err => { console.error('[serve] failed:', err.message); process.exitCode = 1; });
