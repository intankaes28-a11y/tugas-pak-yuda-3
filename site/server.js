/* Server statis + proxy AI opsional Dyson AI StyleMatch (Node.js, tanpa dependensi).
   Pemakaian:  node server.js [port]      -> http://localhost:8080
   Proxy AI (agar pengguna tidak perlu API key sendiri):
     - set env GEMINI_API_KEY (atau buat site/.tryon-key.json berisi { "geminiApiKey": "..." })
     - opsional: TRYON_PROVIDER=gemini|openrouter, GEMINI_IMAGE_MODEL, OPENROUTER_API_KEY
     - endpoint: GET /api/tryon/status, POST /api/tryon/generate (API key tidak pernah dikirim ke browser)
   Menangani permintaan paralel dengan baik (dibutuhkan untuk memuat
   beberapa shard model TensorFlow.js sekaligus). */
const http = require('http');
const https = require('https');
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

/* ---------- Konfigurasi kunci server (tidak pernah diekspos ke browser) ---------- */
function loadConfig() {
  let fileCfg = {};
  try { fileCfg = JSON.parse(fs.readFileSync(path.join(ROOT, '.tryon-key.json'), 'utf8')) || {}; } catch (e) { fileCfg = {}; }
  const keys = {
    gemini: process.env.GEMINI_API_KEY || fileCfg.geminiApiKey || '',
    openrouter: process.env.OPENROUTER_API_KEY || fileCfg.openrouterApiKey || ''
  };
  let provider = String(process.env.TRYON_PROVIDER || fileCfg.provider || 'gemini').toLowerCase();
  if (!keys[provider]) provider = keys.gemini ? 'gemini' : (keys.openrouter ? 'openrouter' : provider);
  return {
    provider: provider,
    keys: keys,
    geminiModel: process.env.GEMINI_IMAGE_MODEL || fileCfg.geminiModel || 'gemini-2.5-flash-image',
    openrouterModel: process.env.OPENROUTER_MODEL || fileCfg.openrouterModel || 'google/gemini-2.5-flash-image'
  };
}

function sendJson(res, status, obj) {
  const body = Buffer.from(JSON.stringify(obj), 'utf8');
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Content-Length': body.length, 'Cache-Control': 'no-store' });
  res.end(body);
}

function dataUrlParts(dataUrl) {
  const m = /^data:([^;]+);base64,(.+)$/i.exec(String(dataUrl || ''));
  if (!m) throw new Error('Format gambar tidak didukung.');
  return { mime: m[1], b64: m[2].replace(/\s+/g, '') };
}

function httpsJson(method, url, headers, bodyObj) {
  return new Promise((resolve, reject) => {
    let u;
    try { u = new URL(url); } catch (e) { reject(new Error('URL tidak valid.')); return; }
    const payload = bodyObj ? Buffer.from(JSON.stringify(bodyObj), 'utf8') : null;
    const req = https.request({
      hostname: u.hostname, port: u.port || 443, path: u.pathname + u.search, method: method,
      headers: Object.assign(payload ? { 'Content-Type': 'application/json', 'Content-Length': payload.length } : {}, headers || {})
    }, (r) => {
      const chunks = [];
      r.on('data', (c) => chunks.push(c));
      r.on('end', () => {
        const text = Buffer.concat(chunks).toString('utf8');
        let json = null;
        try { json = text ? JSON.parse(text) : null; } catch (e) { json = null; }
        resolve({ status: r.statusCode || 0, json: json, text: text });
      });
    });
    req.on('error', (e) => reject(new Error('Gagal menghubungi penyedia AI: ' + e.message)));
    if (payload) req.write(payload);
    req.end();
  });
}

