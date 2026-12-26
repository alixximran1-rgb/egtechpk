import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 4321);
const HOST = process.env.HOST || undefined;

function getLanUrls(port) {
  const urls = [];
  const nets = os.networkInterfaces();
  for (const entries of Object.values(nets)) {
    if (!entries) continue;
    for (const info of entries) {
      if (info.family === 'IPv4' && !info.internal) {
        urls.push(`http://${info.address}:${port}/`);
      }
    }
  }
  return urls;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const COMPRESSIBLE = new Set(['.html', '.css', '.js', '.json', '.xml', '.txt', '.svg', '.webmanifest']);

function resolveFile(reqPath) {
  const clean = decodeURIComponent(reqPath.split('?')[0]);
  if (clean.includes('..') || /^\/(src|storage|build\.mjs|dev-server\.mjs|package\.json)/.test(clean)) {
    return null;
  }

  const exact = path.join(ROOT, clean);
  if (fs.existsSync(exact) && fs.statSync(exact).isFile()) {
    return exact;
  }

  const indexCandidate = path.join(ROOT, clean, 'index.html');
  if (fs.existsSync(indexCandidate) && fs.statSync(indexCandidate).isFile()) {
    return indexCandidate;
  }

  return null;
}

const server = http.createServer((req, res) => {
  const rawUrl = req.url || '/';
  const [urlPath, queryStr = ''] = rawUrl.split('?');

  // Local dev handler for /api/contact.php
  if (urlPath === '/api/contact.php') {
    if (req.method !== 'POST') {
      res.writeHead(405, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
      return;
    }

    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 25000) req.destroy();
    });
    req.on('end', () => {
      try {
        const data = JSON.parse(body || '{}');
        if (data.website) {
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: true }));
          return;
        }
        const name = String(data.name || '').trim();
        const email = String(data.email || '').trim();
        const brief = String(data.brief || '').trim();
        if (!name || !brief || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          res.writeHead(422, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ ok: false, error: 'Valid name, email, and project brief are required.' }));
          return;
        }
        const storageDir = path.join(ROOT, 'storage');
        fs.mkdirSync(storageDir, { recursive: true });
        fs.appendFileSync(
          path.join(storageDir, 'dev-leads.jsonl'),
          JSON.stringify({ receivedAt: new Date().toISOString(), ...data }) + '\n',
          'utf8'
        );
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: true, mode: 'localhost' }));
      } catch {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ ok: false, error: 'Malformed JSON' }));
      }
    });
    return;
  }

  // Mirror Apache clean trailing slash redirect for extensionless directories
  if (urlPath !== '/' && !urlPath.endsWith('/') && !path.extname(urlPath)) {
    const dirIndex = path.join(ROOT, urlPath, 'index.html');
    if (fs.existsSync(dirIndex)) {
      res.writeHead(301, { Location: urlPath + '/' });
      res.end();
      return;
    }
  }

  const filePath = resolveFile(urlPath);
  if (!filePath) {
    const notFound = path.join(ROOT, '404.html');
    const buf = fs.readFileSync(notFound);
    res.writeHead(404, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Length': buf.length,
    });
    res.end(buf);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const isVersionedAsset = queryStr.includes('v=') || /\.(png|jpg|jpeg|webp|ico|svg|woff2)$/i.test(ext);
  const cacheHeaders = isVersionedAsset
    ? { 'Cache-Control': 'public, max-age=86400' }
    : {
        'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        Pragma: 'no-cache',
        Expires: '0',
      };

  fs.readFile(filePath, (err, rawBuf) => {
    if (err) {
      res.writeHead(500);
      res.end('Internal Server Error');
      return;
    }

    const acceptEnc = String(req.headers['accept-encoding'] || '');
    if (COMPRESSIBLE.has(ext) && acceptEnc.includes('gzip') && rawBuf.length > 1024) {
      zlib.gzip(rawBuf, (zErr, gzBuf) => {
        if (zErr) {
          res.writeHead(200, {
            'Content-Type': MIME[ext] || 'application/octet-stream',
            'Content-Length': rawBuf.length,
            ...cacheHeaders,
          });
          res.end(rawBuf);
          return;
        }
        res.writeHead(200, {
          'Content-Type': MIME[ext] || 'application/octet-stream',
          'Content-Encoding': 'gzip',
          'Content-Length': gzBuf.length,
          ...cacheHeaders,
          Vary: 'Accept-Encoding',
        });
        res.end(gzBuf);
      });
      return;
    }

    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'Content-Length': rawBuf.length,
      ...cacheHeaders,
    });
    res.end(rawBuf);
  });
});

// Listen on dual-stack (IPv6 ::1 + IPv4 0.0.0.0) by default so both localhost and LAN IPs work
server.listen(PORT, HOST, () => {
  console.log(`EG Tech local server running:`);
  console.log(`  Local:   http://localhost:${PORT}/`);
  for (const url of getLanUrls(PORT)) {
    console.log(`  Network: ${url}`);
  }
});
