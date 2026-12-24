/* Server statis Dyson AI StyleMatch (Node.js, tanpa dependensi).
   Pemakaian:  node server.js [port]      -> http://localhost:8080
   Menangani permintaan paralel dengan baik (dibutuhkan untuk memuat
   beberapa shard model TensorFlow.js sekaligus). */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.argv[2] || process.env.PORT || 8080);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.md': 'text/markdown; charset=utf-8',
  '.bin': 'application/octet-stream', '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const rel = urlPath === '/' ? '/index.html' : urlPath;
    const full = path.normalize(path.join(ROOT, rel));
    if (full !== ROOT && !full.startsWith(ROOT + path.sep)) { res.writeHead(403, { 'Content-Type': 'text/plain' }); res.end('403'); return; }
    fs.stat(full, (err, st) => {
      if (err || !st.isFile()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 - Halaman tidak ditemukan');
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Content-Length': st.size,
        'Cache-Control': 'no-store'
      });
      if (req.method === 'HEAD') { res.end(); return; }
      fs.createReadStream(full).on('error', () => { try { res.destroy(); } catch (e) { /* ignore */ } }).pipe(res);
    });
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('500');
  }
});

server.on('error', (e) => {
  if (e && e.code === 'EADDRINUSE') console.error('Port ' + PORT + ' sudah dipakai. Coba: node server.js 8081');
  else console.error(e);
  process.exit(1);
});

server.listen(PORT, () => {
  console.log('Dyson AI StyleMatch berjalan di http://localhost:' + PORT + '  (Ctrl+C untuk berhenti)');
});
