/* =========================================================
   Dyson AI StyleMatch — Virtual Try-On (Edit Hairstyle dengan AI generatif)

   Modul ini:
   1. Menyusun prompt edit rambut berbahasa Inggris untuk tiap hairstyle di katalog:
      hanya rambut yang diubah; wajah, struktur wajah, tekstur kulit, ekspresi,
      makeup, kacamata/aksesori, pakaian, pose, pencahayaan, dan latar tetap.
   2. Memanggil penyedia AI editor gambar pilihan pengguna (Google Gemini /
      OpenAI / OpenRouter) memakai API key milik pengguna yang disimpan lokal
      di browser (localStorage). Tidak ada server perantara Dyson AI StyleMatch.
   3. Menyediakan mode manual: prompt disalin lalu ditempel sendiri oleh
      pengguna di Gemini/ChatGPT bersama fotonya (tanpa API key).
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
  function genderClause(gender) { return GENDER_CLAUSE[gender === 'male' ? 'male' : 'female']; }
  function lengthClause(hairLength) { return LENGTH_CLAUSE[hairLength === 'long' || hairLength === 'short' || hairLength === 'medium' ? hairLength : 'unknown']; }
  function buildPrompt(h, opts) {
    if (!h) throw new Error('Hairstyle tidak ditemukan.');
    opts = opts || {};
    const visual = HAIR_EN[h.id] || h.tagline || h.name;
    const gender = opts.gender === 'male' || opts.gender === 'female' ? opts.gender : (h.gender || 'female');
    const base = PROMPT_HEAD + h.name + ' — ' + visual + '. ' + PROMPT_KEEP + ' ' + PROMPT_QUALITY;
    return base + ' ' + genderClause(gender) + ' ' + lengthClause(opts.hairLength);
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
  async function callGemini(apiKey, dataUrl, prompt, fetchImpl, modelOverride) {
    const parts = dataUrlParts(dataUrl);
    const models = modelOverride ? [modelOverride] : PROVIDERS.gemini.models;
    let lastErr = null;
    for (let i = 0; i < models.length; i++) {
      const m = models[i];
      const res = await fetchImpl('https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(m) + ':generateContent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ role: 'user', parts: [{ text: prompt }, { inline_data: { mime_type: parts.mime, data: parts.b64 } }] }]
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
  async function callOpenAI(apiKey, dataUrl, prompt, fetchImpl, modelOverride) {
    const parts = dataUrlParts(dataUrl);
    const model = modelOverride || PROVIDERS.openai.model;
    const ext = (parts.mime.split('/')[1] || 'jpg').replace('jpeg', 'jpg');
    const fd = new global.FormData();
    fd.append('model', model);
    fd.append('image', base64ToBlob(parts.b64, parts.mime), 'photo.' + ext);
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
  async function callOpenRouter(apiKey, dataUrl, prompt, fetchImpl, modelOverride) {
    const model = modelOverride || PROVIDERS.openrouter.model;
    const res = await fetchImpl('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + apiKey },
      body: JSON.stringify({
        model: model,
        modalities: ['image', 'text'],
        messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: dataUrl } }] }]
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
    let out;
    if (provider === 'gemini') out = await callGemini(apiKey, dataUrl, opts.prompt, fetchImpl, opts.model);
    else if (provider === 'openai') out = await callOpenAI(apiKey, dataUrl, opts.prompt, fetchImpl, opts.model);
    else out = await callOpenRouter(apiKey, dataUrl, opts.prompt, fetchImpl, opts.model);
    return { imageDataUrl: out.imageDataUrl, provider: provider, model: out.model, ms: Math.round(now() - t0) };
  }
  generate._fetch = null; // dapat diganti untuk pengujian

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
    genderClause: genderClause,
    lengthClause: lengthClause,
    buildPrompt: buildPrompt,
    getSettings: getSettings,
    saveSettings: saveSettings,
    generate: generate,
    extractGeminiImage: extractGeminiImage,
    dataUrlParts: dataUrlParts,
    _fetch: null // dapat diganti untuk pengujian (mis. window.TryOn._fetch = stub)
  };
  global.TryOn = api;
})(window);
