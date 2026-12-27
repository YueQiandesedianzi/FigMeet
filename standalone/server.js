import { randomBytes } from 'node:crypto';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { apply } from '../plugins/dsh-workbench/index.js';
import { services } from './services.js';

const assets = new Map([
  ['/', './index.html'],
  ['/react.js', './node_modules/react/umd/react.production.min.js'],
  ['/react-dom.js', './node_modules/react-dom/umd/react-dom.production.min.js'],
  ['/mount.js', './mount.js'],
  ['/workbench.js', '../plugins/dsh-workbench/client.js'],
]);
const maxBody = 74 * 1024 ** 2; // two 26 MiB PPTX files, base64 + JSON

export async function start() {
  let route;
  apply({ ...services(), effect: fn => fn(), connection: { fetch: { register: entry => { route = entry; } } } });
  const token = randomBytes(32).toString('base64url');
  const server = createServer(async (req, res) => {
    const host = '127.0.0.1:' + server.address().port;
    const origin = 'http://' + host;
    const stop = status => { res.writeHead(status); res.end(); };
    const abort = new AbortController();
    res.on('close', () => { if (!res.writableFinished) abort.abort(); });
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
    try {
      if (req.headers.host !== host) return stop(403);
      if (req.method === 'GET' && assets.has(req.url)) {
        const html = req.url === '/';
        // The offline gallery runs its own inline code inside a sandboxed srcdoc.
        if (html) res.setHeader('Content-Security-Policy', "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; frame-src 'self'; img-src 'self' data: blob:; connect-src 'self'");
        res.setHeader('Content-Type', (html ? 'text/html' : 'text/javascript') + '; charset=utf-8');
        return res.end(await readFile(new URL(assets.get(req.url), import.meta.url)));
      }
      if (req.url !== route.path) return stop(404);
      if (req.method !== 'POST') return stop(405);
      if (req.headers.origin !== origin || req.headers.authorization !== 'Bearer ' + token) return stop(403);
      if (req.headers['content-type']?.split(';')[0] !== 'application/json') return stop(415);
      if (Number(req.headers['content-length']) > maxBody) return stop(413);
      const chunks = [];
      let length = 0;
      for await (const piece of req) {
        length += piece.length;
        if (length > maxBody) return stop(413);
        chunks.push(piece);
      }
      const response = await route.fetch(new Request(origin + route.path, { method: 'POST',
        headers: { 'Content-Type': 'application/json' }, signal: abort.signal, body: Buffer.concat(chunks) }));
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
    } catch {
      if (!res.headersSent) stop(500);
      else res.destroy();
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { server, url: 'http://127.0.0.1:' + server.address().port + '/#' + token };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  // Never read or overwrite an existing Harness profile in the standalone process.
  process.env.DSH_HOME = process.env.GROUP_MEETING_PPT_HOME || path.join(homedir(), '.group-meeting-ppt');
  process.env.GROUP_MEETING_PPT_TEMPLATE ||= fileURLToPath(
    new URL('../examples/dsh-block-bridge/group-meeting.pptx', import.meta.url));
  const { url } = await start();
  console.log('FigMeet 已启动。请在本机浏览器打开以下完整地址。请勿分享地址，按 Ctrl+C 退出。\n' + url);
}
