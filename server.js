const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const DEFAULT_PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

let currentPort = DEFAULT_PORT;
let portAttempts = 0;

function resolveFilePath(requestUrl) {
  const cleanUrl = (requestUrl || '/').split('?')[0];
  let decodedPath = '';
  try {
    decodedPath = cleanUrl === '/' ? 'index.html' : decodeURIComponent(cleanUrl).replace(/^\/+/, '');
  } catch {
    return null;
  }
  const resolved = path.resolve(ROOT_DIR, decodedPath);

  if (!resolved.startsWith(ROOT_DIR)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  const filePath = resolveFilePath(req.url);
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(filePath).pipe(res);
  });
});

function startServer(port) {
  server.listen(port, '127.0.0.1', () => {
    console.log('');
    console.log('  LokaNusa — Media Budaya & Wisata Nusantara');
    console.log(`  Server berjalan di: http://localhost:${port}`);
    console.log('  Tekan Ctrl+C untuk menghentikan server.');
    console.log('');
  });
}

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && portAttempts < 10) {
    portAttempts += 1;
    currentPort += 1;
    console.warn(`Port ${currentPort - 1} sedang digunakan, mencoba port ${currentPort}...`);
    startServer(currentPort);
  } else {
    console.error('Gagal menjalankan server:', err);
    process.exit(1);
  }
});

startServer(currentPort);