function extractGeminiImage(json) {
  const cand = (json && json.candidates && json.candidates[0]) || {};
  const parts = (cand.content && cand.content.parts) || [];
  for (let i = 0; i < parts.length; i++) {
    const p = parts[i] || {};
    const inline = p.inlineData || p.inline_data;
    const mime = inline && (inline.mimeType || inline.mime_type);
    if (inline && inline.data && /^image\//.test(mime || '')) return 'data:' + mime + ';base64,' + inline.data;
  }
  const txt = parts.map((p) => (p && p.text) || '').filter(Boolean).join(' ').trim();
  return txt ? 'Model tidak mengembalikan gambar: ' + txt.slice(0, 200) : 'Model tidak mengembalikan gambar. Coba lagi.';
}

async function generateViaServer(payload) {
  const prompt = String(payload && payload.prompt || '');
  if (!prompt) return { ok: false, status: 400, error: 'Prompt try-on kosong.' };
  if (!payload.imageDataUrl) return { ok: false, status: 400, error: 'Belum ada foto pengguna.' };
  const cfg = loadConfig();
  const provider = (payload.provider && cfg.keys[String(payload.provider).toLowerCase()]) ? String(payload.provider).toLowerCase() : cfg.provider;
  const apiKey = cfg.keys[provider];
  if (!apiKey) return { ok: false, status: 503, error: 'Server AI belum dikonfigurasi. Isi API key di server (env GEMINI_API_KEY atau site/.tryon-key.json).' };
  let userParts;
  try { userParts = dataUrlParts(payload.imageDataUrl); } catch (e) { return { ok: false, status: 400, error: e.message }; }
  let refParts = null;
  if (payload.referenceDataUrl) { try { refParts = dataUrlParts(payload.referenceDataUrl); } catch (e) { refParts = null; } }

  if (provider === 'openrouter') {
    const content = [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: 'data:' + userParts.mime + ';base64,' + userParts.b64 } }];
    if (refParts) content.push({ type: 'image_url', image_url: { url: 'data:' + refParts.mime + ';base64,' + refParts.b64 } });
    const r = await httpsJson('POST', 'https://openrouter.ai/api/v1/chat/completions', { Authorization: 'Bearer ' + apiKey }, {
      model: payload.model || cfg.openrouterModel, modalities: ['image', 'text'], messages: [{ role: 'user', content: content }]
    });
    if (r.status < 200 || r.status >= 300) {
      const detail = (r.json && r.json.error && (r.json.error.message || r.json.error)) || r.text || '';
      return { ok: false, status: r.status || 502, error: 'Permintaan ditolak penyedia AI (' + (r.status || 502) + ')' + (detail ? ': ' + String(detail).slice(0, 240) : '.') };
    }
    const msg = ((r.json && r.json.choices && r.json.choices[0]) || {}).message || {};
    let dataUrl = '';
    if (Array.isArray(msg.images) && msg.images[0]) { const im = msg.images[0]; dataUrl = (im.image_url && im.image_url.url) || im.url || ''; }
    if (!dataUrl && Array.isArray(msg.content)) {
      const p = msg.content.filter((c) => c && (c.type === 'image_url' || c.image_url))[0];
      dataUrl = p ? ((p.image_url && p.image_url.url) || p.url || '') : '';
    }
    if (!/^data:image\//i.test(dataUrl)) return { ok: false, status: 502, error: 'Penyedia AI tidak mengembalikan gambar. Coba lagi.' };
    return { ok: true, imageDataUrl: dataUrl, provider: 'openrouter', model: payload.model || cfg.openrouterModel };
  }

  // Gemini (default): foto pengguna = gambar 1, foto referensi hairstyle = gambar 2
  const models = payload.model ? [payload.model] : [cfg.geminiModel, 'gemini-2.5-flash-image-preview'];
  const parts = [{ text: prompt }, { inline_data: { mime_type: userParts.mime, data: userParts.b64 } }];
  if (refParts) parts.push({ inline_data: { mime_type: refParts.mime, data: refParts.b64 } });
  let last = null;
  for (let i = 0; i < models.length; i++) {
    const m = models[i];
    if (!m || (i > 0 && m === models[0])) continue;
    const r = await httpsJson('POST', 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(m) + ':generateContent', { 'x-goog-api-key': apiKey }, {
      contents: [{ role: 'user', parts: parts }]
    });
    if (r.status >= 200 && r.status < 300) {
      const img = extractGeminiImage(r.json);
      if (/^data:image\//.test(img)) return { ok: true, imageDataUrl: img, provider: 'gemini', model: m };
      last = { ok: false, status: 502, error: img };
      continue;
    }
    const detail = (r.json && r.json.error && (r.json.error.message || r.json.error)) || r.text || '';
    last = { ok: false, status: r.status || 502, error: 'Permintaan ditolak Gemini (' + (r.status || 502) + ')' + (detail ? ': ' + String(detail).slice(0, 240) : '.') };
    if (r.status === 404 && i < models.length - 1) continue;
    return last;
  }
  return last || { ok: false, status: 502, error: 'Model Gemini tidak tersedia.' };
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(new Error('Ukuran permintaan terlalu besar.')); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

const server = http.createServer((req, res) => {
  try {
    const urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (urlPath === '/api/tryon/status' && req.method === 'GET') {
      const cfg = loadConfig();
      const available = !!cfg.keys[cfg.provider];
      sendJson(res, 200, { available: available, provider: available ? cfg.provider : null, model: available ? (cfg.provider === 'openrouter' ? cfg.openrouterModel : cfg.geminiModel) : null });
      return;
    }
    if (urlPath === '/api/tryon/generate' && req.method === 'POST') {
      readBody(req, 24 * 1024 * 1024).then(async (text) => {
        try {
          const payload = JSON.parse(text || '{}');
          const out = await generateViaServer(payload);
          sendJson(res, out.ok ? 200 : (out.status || 500), out);
        } catch (e) {
          sendJson(res, 400, { ok: false, error: 'Permintaan tidak valid: ' + (e && e.message ? e.message : String(e)) });
        }
      }).catch((e) => sendJson(res, 413, { ok: false, error: e && e.message ? e.message : 'Permintaan terlalu besar.' }));
      return;
    }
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
  const cfg = loadConfig();
  console.log('Dyson AI StyleMatch berjalan di http://localhost:' + PORT + '  (Ctrl+C untuk berhenti)');
  console.log(cfg.keys[cfg.provider] ? ('Proxy AI server aktif: ' + cfg.provider) : 'Proxy AI server belum aktif (set GEMINI_API_KEY atau site/.tryon-key.json untuk try-on tanpa API key pengguna).');
});
