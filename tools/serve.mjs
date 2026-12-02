import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = 4173;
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

function handler(req, res) {
  let p;
  try { p = decodeURIComponent((req.url || '/').split('?')[0]); }
  catch { res.writeHead(400).end('bad request'); return; }
  if (p === '/') p = '/index.html';

  const rel = path.normalize(p).replace(/^([/\\]|[A-Za-z]:)/, '');
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }

  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 Not Found: ' + p); return; }
    const type = TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  });
}

async function start() {
  for (let i = 0; i < MAX_PORT_TRIES; i++) {
    const port = PORT + i;
    const server = http.createServer(handler);
    const result = await new Promise(resolve => {
      const onError = err => { server.removeListener('listening', onListening); resolve({ ok: false, err }); };
      const onListening = () => { server.removeListener('error', onError); resolve({ ok: true }); };
      server.once('error', onError);
      server.once('listening', onListening);
      server.listen(port);
    });
    if (result.ok) {
      server.on('error', err => console.error('[serve] server error:', err.message));
      console.log(`frontend ready: http://127.0.0.1:${port}/index.html`);
      if (i > 0) console.log(`  note: port ${PORT} was busy, fell back to ${port}`);
      return;
    }
    if (result.err.code !== 'EADDRINUSE') throw result.err;
    console.warn(`[serve] port ${port} busy (EADDRINUSE), trying ${port + 1} ...`);
    try { server.close(); } catch {}
  }
  throw new Error(`no free port in ${PORT}..${PORT + MAX_PORT_TRIES - 1}`);
}

start().catch(err => { console.error('[serve] failed:', err.message); process.exitCode = 1; });
