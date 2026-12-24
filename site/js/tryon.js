/* =========================================================
   Dyson AI StyleMatch — Virtual Try-On (Edit Hairstyle dengan AI generatif)

   Modul ini:
   1. Menyusun prompt edit rambut berbahasa Inggris untuk tiap hairstyle di katalog:
      hanya rambut yang diubah; wajah, struktur wajah, tekstur kulit, ekspresi,
      makeup, kacamata/aksesori, pakaian, pose, pencahayaan, dan latar tetap.
   2. Memanggil penyedia AI editor gambar pilihan pengguna (Google Gemini /
      OpenAI / OpenRouter) memakai API key milik pengguna yang disimpan lokal
      di browser (localStorage). Tidak ada server perantara Dyson AI StyleMatch.
   3. Menyusun pratinjau lokal di browser TANPA API key: rambut dari foto referensi
      hairstyle dipindahkan ke foto pengguna dengan kanvas (selaras landmark wajah),
      sehingga hasil langsung tampil tanpa perlu menyalin prompt ke Gemini.
   4. Menyediakan mode manual: prompt disalin lalu ditempel sendiri oleh
      pengguna di Gemini/ChatGPT bersama fotonya (opsional, sekunder).
   ========================================================= */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'dyson_stylematch_tryon_v1';

  /* ---------- Penyedia AI editor gambar ---------- */
  const PROVIDERS = {
    gemini: {
      label: 'Google Gemini (AI Studio)',
      short: 'Gemini',
      model: 'gemini-2.5-flash-image',
      models: ['gemini-2.5-flash-image', 'gemini-2.5-flash-image-preview'],
      keyUrl: 'https://aistudio.google.com/app/apikey',
      keyPlaceholder: 'AIza...',
      note: 'Model Gemini 2.5 Flash Image ("Nano Banana") — tersedia kuota gratis di Google AI Studio.'
    },
    openai: {
      label: 'OpenAI (gpt-image-1)',
      short: 'OpenAI',
      model: 'gpt-image-1',
      models: ['gpt-image-1'],
      keyUrl: 'https://platform.openai.com/api-keys',
      keyPlaceholder: 'sk-...',
      note: 'Model gpt-image-1 lewat endpoint Images Edits (berbayar, perlu saldo API).'
    },
    openrouter: {
      label: 'OpenRouter (Gemini Image)',
      short: 'OpenRouter',
      model: 'google/gemini-2.5-flash-image',
      models: ['google/gemini-2.5-flash-image'],
      keyUrl: 'https://openrouter.ai/keys',
      keyPlaceholder: 'sk-or-...',
      note: 'Satu API key untuk banyak model; dipakai model Gemini 2.5 Flash Image.'
    }
  };
  const PROVIDER_ORDER = ['gemini', 'openai', 'openrouter'];

  /* ---------- Potongan prompt (persis sesuai template pengguna) ---------- */
  const PROMPT_HEAD = 'Edit only the hairstyle of the person in the input photo to ';
  const PROMPT_KEEP = "Keep the person's exact facial identity, facial structure, skin texture, expression, makeup, eyeglasses or accessories, clothing, pose, lighting, and background completely unchanged.";
  const PROMPT_QUALITY = 'Ensure natural hairline blending, realistic hair strands, soft shadows on the forehead and neck, and photorealistic studio quality.';

  /* ---------- Deskripsi visual bahasa Inggris untuk 50 hairstyle di katalog ---------- */
  const HAIR_EN = {
    /* ---- Wanita (40) ---- */
    'bob-cut': 'a classic chin-length bob cut with a softly rounded shape and full, glossy ends',
    'pixie-cut': 'a short, chic pixie cut with textured layers on top and a tapered nape and sides',
    'lob': 'a long bob (lob) that falls just below the shoulders with soft, straight ends',
    'layered-hair': 'medium-to-long hair with multiple cascading layers that add volume at the crown and soft movement at the ends',
    'straight-hair': 'sleek, straight hair falling smoothly past the shoulders with a natural glossy finish',
    'wavy-hair': 'soft, natural wavy hair with loose S-shaped waves from mid-length to the ends',
    'ponytail': 'a classic medium-height ponytail with smooth hair pulled back and the tail falling naturally',
    'high-ponytail': 'a high, bouncy ponytail positioned at the top-back of the head with sleek sides',
    'low-ponytail': 'a polished low ponytail gathered at the nape with smooth, sleek hair',
    'bun': 'a neat, rounded classic bun placed at the back of the head',
    'messy-bun': 'a relaxed, textured messy bun with loose tendrils framing the face',
    'top-knot': 'a high top knot bun sitting at the crown with clean, lifted sides',
    'french-braid': 'a classic three-strand French braid starting at the crown and running down the back',
    'fishtail-braid': 'a delicate fishtail braid with interwoven herringbone strands falling over one shoulder',
    'braided-pigtails': 'two symmetrical braided pigtails resting over the shoulders',
    'half-up-half-down': 'a half-up half-down hairstyle with the top section softly pulled back and the rest flowing loose',
    'space-buns': 'two playful high space buns on either side of the crown with smooth edges',
    'bangs': 'full, softly rounded bangs covering the forehead with the rest of the hair worn down',
    'soft-curtain-bangs': 'soft, airy curtain bangs parted in the middle and sweeping outward, blending into loose waves',
    'long-layered-waves': 'long, voluminous layered waves with cascading layers flowing past the shoulders',
    'glass-hair-straight': 'ultra-sleek, mirror-shiny glass hair, pin-straight with a sharp center part and glass-like shine',
    'korean-low-ponytail': 'an elegant Korean-style low ponytail gathered at the nape with a soft face-framing strand',
    'messy-luxury-bun': 'a romantic low messy bun with loose, wispy tendrils framing the face',
    'half-up-claw-clip': 'a half-up style with the upper section twisted and secured with a claw clip, the rest falling loose',
    'butterfly-haircut': 'a butterfly haircut with short, feathered layers around the face and long, flowing layers below',
    'face-framing-layers': 'long hair with soft face-framing layers curved around the cheeks and jawline',
    'loose-curls': 'long, loose, bouncy curls with defined ringlets from mid-length to the ends',
    'silk-ribbon-ponytail': 'a graceful low ponytail tied with a silk ribbon, with soft smooth hair',
    'natural-black-glossy-hair': 'long, natural black hair with a healthy glossy shine and smooth straight texture',
    'minimal-rich-girl-hairstyle': 'a polished minimal rich-girl look: a sleek low bun with a clean center part, smooth and glossy',
    'soft-curls': 'soft, romantic curls with medium-volume ringlets and a natural finish',
    'braided-style': 'an intricate braided style with a braid woven along the side or crown and soft loose strands',
    'beach-waves': 'effortless beach waves with tousled, textured medium-length waves and a relaxed finish',
    'side-braid': 'a loose side braid draped over one shoulder with soft, wispy face-framing strands',
    'volume-open-hair': 'long open hair worn down with generous blow-out volume and lifted roots',
    'natural-straight': 'naturally straight, healthy hair worn down with a smooth natural finish',
    'claw-clip': 'hair twisted up and secured with a large claw clip, with loose ends escaping naturally',
    'short-side-braid': 'a short side braid starting near the temple and falling over the shoulder with soft loose strands',
    'soft-waves': 'soft, loose waves with gentle bends, smooth and natural movement',
    'wet-look-bob': 'a sleek wet-look bob with a glossy, piecey texture and sharp straight ends',
    /* ---- Pria (10) ---- */
    'buzz-cut': 'a very short, all-over buzz cut cropped close to the scalp with clean, even edges',
    'textured-crop': 'a short textured crop with a choppy, messy fringe on top and faded sides',
    'edgar-cut': 'an Edgar cut with a blunt, straight-across heavy fringe and short faded sides',
    'quiff': 'a voluminous quiff with the front hair lifted up and back, shorter tapered sides',
    'slick-back': 'sleek slicked-back hair combed straight back from the forehead with a glossy finish',
    'curly-top-fade': 'a curly-top fade: voluminous natural curls on top with closely faded sides and back',
    'man-bun': 'long hair pulled back tightly into a man bun at the crown, with sleek sides',
    'mullet': 'a modern mullet: short cropped sides and top with long, textured hair flowing at the back',
    'middle-part': 'medium-length, center-parted hair falling evenly on both sides with a soft, natural flow',
    'long-layers': "long, layered men's hair flowing past the shoulders with a soft natural texture"
  };

  /* ---------- Prompt ---------- */
  /* Aturan tambahan agar hasil edit tidak melanggar gender & panjang rambut:
     - pria hanya memakai potongan pria (tidak pernah berubah menjadi rambut wanita), wanita sebaliknya;
     - rambut panjang tetap panjang, rambut pendek tetap pendek (tidak ditukar). */
  const GENDER_CLAUSE = {
    male: "The person is a man: use a men's haircut only and never a women's hairstyle.",
    female: "The person is a woman: use a women's hairstyle only and never a men's haircut."
  };
  const LENGTH_CLAUSE = {
    long: 'Keep the hair long — do not shorten it into a short or medium hairstyle; the final hair length must remain long.',
    medium: 'Keep the hair medium length — do not make it very short or very long; the final hair length must remain medium.',
    short: 'Keep the hair short — do not lengthen it into a medium or long hairstyle; the final hair length must remain short.',
    unknown: "Preserve the person's current hair length — never turn long hair into short hair or short hair into long hair."
  };
  /* Klausa referensi gambar: foto referensi hairstyle dikirim sebagai gambar kedua sehingga AI
     menyalin gaya rambut dari gambar rekomendasi, bukan hanya dari teks deskripsi. Wajah pengguna
     di gambar pertama tidak boleh berubah. */
  const REFERENCE_CLAUSE = "The second image is the hairstyle reference: use it only for the hairstyle (cut, shape, layers, texture, volume, and parting) and recreate that hairstyle on the person in the first image as closely as possible. Never copy the second person's face, identity, skin, clothes, or background; the first image's face, facial features, and skin must stay exactly the same.";
  function genderClause(gender) { return GENDER_CLAUSE[gender === 'male' ? 'male' : 'female']; }
  function lengthClause(hairLength) { return LENGTH_CLAUSE[hairLength === 'long' || hairLength === 'short' || hairLength === 'medium' ? hairLength : 'unknown']; }
  function buildPrompt(h, opts) {
    if (!h) throw new Error('Hairstyle tidak ditemukan.');
    opts = opts || {};
    const visual = HAIR_EN[h.id] || h.tagline || h.name;
    const gender = opts.gender === 'male' || opts.gender === 'female' ? opts.gender : (h.gender || 'female');
    const base = PROMPT_HEAD + h.name + ' — ' + visual + '. ' + PROMPT_KEEP + ' ' + PROMPT_QUALITY;
    const core = base + ' ' + genderClause(gender) + ' ' + lengthClause(opts.hairLength);
    return opts.referenceImage ? core + ' ' + REFERENCE_CLAUSE : core;
  }

  /* ---------- Pengaturan (provider + API key) di localStorage ---------- */
  function readRaw() {
    try {
      const raw = global.localStorage && global.localStorage.getItem(STORAGE_KEY);
      const obj = raw ? JSON.parse(raw) : null;
      return obj && typeof obj === 'object' ? obj : {};
    } catch (e) { return {}; }
  }
  function getSettings() {
    const raw = readRaw();
    const provider = PROVIDERS[raw.provider] ? raw.provider : 'gemini';
    const keys = {};
    PROVIDER_ORDER.forEach((k) => { keys[k] = raw.keys && typeof raw.keys[k] === 'string' ? raw.keys[k] : ''; });
    return { provider: provider, keys: keys, auto: raw.auto !== false };
  }
  function saveSettings(s) {
    const cur = getSettings();
    const next = {
      provider: s && PROVIDERS[s.provider] ? s.provider : cur.provider,
      keys: Object.assign({}, cur.keys, (s && s.keys) || {}),
      auto: s && typeof s.auto === 'boolean' ? s.auto : cur.auto
    };
    PROVIDER_ORDER.forEach((k) => { next.keys[k] = typeof next.keys[k] === 'string' ? next.keys[k] : ''; });
    try { global.localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); return true; } catch (e) { return false; }
  }

  /* ---------- Utilitas gambar ---------- */
  function dataUrlParts(dataUrl) {
    const m = /^data:([^;,]+)((?:;[^,]*)?),([\s\S]*)$/.exec(String(dataUrl || ''));
    if (!m || !/;base64/i.test(m[2])) throw new Error('Format foto tidak didukung untuk try-on.');
    return { mime: m[1], b64: m[3].replace(/\s+/g, '') };
  }
  function base64ToBlob(b64, mime) {
    const bin = global.atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new global.Blob([bytes], { type: mime || 'image/jpeg' });
  }
  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const fr = new global.FileReader();
      fr.onload = () => resolve(String(fr.result || ''));
      fr.onerror = () => reject(new Error('Gagal membaca gambar hasil.'));
      fr.readAsDataURL(blob);
    });
  }
  async function toDataUrl(src, fetchImpl) {
    if (/^data:/i.test(String(src || ''))) return src;
    const res = await fetchImpl(src);
    if (!res.ok) throw new Error('Gagal memuat foto untuk try-on.');
    return blobToDataUrl(await res.blob());
  }

  /* ---------- Error API yang ramah pengguna ---------- */
  async function apiError(res, provider) {
    let detail = '';
    try {
      const j = await res.json();
      detail = (j && j.error && (typeof j.error === 'string' ? j.error : (j.error.message || ''))) || (j && j.message) || '';
      if (typeof detail !== 'string') detail = JSON.stringify(detail);
    } catch (e) { /* abaikan */ }
    const name = (PROVIDERS[provider] || {}).short || 'AI';
    let msg;
    const badKey = /api key not valid|api_key_invalid|api key expired|invalid api key|incorrect api key/i.test(detail);
    if (res.status === 401 || res.status === 403) msg = 'API key ' + name + ' ditolak atau tidak punya izin. Periksa kembali API key Anda.';
    else if (res.status === 400 && badKey) msg = 'API key ' + name + ' tidak valid atau sudah kedaluwarsa. Periksa kembali API key Anda.';
    else if (res.status === 400 && /api key|api_key|credential/i.test(detail)) msg = 'API key ' + name + ' ditolak atau tidak valid. Periksa kembali API key Anda.';
    else if (res.status === 404) msg = 'Model ' + name + ' tidak ditemukan atau belum tersedia untuk API key Anda.';
    else if (res.status === 429) msg = 'Kuota/rate limit ' + name + ' habis atau terlalu cepat. Tunggu sebentar lalu coba lagi.';
    else if (res.status >= 500) msg = 'Server ' + name + ' sedang bermasalah (' + res.status + '). Coba lagi beberapa saat.';
    else msg = 'Permintaan ditolak ' + name + ' (' + res.status + ')' + (detail ? ': ' + detail.slice(0, 240) : '.');
    const err = new Error(msg);
    err.status = res.status; err.provider = provider;
    return err;
  }

  /* ---------- Google Gemini (generateContent) ---------- */
  function extractGeminiImage(json) {
    const cand = (json && json.candidates && json.candidates[0]) || {};
    const parts = (cand.content && cand.content.parts) || [];
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i] || {};
      const inline = p.inlineData || p.inline_data;
      const mime = inline && (inline.mimeType || inline.mime_type);
      if (inline && inline.data && /^image\//.test(mime || '')) {
        return 'data:' + mime + ';base64,' + inline.data;
      }
    }
    const txt = parts.map((p) => (p && p.text) || '').filter(Boolean).join(' ').trim();
    if (txt) throw new Error('Model tidak mengembalikan gambar: ' + txt.slice(0, 200));
    throw new Error('Model tidak mengembalikan gambar. Coba lagi atau gunakan provider lain.');
  }
  async function callGemini(apiKey, dataUrl, prompt, fetchImpl, modelOverride, refDataUrl) {
    const parts = dataUrlParts(dataUrl);
    const requestParts = [{ text: prompt }, { inline_data: { mime_type: parts.mime, data: parts.b64 } }];
    if (refDataUrl) {
      const rp = dataUrlParts(refDataUrl);
      requestParts.push({ inline_data: { mime_type: rp.mime, data: rp.b64 } });
    }
    const models = modelOverride ? [modelOverride] : PROVIDERS.gemini.models;
    let lastErr = null;
    for (let i = 0; i < models.length; i++) {
      const m = models[i];
      const res = await fetchImpl('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(m) + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: requestParts }]
        })
      });
      if (!res.ok) {
        const err = await apiError(res, 'gemini');
        if (res.status === 404 && i < models.length - 1) { lastErr = err; continue; }
        throw err;
      }
      const json = await res.json();
      return { imageDataUrl: extractGeminiImage(json), model: m };
    }
    throw lastErr || new Error('Model Gemini tidak tersedia.');
  }

  /* ---------- OpenAI (images/edits, multipart) ---------- */
  async function callOpenAI(apiKey, dataUrl, prompt, fetchImpl, modelOverride, refDataUrl) {
    const parts = dataUrlParts(dataUrl);
    const model = modelOverride || PROVIDERS.openai.model;
    const ext = (parts.mime.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    const fd = new global.FormData();
    fd.append('model', model);
    if (refDataUrl) {
      // gpt-image-1 menerima beberapa gambar lewat field image[] (gambar 1 = foto pengguna, gambar 2 = referensi hairstyle)
      const rp = dataUrlParts(refDataUrl);
      const rext = (rp.mime.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
      fd.append('image[]', base64ToBlob(parts.b64, parts.mime), 'photo.' + ext);
      fd.append('image[]', base64ToBlob(rp.b64, rp.mime), 'hairstyle-reference.' + rext);
    } else {
      fd.append('image', base64ToBlob(parts.b64, parts.mime), 'photo.' + ext);
    }
    fd.append('prompt', prompt);
    const res = await fetchImpl('https://api.openai.com/v1/images/edits', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + apiKey },
      body: fd
    });
    if (!res.ok) throw await apiError(res, 'openai');
    const json = await res.json();
    const d = (json && json.data && json.data[0]) || {};
    if (d.b64_json) return { imageDataUrl: 'data:image/png;base64,' + d.b64_json, model: model };
    if (d.url) return { imageDataUrl: d.url, model: model };
    throw new Error('OpenAI tidak mengembalikan gambar. Coba lagi.');
  }

  /* ---------- OpenRouter (chat/completions dengan modality gambar) ---------- */
  async function callOpenRouter(apiKey, dataUrl, prompt, fetchImpl, modelOverride, refDataUrl) {
    const model = modelOverride || PROVIDERS.openrouter.model;
    const content = [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: dataUrl } }];
    if (refDataUrl) content.push({ type: 'image_url', image_url: { url: refDataUrl } });
    const res = await fetchImpl('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + apiKey },
      body: JSON.stringify({
        model: model,
        modalities: ['image', 'text'],
        messages: [{ role: 'user', content: content }]
      })
    });
    if (!res.ok) throw await apiError(res, 'openrouter');
    const json = await res.json();
    const msg = ((json && json.choices && json.choices[0]) || {}).message || {};
    let url = '';
    if (Array.isArray(msg.images) && msg.images[0]) {
      const im = msg.images[0];
      url = (im.image_url && im.image_url.url) || im.url || '';
    }
    if (!url && Array.isArray(msg.content)) {
      const p = msg.content.filter((c) => c && (c.type === 'image_url' || c.image_url))[0];
      url = p ? ((p.image_url && p.image_url.url) || p.url || '') : '';
    }
    if (!url) throw new Error('OpenRouter tidak mengembalikan gambar. Coba lagi atau gunakan provider lain.');
    if (/^data:image\//i.test(url)) return { imageDataUrl: url, model: model };
    const r2 = await fetchImpl(url);
    if (!r2.ok) throw new Error('Gagal mengunduh gambar hasil dari OpenRouter.');
    return { imageDataUrl: await blobToDataUrl(await r2.blob()), model: model };
  }

  /* ---------- Fungsi utama ---------- */
  async function generate(opts) {
    opts = opts || {};
    const now = () => (global.performance && global.performance.now ? global.performance.now() : Date.now());
    const t0 = now();
    const provider = PROVIDERS[opts.provider] ? opts.provider : 'gemini';
    const apiKey = String(opts.apiKey || '').trim();
    if (!apiKey) throw new Error('API key belum diisi. Buka Pengaturan AI editor gambar lalu tempel API key Anda.');
    if (!opts.imageDataUrl) throw new Error('Belum ada foto. Unggah foto terlebih dahulu.');
    if (!opts.prompt) throw new Error('Prompt try-on kosong.');
    const fetchImpl = opts.fetchImpl || api._fetch || generate._fetch || (global.fetch ? global.fetch.bind(global) : null);
    if (!fetchImpl) throw new Error('Browser tidak mendukung fetch.');
    const dataUrl = await toDataUrl(opts.imageDataUrl, fetchImpl);
    // Gambar referensi hairstyle (opsional): dikirim sebagai gambar kedua agar AI menyalin gaya
    // rambut dari gambar rekomendasi. Bila gagal dimuat, AI tetap memakai deskripsi teks prompt.
    let refDataUrl = null;
    if (opts.referenceUrl) {
      try { refDataUrl = await toDataUrl(opts.referenceUrl, fetchImpl); } catch (e) { refDataUrl = null; }
    }
    let out;
    if (provider === 'gemini') out = await callGemini(apiKey, dataUrl, opts.prompt, fetchImpl, opts.model, refDataUrl);
    else if (provider === 'openai') out = await callOpenAI(apiKey, dataUrl, opts.prompt, fetchImpl, opts.model, refDataUrl);
    else out = await callOpenRouter(apiKey, dataUrl, opts.prompt, fetchImpl, opts.model, refDataUrl);
    return { imageDataUrl: out.imageDataUrl, provider: provider, model: out.model, ms: Math.round(now() - t0) };
  }
  generate._fetch = null; // dapat diganti untuk pengujian

  /* ---------- Proxy AI server (API key disimpan di server, pengguna tidak perlu API key) ---------- */
  async function probeServer(opts) {
    opts = opts || {};
    // Sengaja TIDAK memakai api._fetch (stub pengujian) agar deteksi server memakai jaringan nyata.
    const fetchImpl = opts.fetchImpl || (global.fetch ? global.fetch.bind(global) : null);
    if (!fetchImpl) return { available: false };
    if (global.location && global.location.protocol === 'file:' && !opts.fetchImpl) return { available: false };
    try {
      const res = await fetchImpl('api/tryon/status', { method: 'GET' });
      if (!res || !res.ok) return { available: false };
      const j = await res.json();
      return { available: !!(j && j.available), provider: (j && j.provider) || null, model: (j && j.model) || null };
    } catch (e) { return { available: false }; }
  }
  async function generateProxy(opts) {
    opts = opts || {};
    const now = () => (global.performance && global.performance.now ? global.performance.now() : Date.now());
    const t0 = now();
    const fetchImpl = opts.fetchImpl || api._fetch || generate._fetch || (global.fetch ? global.fetch.bind(global) : null);
    if (!fetchImpl) throw new Error('Browser tidak mendukung fetch.');
    if (!opts.imageDataUrl) throw new Error('Belum ada foto. Unggah foto terlebih dahulu.');
    if (!opts.prompt) throw new Error('Prompt try-on kosong.');
    const imageDataUrl = await toDataUrl(opts.imageDataUrl, fetchImpl);
    let referenceDataUrl = null;
    if (opts.referenceUrl) { try { referenceDataUrl = await toDataUrl(opts.referenceUrl, fetchImpl); } catch (e) { referenceDataUrl = null; } }
    const body = { imageDataUrl: imageDataUrl, referenceDataUrl: referenceDataUrl, prompt: opts.prompt };
    if (opts.provider) body.provider = opts.provider;
    const res = await fetchImpl('api/tryon/generate', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
    });
    let json = null;
    try { json = await res.json(); } catch (e) { json = null; }
    if (!res.ok || !json || !json.ok || !json.imageDataUrl) {
      const msg = (json && json.error) ? json.error : 'Server AI gagal membuat gambar hasil (' + ((res && res.status) || 'jaringan') + ').';
      const err = new Error(msg);
      err.status = res && res.status; err.provider = 'server';
      throw err;
    }
    return { imageDataUrl: json.imageDataUrl, provider: json.provider || 'server', model: json.model || 'server', ms: Math.round(now() - t0) };
  }

  /* ================= Try-on lokal di browser (tanpa API key) =================
     "Transplant" rambut dari foto referensi hairstyle ke foto pengguna:
       1. Wajah pengguna & wajah referensi dideteksi BlazeFace (kotak + landmark mata).
       2. Transformasi similaritas (geser, skala, rotasi) menyelaraskan kedua mata pengguna
          dengan mata referensi sehingga posisi rambut jatuh di kepala pengguna.
       3. Masker rambut referensi diekstrak via flood fill warna rambut dari mahkota,
          dengan oval wajah (alis, mata, hidung, mulut, dagu) dilindungi.
       4. Warna rambut referensi digeser ke warna rambut pengguna (variasi terang-gelap dijaga).
       5. Rambut lama pengguna yang tidak tertutup gaya baru dihapus dengan inpainting
          difusi sederhana pada grid kecil.
     Hasil berupa pratinjau lokal (simulasi, bukan hasil AI generatif) dan dibuat sepenuhnya
     di browser — tidak ada foto yang dikirim ke mana pun. */
  function loadImg(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Gambar tidak dapat dimuat.'));
      img.src = url;
    });
  }
  function hsvOf(r, g, b) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), ch = mx - mn;
    const s = mx ? ch / mx : 0;
    let h = 0;
    if (ch) {
      if (mx === r) h = ((g - b) / ch) % 6;
      else if (mx === g) h = (b - r) / ch + 2;
      else h = (r - g) / ch + 4;
      h *= 60; if (h < 0) h += 360;
    }
    return [h, s, mx];
  }
  function hairToneLike(r, g, b) {
    const lum = 0.299 * r + 0.587 * g + 0.114 * b, hs = hsvOf(r, g, b), h = hs[0], s = hs[1];
    if (lum < 92 && (s < 0.42 || (h >= 5 && h <= 52 && s < 0.78))) return true; // hitam / cokelat tua
    if (s >= 0.20 && h >= 6 && h <= 55 && lum >= 25 && lum < 215) return true; // cokelat / pirang / auburn
    return false;
  }
  function isSkinYC(r, g, b) {
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
    const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
    return y > 34 && cb >= 72 && cb <= 134 && cr >= 130 && cr <= 192 && r >= g && (r - b) >= 14 && (cr - cb) >= 16;
  }
  function isWarm(r, g, b) {
    const y = 0.299 * r + 0.587 * g + 0.114 * b;
    return y > 38 && r > g && g >= b - 4 && (r - b) >= 12 && (r - b) <= 130;
  }
  function medianOf(arr) {
    const a = arr.slice().sort((x, y) => x - y);
    return a.length ? a[Math.floor(a.length / 2)] : 0;
  }
  function colorDist(p, q) { return Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]); }

  function gridFrom(cv, gw, gh) {
    const c = document.createElement('canvas'); c.width = gw; c.height = gh;
    const x = c.getContext('2d'); x.fillStyle = '#ffffff'; x.fillRect(0, 0, gw, gh); x.drawImage(cv, 0, 0, gw, gh);
    return x.getImageData(0, 0, gw, gh);
  }

  const LEN_EXTENT = { short: 0.12, medium: 0.9, long: 1.85, user: 2.5 };

  /* Ekstrak masker rambut dari citra grid kecil di sekitar kotak wajah.
     Perbaikan presisi: latar dipisahkan dengan flood fill kontinuitas warna dari tepi gambar
     (tahan terhadap latar bergradasi/bayangan), rambut diambil hanya yang terhubung ke mahkota,
     dan tepi masker dihaluskan untuk batas rambut yang lembut. */
  function analyzeHair(data, gw, gh, box, lenKey) {
    const x0 = box.x0 * gw, x1 = box.x1 * gw, y0 = box.y0 * gh, y1 = box.y1 * gh;
    const fw = Math.max(4, x1 - x0), fh = Math.max(4, y1 - y0), cx = (x0 + x1) / 2;
    // oval wajah yang dilindungi (alis..dagu); nilai <= 1 berarti di dalam wajah.
    // Sisi dibuat cukup sempit (0.43 fw) karena kotak wajah BlazeFace pada foto 3/4 bisa
    // mencakup rambut di samping wajah — rambut itu harus tetap masuk masker.
    const oval = (px, py) => { const dx = (px - cx) / (0.43 * fw), dy = (py - (y0 + 0.60 * fh)) / (0.48 * fh); return dx * dx + dy * dy; };
    const px = (x, y) => { const i = (y * gw + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
    const corners = [[1, 1], [gw - 2, 1], [1, gh - 2], [gw - 2, gh - 2]];
    let br = 0, bgc = 0, bb = 0;
    corners.forEach((c) => { const p = px(c[0], c[1]); br += p[0]; bgc += p[1]; bb += p[2]; });
    const bgRef = [br / 4, bgc / 4, bb / 4];
    // 0. Masker latar: banjir dari semua tepi gambar, menyebar selama warna tetangga mirip
    // (kontinuitas lokal) — latar bergradasi/bayangan ikut terpisah tanpa memakan rambut.
    const bg = new Uint8Array(gw * gh);
    const q = [];
    const seedBg = (x, y) => { const i = y * gw + x; if (!bg[i]) { bg[i] = 1; q.push(i); } };
    for (let x = 0; x < gw; x++) { seedBg(x, 0); seedBg(x, gh - 1); }
    for (let y = 1; y < gh - 1; y++) { seedBg(0, y); seedBg(gw - 1, y); }
    for (let qi = 0; qi < q.length; qi++) {
      const i = q[qi], gx = i % gw, gy = (i - gx) / gw, cd = i * 4;
      const nb = [[gx - 1, gy], [gx + 1, gy], [gx, gy - 1], [gx, gy + 1]];
      for (let k = 0; k < 4; k++) {
        const nx = nb[k][0], ny = nb[k][1];
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
        const j = ny * gw + nx;
        if (bg[j]) continue;
        const dd = Math.abs(data[j * 4] - data[cd]) + Math.abs(data[j * 4 + 1] - data[cd + 1]) + Math.abs(data[j * 4 + 2] - data[cd + 2]);
        const dg = Math.abs(data[j * 4] - bgRef[0]) + Math.abs(data[j * 4 + 1] - bgRef[1]) + Math.abs(data[j * 4 + 2] - bgRef[2]);
        // syarat ganda: mirip tetangga (gradasi halus) DAN tidak terlalu jauh dari warna latar
        // acuan — mencegah banjir "merembes" melewati tepi antih-alias ke dalam rambut gelap.
        if (dd < 24 && dg < 115) { bg[j] = 1; q.push(j); }
      }
    }
    const nearBgAt = (x, y, p) => bg[y * gw + x] === 1 || colorDist(p, bgRef) < 40;
    const nearBg = (p) => colorDist(p, bgRef) < 40;
    // 1. Warna kulit acuan dari tengah wajah
    const facePx = [];
    for (let y = Math.round(y0 + fh * 0.38); y < Math.round(y1 - fh * 0.18); y++) {
      for (let x = Math.round(x0 + fw * 0.30); x < Math.round(x1 - fw * 0.30); x++) {
        if (x >= 0 && x < gw && y >= 0 && y < gh) facePx.push(px(x, y));
      }
    }
    let cand = facePx.filter((p) => isSkinYC(p[0], p[1], p[2]));
    if (cand.length < facePx.length * 0.08) cand = facePx.filter((p) => isWarm(p[0], p[1], p[2]));
    const skinRef = cand.length >= Math.max(3, facePx.length * 0.06) ? [0, 1, 2].map((k) => medianOf(cand.map((p) => p[k]))) : null;
    // 2. Warna rambut acuan dari area mahkota (di atas dahi)
    const crown = [];
    for (let y = Math.round(y0 - fh * 0.42); y < Math.round(y0 - fh * 0.10); y++) {
      for (let x = Math.round(x0 + fw * 0.22); x < Math.round(x1 - fw * 0.22); x++) {
        if (x >= 0 && x < gw && y >= 0 && y < gh) crown.push([x, y, ...px(x, y)]);
      }
    }
    const faceTone = (p) => (skinRef ? colorDist(p, skinRef) < 58 : isSkinYC(p[0], p[1], p[2]));
    let crownHair = crown.filter((c) => !faceTone([c[2], c[3], c[4]]) && !nearBgAt(c[0], c[1], [c[2], c[3], c[4]]) && hairToneLike(c[2], c[3], c[4]));
    if (crownHair.length < 4) crownHair = crown.filter((c) => !faceTone([c[2], c[3], c[4]]) && !nearBgAt(c[0], c[1], [c[2], c[3], c[4]]));
    const hairColor = crownHair.length >= 4 ? [0, 1, 2].map((k) => medianOf(crownHair.map((c) => c[2 + k]))) : null;
    // 1b. Warna kulit leher (sering lebih gelap/bayangan dari wajah) agar flood fill tidak bocor ke baju
    const neckPx = [];
    for (let y = Math.round(y1 + fh * 0.04); y < Math.min(gh, Math.round(y1 + fh * 0.30)); y++) {
      for (let x = Math.round(cx - fw * 0.24); x < Math.round(cx + fw * 0.24); x++) {
        if (x < 0 || x >= gw) continue;
        const p = px(x, y);
        if (!isSkinYC(p[0], p[1], p[2])) continue;
        // jangan sampai ujung rambut berwarna cokelat yang kebetulan lolos isSkinYC ikut jadi acuan "kulit leher"
        if (hairColor && colorDist(p, hairColor) < 120) continue;
        if (skinRef && colorDist(p, skinRef) > 150) continue;
        neckPx.push(p);
      }
    }
    const neckRef = neckPx.length >= 6 ? [0, 1, 2].map((k) => medianOf(neckPx.map((p) => p[k]))) : null;
    const isSkin = (p) => {
      if (skinRef && colorDist(p, skinRef) < 72) return true;
      if (neckRef && colorDist(p, neckRef) < 64) return true;
      if (!skinRef && !neckRef) return isSkinYC(p[0], p[1], p[2]);
      return false;
    };
    const raw = new Uint8Array(gw * gh);
    const base = { raw: raw, mask: new Float32Array(gw * gh), hairColor: hairColor, skinRef: skinRef, neckRef: neckRef, bgRef: bgRef, bg: bg, x0: x0, x1: x1, y0: y0, y1: y1, fw: fw, fh: fh, cx: cx, gw: gw, gh: gh };
    if (!hairColor) return base;
    const THR = 140;
    const ext = LEN_EXTENT[lenKey] !== undefined ? LEN_EXTENT[lenKey] : 1.2;
    // Batas lebar: rambut pendek sempit, rambut sedang/panjang boleh melebar (gelombang/ponytail)
    const spanX = (lenKey === 'short' ? 1.16 : 1.32) * fw;
    const xMin = Math.max(0, Math.floor(cx - spanX)), xMax = Math.min(gw - 1, Math.ceil(cx + spanX));
    const yMaxB = Math.min(gh - 1, Math.floor(y1 + ext * fh));
    const yMin = Math.max(0, Math.floor(y0 - 0.95 * fh));
    const widthLimit = (lenKey === 'user' ? 1.16 : 1.1) * fw;
    // amplop kepala bagian atas: mencegah ban/gumpalan gelap di latar (mis. vignette) ikut terambil
    const crownCy = y0 + 0.42 * fh, crownRx = 0.92 * fw, crownRy = 1.28 * fh;
    const geomOk = (x, y) => {
      if (x < xMin || x > xMax || y < yMin || y > yMaxB) return false;
      if (y < y0) {
        const ex = (x + 0.5 - cx) / crownRx, ey = (y + 0.5 - crownCy) / crownRy;
        if (ex * ex + ey * ey > 1) return false;
      }
      if (y > y1 && Math.abs(x + 0.5 - cx) > widthLimit) return false; // batasi rambut jatuh agar tidak menempel ke baju
      if (oval(x + 0.5, y + 0.5) <= 1.0) return false;
      return true;
    };
    const okHair = (x, y) => {
      if (!geomOk(x, y)) return false;
      const p = px(x, y);
      if (isSkin(p) || nearBgAt(x, y, p)) return false;
      // dekat warna rambut acuan ATAU berona rambut (menangkap highlight terang / bayangan gelap)
      return colorDist(p, hairColor) < THR || hairToneLike(p[0], p[1], p[2]);
    };
    // 3. Flood fill dari benih di mahkota
    const stack = [];
    for (let y = Math.max(yMin, Math.round(y0 - fh * 0.5)); y < Math.min(yMaxB + 1, Math.round(y0 - fh * 0.04)); y++) {
      for (let x = Math.max(xMin, Math.round(x0 + fw * 0.16)); x < Math.min(xMax + 1, Math.round(x1 - fw * 0.16)); x++) {
        if (okHair(x, y) && !raw[y * gw + x]) { raw[y * gw + x] = 1; stack.push(x, y); }
      }
    }
    if (!stack.length) {
      for (let y = Math.max(yMin, Math.round(y0 - fh * 0.75)); y < Math.round(y0); y++) {
        for (let x = xMin; x <= xMax; x++) { if (okHair(x, y) && !raw[y * gw + x]) { raw[y * gw + x] = 1; stack.push(x, y); } }
      }
    }
    while (stack.length) {
      const y = stack.pop(), x = stack.pop();
      const nb = [[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]];
      for (let k = 0; k < 4; k++) {
        const nx = nb[k][0], ny = nb[k][1];
        if (nx < 0 || ny < 0 || nx >= gw || ny >= gh) continue;
        const idx = ny * gw + nx;
        if (raw[idx]) continue;
        if (okHair(nx, ny)) { raw[idx] = 1; stack.push(nx, ny); }
      }
    }
    // 4. Isi lubang highlight kecil yang dikelilingi rambut
    for (let pass = 0; pass < 2; pass++) {
      const add = [];
      for (let y = yMin; y <= yMaxB; y++) {
        for (let x = xMin; x <= xMax; x++) {
          const idx = y * gw + x;
          if (raw[idx]) continue;
          if (!geomOk(x, y)) continue;
          const p = px(x, y);
          if (isSkin(p) || nearBgAt(x, y, p)) continue;
          if (colorDist(p, hairColor) >= THR * 1.7 && !hairToneLike(p[0], p[1], p[2])) continue;
          let cnt = 0;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy;
            if (xx >= 0 && yy >= 0 && xx < gw && yy < gh && raw[yy * gw + xx]) cnt++;
          }
          if (cnt >= 5) add.push(idx);
        }
      }
      for (let k = 0; k < add.length; k++) raw[add[k]] = 1;
    }
    // 5. Haluskan tepi masker (blur 3x3 dua kali) untuk batas rambut yang lembut
    let a = new Float32Array(gw * gh), b = new Float32Array(gw * gh);
    for (let i = 0; i < raw.length; i++) a[i] = raw[i];
    for (let pass = 0; pass < 2; pass++) {
      for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
          let s = 0, wsum = 0;
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx, yy = y + dy;
            if (xx < 0 || yy < 0 || xx >= gw || yy >= gh) continue;
            const wt = (dx === 0 && dy === 0) ? 4 : ((dx === 0 || dy === 0) ? 2 : 1);
            s += a[yy * gw + xx] * wt; wsum += wt;
          }
          b[y * gw + x] = s / wsum;
        }
      }
      const t = a; a = b; b = t;
    }
    base.mask = a;
    return base;
  }

  function sampleMask(mask, gw, gh, nx, ny) {
    const gx = nx * gw - 0.5, gy = ny * gh - 0.5;
    if (gx < -1 || gy < -1 || gx > gw || gy > gh) return 0;
    const ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
    const xa = Math.max(0, Math.min(gw - 1, ix)), xb = Math.max(0, Math.min(gw - 1, ix + 1));
    const ya = Math.max(0, Math.min(gh - 1, iy)), yb = Math.max(0, Math.min(gh - 1, iy + 1));
    const top = mask[ya * gw + xa] * (1 - fx) + mask[ya * gw + xb] * fx;
    const bot = mask[yb * gw + xa] * (1 - fx) + mask[yb * gw + xb] * fx;
    return top * (1 - fy) + bot * fy;
  }

  /* Pratinjau lokal tanpa API key. opts: { imageDataUrl, referenceUrl, face, targetHairLength } */
  async function localPreview(opts) {
    opts = opts || {};
    const now = () => (global.performance && global.performance.now ? global.performance.now() : Date.now());
    const t0 = now();
    if (!opts.imageDataUrl) return { ok: false, reason: 'no-photo', message: 'Belum ada foto. Unggah foto terlebih dahulu.' };
    if (!opts.referenceUrl) return { ok: false, reason: 'no-ref', message: 'Foto referensi gaya tidak ditemukan.' };
    if (typeof document === 'undefined') return { ok: false, reason: 'no-dom', message: 'Browser tidak mendukung kanvas.' };
    let userImg, refImg;
    try { userImg = await loadImg(opts.imageDataUrl); } catch (e) { return { ok: false, reason: 'no-photo', message: 'Foto tidak dapat dimuat untuk try-on.' }; }
    try { refImg = await loadImg(opts.referenceUrl); } catch (e) { return { ok: false, reason: 'no-ref', message: 'Foto referensi gaya tidak dapat dimuat.' }; }
    const uNatW = userImg.naturalWidth || userImg.width || 1, uNatH = userImg.naturalHeight || userImg.height || 1;
    const rNatW = refImg.naturalWidth || refImg.width || 1, rNatH = refImg.naturalHeight || refImg.height || 1;
    const MAX = 768;
    const us = Math.min(1, MAX / Math.max(uNatW, uNatH));
    const w = Math.max(8, Math.round(uNatW * us)), h = Math.max(8, Math.round(uNatH * us));
    const userCv = document.createElement('canvas'); userCv.width = w; userCv.height = h;
    const uctx = userCv.getContext('2d'); uctx.fillStyle = '#ffffff'; uctx.fillRect(0, 0, w, h); uctx.drawImage(userImg, 0, 0, w, h);
    const rs = Math.min(1, 512 / Math.max(rNatW, rNatH));
    const rw = Math.max(8, Math.round(rNatW * rs)), rh = Math.max(8, Math.round(rNatH * rs));
    const refCv = document.createElement('canvas'); refCv.width = rw; refCv.height = rh;
    const rctx = refCv.getContext('2d'); rctx.fillStyle = '#ffffff'; rctx.fillRect(0, 0, rw, rh); rctx.drawImage(refImg, 0, 0, rw, rh);

    // Wajah: pakai hasil deteksi yang tersimpan (foto pengguna) atau deteksi ulang via BlazeFace
    const det = async (cv) => {
      if (!(global.AI && global.AI.detectFaces)) return null;
      try { return await global.AI.detectFaces(cv); } catch (e) { return null; }
    };
    let faceU = (opts.face && opts.face.faceBox) ? { faceBox: opts.face.faceBox, landmarks: opts.face.landmarks || null } : null;
    if (!faceU) faceU = await det(userCv);
    if (!faceU || !faceU.faceBox) return { ok: false, reason: 'no-face-user', message: 'Wajah tidak terdeteksi pada foto Anda, sehingga pratinjau lokal tidak dapat disusun. Gunakan foto wajah yang lebih jelas, atau tambahkan API key untuk hasil AI generatif.' };
    let faceR = await det(refCv);
    if (!faceR || !faceR.faceBox) return { ok: false, reason: 'no-face-ref', message: 'Wajah pada foto referensi gaya tidak terdeteksi. Coba gaya lain atau tambahkan API key.' };
    // Bila arah hadap pengguna & foto referensi berlawanan (mis. pengguna menghadap kiri, referensi
    // menghadap kanan), cerminkan foto referensi agar rambut menghadap arah yang sama dengan wajah.
    const yawOf = (f) => {
      if (!f || !f.landmarks || f.landmarks.length < 3) return 0;
      const l = f.landmarks;
      return l[2].x - (l[0].x + l[1].x) / 2;
    };
    const yawU = yawOf(faceU), yawR = yawOf(faceR);
    if (Math.abs(yawU) > 0.012 && Math.abs(yawR) > 0.012 && yawU * yawR < 0) {
      const flipCv = document.createElement('canvas'); flipCv.width = rw; flipCv.height = rh;
      const fctx = flipCv.getContext('2d'); fctx.translate(rw, 0); fctx.scale(-1, 1); fctx.drawImage(refCv, 0, 0);
      const fr2 = await det(flipCv);
      if (fr2 && fr2.faceBox) {
        rctx.clearRect(0, 0, rw, rh); rctx.drawImage(flipCv, 0, 0);
        faceR = fr2;
      }
    }

    const rdata = rctx.getImageData(0, 0, rw, rh).data;
    const udata = uctx.getImageData(0, 0, w, h).data;
    // Grid 260 px: cukup halus untuk tepi rambut yang presisi, tetap cepat (< 1 dtk)
    const rK = Math.min(1, 260 / Math.max(rw, rh)), rGW = Math.max(8, Math.round(rw * rK)), rGH = Math.max(8, Math.round(rh * rK));
    const uK = Math.min(1, 260 / Math.max(w, h)), uGW = Math.max(8, Math.round(w * uK)), uGH = Math.max(8, Math.round(h * uK));
    const rGrid = gridFrom(refCv, rGW, rGH), uGrid = gridFrom(userCv, uGW, uGH);
    const targetLen = (opts.targetHairLength === 'long' || opts.targetHairLength === 'medium') ? opts.targetHairLength : 'short';
    const rA = analyzeHair(rGrid.data, rGW, rGH, faceR.faceBox, targetLen);
    const uA = analyzeHair(uGrid.data, uGW, uGH, faceU.faceBox, 'user');
    let rArea = 0; for (let i = 0; i < rA.raw.length; i++) rArea += rA.raw[i];
    if (!rA.hairColor || rArea < rGW * rGH * 0.004) {
      return { ok: false, reason: 'hair-not-detected', message: 'Rambut pada foto referensi gaya tidak dapat dipisahkan dari latar. Coba gaya lain atau tambahkan API key.' };
    }

    /* Penyelarasan presisi: titik jangkar = pusat oval wajah (bukan titik mata) agar garis
       rambut/dahi referensi jatuh tepat di oval wajah pengguna. Skala gabungan tinggi kotak
       wajah + jarak mata; rotasi dari garis mata. */
    const eyeOf = (f, iw, ih) => {
      const l = (f.landmarks && f.landmarks.length >= 2) ? f.landmarks : null;
      if (l) return { x: ((l[0].x + l[1].x) / 2) * iw, y: ((l[0].y + l[1].y) / 2) * ih, dx: (l[1].x - l[0].x) * iw, dy: (l[1].y - l[0].y) * ih };
      const b = f.faceBox;
      return { x: ((b.x0 + b.x1) / 2) * iw, y: (b.y0 + 0.40 * (b.y1 - b.y0)) * ih, dx: (b.x1 - b.x0) * iw * 0.45, dy: 0 };
    };
    const anchorOf = (b, iw, ih) => ({ x: ((b.x0 + b.x1) / 2) * iw, y: (b.y0 + 0.60 * (b.y1 - b.y0)) * ih });
    const eU = eyeOf(faceU, w, h), eR = eyeOf(faceR, rw, rh);
    const aU = anchorOf(faceU.faceBox, w, h), aR = anchorOf(faceR.faceBox, rw, rh);
    const lenU = Math.hypot(eU.dx, eU.dy), lenR = Math.hypot(eR.dx, eR.dy);
    if (lenU < 2 || lenR < 2) return { ok: false, reason: 'face-too-small', message: 'Wajah terlalu kecil untuk menyusun pratinjau lokal. Gunakan foto wajah yang lebih dekat.' };
    const fhUpx = (faceU.faceBox.y1 - faceU.faceBox.y0) * h, fhRpx = (faceR.faceBox.y1 - faceR.faceBox.y0) * rh;
    const sFh = (fhUpx > 4 && fhRpx > 4) ? (fhUpx / fhRpx) : (lenU / lenR);
    const sEye = lenU / lenR;
    const scale = Math.max(0.12, Math.min(8, (sEye / sFh > 0.72 && sEye / sFh < 1.38) ? Math.sqrt(sFh * sEye) : sFh));
    const rot = Math.atan2(eU.dy, eU.dx) - Math.atan2(eR.dy, eR.dx);
    const cs = Math.cos(rot), sn = Math.sin(rot);
    const inv = (ux, uy) => { const dx = ux - aU.x, dy = uy - aU.y; return { x: aR.x + (cs * dx + sn * dy) / scale, y: aR.y + (-sn * dx + cs * dy) / scale }; };

    // Warna rambut pengguna (pencocokan warna: campuran gain multiplikatif & shift aditif)
    const uCol = uA.hairColor, rCol = rA.hairColor;
    const tintShift = [0, 0, 0], tintGain = [1, 1, 1];
    if (uCol && rCol) {
      for (let k = 0; k < 3; k++) {
        tintShift[k] = uCol[k] - rCol[k];
        tintGain[k] = Math.max(0.55, Math.min(1.8, (uCol[k] + 20) / (rCol[k] + 20)));
      }
    }
    // Pencocokan warna: rerata gain (menjaga highlight) + shift (menjaga bayangan)
    const recolor = (v, k) => {
      const m = v * tintGain[k], a = v + tintShift[k];
      return Math.max(0, Math.min(255, 0.55 * m + 0.45 * a));
    };

    // Oval wajah pengguna + perlindungan berlapis: inti wajah & kulit wajah 100% tidak diubah
    const fwU = uA.fw, fhU = uA.fh, cxU = uA.cx, cyU = uA.y0 + 0.60 * fhU, rxU = 0.47 * fwU, ryU = 0.51 * fhU;
    const uSkin = uA.skinRef;
    const smooth = (t) => { t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); };
    const isUserSkin = (r, g, b) => {
      if (uSkin && colorDist([r, g, b], uSkin) < 62) return true;
      const dh = uCol ? colorDist([r, g, b], uCol) : 999;
      return isSkinYC(r, g, b) && dh > 96;
    };
    // faktor 0..1: 0 = dilindungi total (tidak diubah sama sekali), 1 = boleh ditimpa rambut
    const protectAt = (x, y, r, g, b, pd) => {
      if (isUserSkin(r, g, b)) return pd <= 1.0 ? 0 : smooth((pd - 1.0) / 0.14); // kulit wajah utuh
      if (pd <= 0.86) return 0; // inti wajah (mata, alis, hidung, mulut, dagu) utuh
      return smooth((pd - 0.86) / 0.20); // rambut lama di tepi wajah boleh diganti (feather)
    };

    const n = uGW * uGH;
    const cover = new Float32Array(n);
    for (let gy = 0; gy < uGH; gy++) {
      for (let gx = 0; gx < uGW; gx++) {
        const q = inv((gx + 0.5) / uGW * w, (gy + 0.5) / uGH * h);
        cover[gy * uGW + gx] = sampleMask(rA.mask, rGW, rGH, q.x / rw, q.y / rh);
      }
    }
    const brk = new Uint8Array(n), remW = new Float32Array(n);
    let brkCount = 0;
    if (uCol) {
      const oxr = rxU * 0.93, oyr = ryU * 0.93; // sejajar oval wajah analyzeHair (zona inti wajah)
      for (let gy = 0; gy < uGH; gy++) {
        for (let gx = 0; gx < uGW; gx++) {
          const i = gy * uGW + gx, oldM = uA.mask[i];
          if (oldM < 0.30) continue;
          const dxo = (gx + 0.5 - cxU) / oxr, dyo = (gy + 0.5 - cyU) / oyr;
          if (dxo * dxo + dyo * dyo <= 1) continue;
          if (cover[i] < 0.8) { brk[i] = 1; brkCount++; }
          remW[i] = oldM * Math.max(0, Math.min(1, (0.85 - cover[i]) / 0.55));
        }
      }
    }
    // Isi area rambut lama yang dihapus: penyebaran BFS dari piksel latar terdekat di tepi area
    // hapus (kulit bukan sumber), lalu dilunakkan dengan difusi 26 pass agar gradasinya mulus.
    let fill = null;
    if (brkCount) {
      const nG = uGW * uGH;
      fill = new Float32Array(nG * 3);
      for (let i = 0; i < nG; i++) { fill[i * 3] = uGrid.data[i * 4]; fill[i * 3 + 1] = uGrid.data[i * 4 + 1]; fill[i * 3 + 2] = uGrid.data[i * 4 + 2]; }
      const srcOk = (i) => {
        if (brk[i] || uA.raw[i]) return false;
        const r = uGrid.data[i * 4], g = uGrid.data[i * 4 + 1], b = uGrid.data[i * 4 + 2];
        if (isSkinYC(r, g, b)) return false; // kulit di tepi wajah bukan sumber warna latar
        if (uA.skinRef && colorDist([r, g, b], uA.skinRef) < 70) return false;
        return true;
      };
      const got = new Uint8Array(nG), queue = [];
      for (let gy = 0; gy < uGH; gy++) {
        for (let gx = 0; gx < uGW; gx++) {
          const i = gy * uGW + gx;
          if (!brk[i]) continue;
          const nb = [[gx - 1, gy], [gx + 1, gy], [gx, gy - 1], [gx, gy + 1]];
          let r = 0, g = 0, b = 0, c = 0;
          for (let k = 0; k < 4; k++) {
            const nx = nb[k][0], ny = nb[k][1];
            if (nx < 0 || ny < 0 || nx >= uGW || ny >= uGH) continue;
            const j = ny * uGW + nx;
            if (srcOk(j)) { r += uGrid.data[j * 4]; g += uGrid.data[j * 4 + 1]; b += uGrid.data[j * 4 + 2]; c++; }
          }
          if (c) { fill[i * 3] = r / c; fill[i * 3 + 1] = g / c; fill[i * 3 + 2] = b / c; got[i] = 1; queue.push(i); }
        }
      }
      for (let qi = 0; qi < queue.length; qi++) {
        const i = queue[qi], gx = i % uGW, gy = (i - gx) / uGW;
        const nb = [[gx - 1, gy], [gx + 1, gy], [gx, gy - 1], [gx, gy + 1]];
        for (let k = 0; k < 4; k++) {
          const nx = nb[k][0], ny = nb[k][1];
          if (nx < 0 || ny < 0 || nx >= uGW || ny >= uGH) continue;
          const j = ny * uGW + nx;
          if (!brk[j] || got[j]) continue;
          got[j] = 1; fill[j * 3] = fill[i * 3]; fill[j * 3 + 1] = fill[i * 3 + 1]; fill[j * 3 + 2] = fill[i * 3 + 2];
          queue.push(j);
        }
      }
      // sisa yang tidak terjangkau: pakai rata-rata latar
      let ar = 0, ag = 0, ab = 0, ac = 0;
      for (let i = 0; i < nG; i++) if (srcOk(i)) { ar += uGrid.data[i * 4]; ag += uGrid.data[i * 4 + 1]; ab += uGrid.data[i * 4 + 2]; ac++; }
      if (ac) { ar /= ac; ag /= ac; ab /= ac; }
      for (let i = 0; i < nG; i++) if (brk[i] && !got[i]) { fill[i * 3] = ar; fill[i * 3 + 1] = ag; fill[i * 3 + 2] = ab; }
      for (let pass = 0; pass < 48; pass++) {
        for (let gy = 1; gy < uGH - 1; gy++) {
          for (let gx = 1; gx < uGW - 1; gx++) {
            const i = gy * uGW + gx;
            if (!brk[i]) continue;
            let r = fill[i * 3] * 2, g = fill[i * 3 + 1] * 2, b = fill[i * 3 + 2] * 2, c = 2;
            const nb = [i - 1, i + 1, i - uGW, i + uGW];
            for (let k = 0; k < 4; k++) { const j = nb[k]; if (brk[j]) { r += fill[j * 3]; g += fill[j * 3 + 1]; b += fill[j * 3 + 2]; c++; } }
            fill[i * 3] = r / c; fill[i * 3 + 1] = g / c; fill[i * 3 + 2] = b / c;
          }
        }
      }
    }

    /* Warna rambut referensi yang diperluas ke luar masker (nearest hair color via BFS):
       saat sampling bilinear di tepi masker tidak ada lagi warna latar putih/abu yang terbawa
       sehingga tidak muncul halo di sekeliling rambut. */
    const refExt = new Float32Array(rw * rh * 3), refGot = new Uint8Array(rw * rh);
    const rQ = [];
    for (let y = 0; y < rh; y++) {
      for (let x = 0; x < rw; x++) {
        const idx = y * rw + x;
        const mm = sampleMask(rA.mask, rGW, rGH, (x + 0.5) / rw, (y + 0.5) / rh);
        if (mm >= 0.42) {
          refExt[idx * 3] = rdata[idx * 4]; refExt[idx * 3 + 1] = rdata[idx * 4 + 1]; refExt[idx * 3 + 2] = rdata[idx * 4 + 2];
          refGot[idx] = 1; rQ.push(idx);
        }
      }
    }
    if (!rQ.length) {
      for (let i = 0; i < rw * rh; i++) { refExt[i * 3] = rCol[0]; refExt[i * 3 + 1] = rCol[1]; refExt[i * 3 + 2] = rCol[2]; refGot[i] = 1; }
    } else {
      for (let qi = 0; qi < rQ.length; qi++) {
        const i = rQ[qi], gx = i % rw, gy = (i - gx) / rw;
        const nb = [[gx - 1, gy], [gx + 1, gy], [gx, gy - 1], [gx, gy + 1]];
        for (let k = 0; k < 4; k++) {
          const nx = nb[k][0], ny = nb[k][1];
          if (nx < 0 || ny < 0 || nx >= rw || ny >= rh) continue;
          const j = ny * rw + nx;
          if (refGot[j]) continue;
          refGot[j] = 1; refExt[j * 3] = refExt[i * 3]; refExt[j * 3 + 1] = refExt[i * 3 + 1]; refExt[j * 3 + 2] = refExt[i * 3 + 2];
          rQ.push(j);
        }
      }
    }
    const sampleRefExt = (rx, ry, out) => {
      const gx = rx - 0.5, gy = ry - 0.5;
      const ix = Math.floor(gx), iy = Math.floor(gy), fx = gx - ix, fy = gy - iy;
      const ax = Math.max(0, Math.min(rw - 1, ix)), bx = Math.max(0, Math.min(rw - 1, ix + 1));
      const ay = Math.max(0, Math.min(rh - 1, iy)), by = Math.max(0, Math.min(rh - 1, iy + 1));
      const i00 = (ay * rw + ax) * 3, i10 = (ay * rw + bx) * 3, i01 = (by * rw + ax) * 3, i11 = (by * rw + bx) * 3;
      const w00 = (1 - fx) * (1 - fy), w10 = fx * (1 - fy), w01 = (1 - fx) * fy, w11 = fx * fy;
      out[0] = refExt[i00] * w00 + refExt[i10] * w10 + refExt[i01] * w01 + refExt[i11] * w11;
      out[1] = refExt[i00 + 1] * w00 + refExt[i10 + 1] * w10 + refExt[i01 + 1] * w01 + refExt[i11 + 1] * w11;
      out[2] = refExt[i00 + 2] * w00 + refExt[i10 + 2] * w10 + refExt[i01 + 2] * w01 + refExt[i11 + 2] * w11;
    };

    // Komposisi akhir pada resolusi foto (maks. 768 px)
    const outCv = document.createElement('canvas'); outCv.width = w; outCv.height = h;
    const octx = outCv.getContext('2d');
    const outImg = octx.createImageData(w, h);
    outImg.data.set(udata);
    const od = outImg.data;
    const sclX = w / uGW, sclY = h / uGH;
    const tmpC = [0, 0, 0];
    let touched = 0;
    for (let y = 0; y < h; y++) {
      const uy = y + 0.5;
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const dxo = ((x + 0.5) - cxU) / rxU, dyo = (uy - cyU) / ryU, pd = dxo * dxo + dyo * dyo;
        // 0. Piksel yang dilindungi (wajah/kulit, pd kecil) dibiarkan persis seperti foto asli
        const prot = protectAt(x, y, udata[i], udata[i + 1], udata[i + 2], pd);
        if (prot <= 0) continue;
        // 1. Hapus rambut lama yang tidak tertutup gaya baru (inpainting latar lembut)
        if (fill) {
          const gxu = (x + 0.5) / sclX - 0.5, gyu = uy / sclY - 0.5;
          const ix = Math.floor(gxu), iy = Math.floor(gyu), fx = gxu - ix, fy = gyu - iy;
          const ax = Math.max(0, Math.min(uGW - 1, ix)), bx = Math.max(0, Math.min(uGW - 1, ix + 1));
          const ay = Math.max(0, Math.min(uGH - 1, iy)), by = Math.max(0, Math.min(uGH - 1, iy + 1));
          const i00 = ay * uGW + ax, i10 = ay * uGW + bx, i01 = by * uGW + ax, i11 = by * uGW + bx;
          const w00 = remW[i00] * (1 - fx) * (1 - fy), w10 = remW[i10] * fx * (1 - fy), w01 = remW[i01] * (1 - fx) * fy, w11 = remW[i11] * fx * fy;
          const wsum = w00 + w10 + w01 + w11;
          if (wsum > 0.02) {
            const a = Math.min(0.95, wsum * 0.95 * prot);
            if (a > 0.01) {
              const fr = (fill[i00 * 3] * w00 + fill[i10 * 3] * w10 + fill[i01 * 3] * w01 + fill[i11 * 3] * w11) / wsum;
              const fg = (fill[i00 * 3 + 1] * w00 + fill[i10 * 3 + 1] * w10 + fill[i01 * 3 + 1] * w01 + fill[i11 * 3 + 1] * w11) / wsum;
              const fb = (fill[i00 * 3 + 2] * w00 + fill[i10 * 3 + 2] * w10 + fill[i01 * 3 + 2] * w01 + fill[i11 * 3 + 2] * w11) / wsum;
              od[i] = udata[i] * (1 - a) + fr * a;
              od[i + 1] = udata[i + 1] * (1 - a) + fg * a;
              od[i + 2] = udata[i + 2] * (1 - a) + fb * a;
              touched++;
            }
          }
        }
        // 2. Pindahkan rambut referensi yang sudah diselaraskan & diwarnai (tepi lembut, tanpa halo)
        const q = inv(x + 0.5, uy);
        const rxp = q.x, ryp = q.y;
        if (rxp >= -1 && ryp >= -1 && rxp <= rw && ryp <= rh) {
          const m = sampleMask(rA.mask, rGW, rGH, rxp / rw, ryp / rh);
          if (m > 0.02) {
            sampleRefExt(rxp, ryp, tmpC);
            const rr = recolor(tmpC[0], 0), rg = recolor(tmpC[1], 1), rb = recolor(tmpC[2], 2);
            let mE = m >= 1 ? 1 : m * m * (3 - 2 * m);
            // Gaya pendek: jangan menempelkan rambut referensi ke area latar/tengkuk pengguna yang
            // memang tidak berambut (mis. poni belakang kepala referensi) — cukup di area yang
            // berambut atau di atas dahi.
            if (targetLen === 'short' && uCol && uy > uA.y0 + 0.06 * fhU && pd > 1.05) {
              const ux = Math.max(0, Math.min(uGW - 1, Math.floor((x + 0.5) / sclX)));
              const uyG = Math.max(0, Math.min(uGH - 1, Math.floor(uy / sclY)));
              const um = uA.mask[uyG * uGW + ux];
              if (um < 0.30) mE *= Math.max(0, um / 0.30);
            }
            const a = Math.min(0.97, mE * prot * 0.97);
            if (a > 0.01) {
              od[i] = od[i] * (1 - a) + rr * a;
              od[i + 1] = od[i + 1] * (1 - a) + rg * a;
              od[i + 2] = od[i + 2] * (1 - a) + rb * a;
              touched++;
            }
          }
        }
      }
    }
    octx.putImageData(outImg, 0, 0);
    // PNG lossless: piksel wajah yang dilindungi tetap identik dengan foto asli (tanpa artefak JPEG)
    let imageDataUrl;
    try { imageDataUrl = outCv.toDataURL('image/png'); } catch (e) { return { ok: false, reason: 'canvas-blocked', message: 'Browser memblokir pembacaan kanvas untuk pratinjau lokal.' }; }
    return {
      ok: true, imageDataUrl: imageDataUrl, ms: Math.round(now() - t0), method: 'local', format: 'png',
      size: { width: w, height: h }, targetHairLength: targetLen, tinted: !!uCol, removed: brkCount > 0,
      facePreserved: true, modified: touched > 0
    };
  }

  const api = {
    STORAGE_KEY: STORAGE_KEY,
    PROVIDERS: PROVIDERS,
    PROVIDER_ORDER: PROVIDER_ORDER,
    HAIR_EN: HAIR_EN,
    PROMPT_HEAD: PROMPT_HEAD,
    PROMPT_KEEP: PROMPT_KEEP,
    PROMPT_QUALITY: PROMPT_QUALITY,
    GENDER_CLAUSE: GENDER_CLAUSE,
    LENGTH_CLAUSE: LENGTH_CLAUSE,
    REFERENCE_CLAUSE: REFERENCE_CLAUSE,
    genderClause: genderClause,
    lengthClause: lengthClause,
    buildPrompt: buildPrompt,
    getSettings: getSettings,
    saveSettings: saveSettings,
    generate: generate,
    probeServer: probeServer,
    generateProxy: generateProxy,
    localPreview: localPreview,
    extractGeminiImage: extractGeminiImage,
    dataUrlParts: dataUrlParts,
    _fetch: null // dapat diganti untuk pengujian (mis. window.TryOn._fetch = stub)
  };
  global.TryOn = api;
})(window);
