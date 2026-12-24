/* =========================================================
   Dyson AI StyleMatch — Aplikasi (Router, State, Views)
   ========================================================= */
(function () {
  'use strict';

  const C = window.CATALOG, Art = window.Art, Engine = window.Engine, TryOn = window.TryOn;
  const HS = C.hairstyles, DEV = C.devices, ACC = C.accessories, L = C.labels, FL = C.factorLabels;
  const hsById = Object.fromEntries(HS.map((h) => [h.id, h]));
  const devById = Object.fromEntries(DEV.map((d) => [d.id, d]));
  const accById = Object.fromEntries(ACC.map((a) => [a.id, a]));

  const KEYS = {
    fav: 'dyson_stylematch_favorites_v1',
    cfg: 'dyson_stylematch_config_v1',
    sess: 'dyson_stylematch_session_v1',
    events: 'dyson_stylematch_events_v1',
    admin: 'dyson_stylematch_admin_v1'
  };
  const ADMIN_PASSWORD = 'admin123';
  const FACTOR_KEYS = ['outfit', 'makeup', 'hairType', 'hairLength', 'occasion', 'stylePreference'];
  const MODES = ['outfit', 'makeup', 'complete'];
  const FLOW_STEPS = ['Choose Style', 'Upload Photo', 'Result'];

  /* ================= Ikon ================= */
  const svg = (inner, extra) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra || ''}>${inner}</svg>`;
  const I = {
    spark: svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>'),
    check: svg('<path d="M20 6L9 17l-5-5"/>'),
    arrowRight: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    arrowLeft: svg('<path d="M19 12H5M11 18l-6-6 6-6"/>'),
    chevronRight: svg('<path d="M9 6l6 6-6 6"/>'),
    heart: svg('<path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 00-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 000-7.8z"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    upload: svg('<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3"/>'),
    camera: svg('<path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 011 1v9a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/><circle cx="12" cy="13" r="3.5"/>'),
    shield: svg('<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>'),
    lock: svg('<rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 018 0v3"/>'),
    info: svg('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.5v.5"/>'),
    warn: svg('<path d="M12 3l9.5 17h-19L12 3z"/><path d="M12 9v5M12 17v.5"/>'),
    error: svg('<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>'),
    trash: svg('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),
    refresh: svg('<path d="M20 11a8 8 0 10-2.3 6.3"/><path d="M20 5v6h-6"/>'),
    wand: svg('<path d="M15 4l5 5L8 21H3v-5L15 4z"/><path d="M12 7l5 5"/>'),
    star: svg('<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8L3.5 9.7l5.9-.8L12 3.5z"/>'),
    palette: svg('<path d="M12 3a9 9 0 100 18c1.4 0 2-.9 2-1.8 0-1.5-1.2-1.9-1.2-3 0-1 .9-1.7 2.2-1.7H17a4 4 0 004-4C21 6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="8" r="1"/>'),
    layers: svg('<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    external: svg('<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1h5"/>'),
    chart: svg('<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>'),
    shieldSmall: svg('<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/>'),
    bookmark: svg('<path d="M6 4h12v17l-6-4-6 4V4z"/>'),
    thumbUp: svg('<path d="M7 11v9H4v-9h3zM7 11l4-7a2 2 0 012 2v3h5.2a2 2 0 012 2.4l-1.2 6a2 2 0 01-2 1.6H7"/>'),
    thumbDown: svg('<path d="M17 13V4h3v9h-3zM17 13l-4 7a2 2 0 01-2-2v-3H5.8a2 2 0 01-2-2.4l1.2-6A2 2 0 017 5h10"/>'),
    home: svg('<path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6h-6v6H5a1 1 0 01-1-1v-8z"/>'),
    happy: svg('<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 007 0M9 9.5v.5M15 9.5v.5"/>'),
    shirt: svg('<path d="M8 4l4 2 4-2 4 4-3 2v10H7V10L4 8l4-4z"/>'),
    brush: svg('<path d="M14 4l6 6-8.5 8.5a3 3 0 01-4.2 0l-1.8-1.8a3 3 0 010-4.2L14 4z"/><path d="M12 9l3 3"/>'),
    ring: svg('<circle cx="12" cy="14" r="6"/><path d="M9 5l3 3 3-3-3-2-3 2z"/>'),
    scissors: svg('<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 18M8 16.5L20 6"/>'),
    hair: svg('<path d="M5 20c0-9 2-15 7-15s7 6 7 15"/><path d="M9 20c0-6 1-10 3-10s3 4 3 10"/>'),
    play: svg('<path d="M8 5l11 7-11 7V5z"/>'),
    save: svg('<path d="M5 4h11l3 3v13H5V4z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>'),
    eye: svg('<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
    download: svg('<path d="M12 4v11M7 10l5 5 5-5"/><path d="M5 20h14"/>'),
    copy: svg('<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>')
  };

  /* ================= Util ================= */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; } };
  const clone = (o) => JSON.parse(JSON.stringify(o));

  function readJSON(key, fallback) {
    try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }
  function readSession(key, fallback) { try { const raw = sessionStorage.getItem(key); return raw ? JSON.parse(raw) : fallback; } catch (e) { return fallback; } }
  function writeSession(key, value) { try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ } }

  /* ================= Toast ================= */
  let toastTimer = null;
  function toast(msg, type) {
    const el = $('#toast');
    if (!el) return;
    const ico = type === 'warn' ? I.warn : type === 'error' ? I.error : I.check;
    el.className = 'toast' + (type ? ' ' + type : '');
    el.innerHTML = ico + '<span>' + esc(msg) + '</span>';
    requestAnimationFrame(() => el.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  /* ================= Analytics (demo) ================= */
  function track(name, props) {
    try {
      const ev = readJSON(KEYS.events, []);
      ev.push({ name, t: Date.now(), props: props || {} });
      if (ev.length > 500) ev.splice(0, ev.length - 500);
      writeJSON(KEYS.events, ev);
    } catch (e) { /* ignore */ }
  }

  /* ================= Konfigurasi ================= */
  let config = loadConfig();
  function defaultConfig() { return Engine.cloneConfig(C.defaultConfig); }
  function loadConfig() {
    const base = defaultConfig();
    const saved = readJSON(KEYS.cfg, null);
    if (!saved || typeof saved !== 'object') return base;
    if (typeof saved.threshold === 'number') base.threshold = saved.threshold;
    if (Array.isArray(saved.disabled)) base.disabled = saved.disabled.filter((id) => hsById[id]);
    MODES.forEach((m) => {
      FACTOR_KEYS.forEach((f) => {
        const v = saved.weights && saved.weights[m] && Number(saved.weights[m][f]);
        if (isFinite(v)) base.weights[m][f] = v;
      });
    });
    return base;
  }
  function saveConfig() { return writeJSON(KEYS.cfg, config); }
  function catalogForEngine() {
    const disabled = config.disabled || [];
    return { hairstyles: HS.filter((h) => !disabled.includes(h.id)), labels: L };
  }

  /* ================= State ================= */
  const blankProfile = () => ({
    gender: '', genderConfidence: 0, genderSource: '', hairLength: '', hairLengthConfidence: 0, hairLengthSource: '',
    auto: { gender: '', hairLength: '' }, signals: [], faces: 0, slot: '', headCover: null
  });
  const freshState = () => ({
    analysisType: null,
    completeMode: 'single',
    prefs: { gender: '', hairType: '', hairLength: '', occasion: '', stylePreference: '' },
    hairProfile: blankProfile(),
    analysis: null, rawAnalysis: null, recommendations: null,
    currentHairstyle: null, feedback: {}, edited: false, analyzingError: null, analyzingInvalid: false, catalogFilter: '', catalogGender: ''
  });
  const HEAD_COVER_MSG = 'Foto tidak valid: terdeteksi penutup rambut (hijab/kerudung/topi). Rambut asli tertutup kain sehingga gaya rambut tidak dapat dianalisis — gunakan foto tanpa penutup rambut.';
  let state = freshState();
  (function restoreSession() {
    const s = readSession(KEYS.sess, null);
    if (s && typeof s === 'object') state = Object.assign(freshState(), s);
    state.prefs = Object.assign({ gender: '', hairType: '', hairLength: '', occasion: '', stylePreference: '' }, state.prefs || {});
    state.hairProfile = Object.assign(blankProfile(), state.hairProfile || {});
    state.hairProfile.auto = Object.assign({ gender: '', hairLength: '' }, state.hairProfile.auto || {});
    // Gender tidak lagi dipilih pengguna: dipakai hasil deteksi otomatis (state.hairProfile).
    state.prefs.gender = '';
  })();
  function persist() { writeSession(KEYS.sess, state); }

  /* Profil rambut efektif: hasil deteksi otomatis + koreksi manual (bila ada).
     Preferensi Hair Length yang dipilih eksplisit di halaman Personalize mengalahkan panjang terdeteksi. */
  function effectiveGender() {
    const hp = state.hairProfile || {};
    return hp.gender === 'male' ? 'male' : 'female';
  }
  function effectiveHairLength() {
    return state.prefs.hairLength || (state.hairProfile && state.hairProfile.hairLength) || '';
  }
  function effectivePrefs() {
    return Object.assign({}, state.prefs, { gender: effectiveGender(), hairLength: effectiveHairLength() });
  }

  /* uploads disimpan di memori (tidak pernah dikirim ke server pada demo ini) */
  let uploads = {};
  let lastErrors = {};
  let showPrefErrors = false;
  let busyAnalyzing = false;
  let autoTimer = null;
  let tryon = null; // state modal Virtual Try-On (foto tidak disimpan; hanya di memori)
  let tryonServer = { available: false, provider: null, model: null }; // status proxy AI server (opsional)
  let lastAutoTryonSig = null; // mencegah try-on otomatis terbuka ulang untuk hasil yang sama

  /* Setelah foto (unggah / kamera) siap, analisis berjalan otomatis dan rekomendasi langsung tampil. */
  const AUTO_ANALYZE_DELAY = 700;
  function cancelAutoAnalysis() { if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; } }
  function scheduleAutoAnalysis() {
    cancelAutoAnalysis();
    autoTimer = setTimeout(() => {
      autoTimer = null;
      if (cam || busyAnalyzing) return;
      if (parseRoute().name !== 'upload' || !canAnalyzePhotos()) return;
      state.analyzingError = null; state.analyzingInvalid = false;
      navigate('analyzing');
    }, AUTO_ANALYZE_DELAY);
  }
  let adminAuthed = (function () { try { return sessionStorage.getItem(KEYS.admin) === '1'; } catch (e) { return false; } })();

  /* ================= Favorites ================= */
  function getFavs() { const f = readJSON(KEYS.fav, []); return Array.isArray(f) ? f : []; }
  function isFav(id) { return getFavs().some((f) => f.hairstyle_id === id); }
  function toggleFav(id) {
    const h = hsById[id];
    if (!h) return false;
    let favs = getFavs();
    if (favs.some((f) => f.hairstyle_id === id)) {
      favs = favs.filter((f) => f.hairstyle_id !== id);
      if (writeJSON(KEYS.fav, favs)) { toast('Dihapus dari daftar favorit'); track('unsave_style', { id }); }
      return false;
    }
    const dev = devById[h.deviceId];
    const fav = {
      hairstyle_id: h.id, name: h.name, image_url: Art.hairURI(h.id),
      devices: dev ? [{ id: dev.id, name: dev.name }] : [],
      guide: { steps: h.steps.slice(), tips: h.tips.slice() },
      saved_at: new Date().toISOString()
    };
    favs.push(fav);
    if (!writeJSON(KEYS.fav, favs)) {
      toast('Favorit tidak dapat disimpan di perangkat ini (penyimpanan browser tidak tersedia).', 'warn');
      return false;
    }
    toast(`${h.name} disimpan ke favorit`);
    track('save_style', { id });
    return true;
  }

  /* ================= Foto: validasi & pemrosesan ================= */
  const MAX_FILE = 10 * 1024 * 1024;
  const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];
  const userError = (msg) => { const e = new Error(msg); e.user = true; return e; };

  function slotMeta() {
    const t = state.analysisType;
    const map = {
      outfit: { title: 'Foto Outfit', desc: 'Unggah foto pakaian atau foto diri yang memperlihatkan outfit Anda.', hint: 'Contoh: flat lay pakaian, foto di manekin, atau OOTD.' },
      makeup: { title: 'Foto Makeup', desc: 'Unggah foto wajah dengan makeup atau foto referensi makeup.', hint: 'Pastikan wajah terlihat jelas dan pencahayaan cukup.' },
      combined: { title: 'Foto Complete Look', desc: 'Unggah satu foto yang memperlihatkan outfit dan penampilan Anda sekaligus (makeup hanya dianalisis untuk pengguna wanita; pria fokus pada outfit).', hint: 'Contoh: foto OOTD setengah badan atau seluruh badan.' }
    };
    if (t === 'complete' && state.completeMode === 'separate') return ['outfit', 'makeup'].map((k) => ({ key: k, ...map[k] }));
    return [{ key: t === 'complete' ? 'combined' : t, ...map[t === 'complete' ? 'combined' : t] }];
  }
  function slotKeys() { return slotMeta().map((s) => s.key); }
  function hasRequiredPhotos() { return slotKeys().every((k) => uploads[k] && uploads[k].imageData); }
  function blockingIssuesOf(slot) { const u = uploads[slot]; return ((u && u.issues) || []).filter((is) => is && is.blocking); }
  function hasBlockingIssues() { return slotKeys().some((k) => blockingIssuesOf(k).length > 0); }
  function canAnalyzePhotos() { return hasRequiredPhotos() && !hasBlockingIssues(); }

  function fileToImage(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('decode')); };
      img.src = url;
    });
  }

  function skinRatio(img) {
    const d = img.data, w = img.width, h = img.height;
    let skin = 0, count = 0;
    for (let y = Math.floor(h * 0.12); y < h * 0.9; y += 2) {
      for (let x = Math.floor(w * 0.18); x < w * 0.82; x += 2) {
        const i = (y * w + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
        count++;
        if (r > 70 && g > 35 && b > 15 && r > g + 8 && r > b + 12 && r - g < 95) skin++;
      }
    }
    return count ? skin / count : 0;
  }

  function judgeQuality(img, slot, ai, headCover) {
    const issues = [];
    const f = Engine.imageFeatures(img);
    // Validasi penutup rambut (hijab/kerudung/topi): foto tidak valid untuk analisis gaya rambut (memblokir).
    if (headCover && headCover.covered) issues.push({ level: 'error', blocking: true, text: HEAD_COVER_MSG });
    if (f.avgLum < 0.2) issues.push({ level: 'warn', text: 'Foto terlihat gelap. Hasil analisis bisa kurang akurat — pertimbangkan foto yang lebih terang atau koreksi hasil analisis nanti.' });
    if (f.avgLum > 0.94 && f.lumStd < 0.07) issues.push({ level: 'warn', text: 'Foto tampak terlalu terang atau kosong. Pastikan objek terlihat jelas.' });
    if (f.lumStd < 0.045) issues.push({ level: 'warn', text: 'Foto kurang jelas (kontras rendah). Anda dapat mengunggah foto lain atau melanjutkan lalu mengoreksi hasil analisis.' });
    if (slot === 'makeup' || slot === 'combined') {
      if (ai && ai.available) {
        // BR-04 dengan model AI: BlazeFace tidak menemukan wajah pada foto
        if (ai.faces === 0) issues.push({ level: 'warn', text: 'Model AI (BlazeFace) tidak mendeteksi wajah pada foto. Gunakan foto wajah yang lebih dekat dan jelas, atau lanjutkan lalu koreksi hasil analisis.' });
      } else if (skinRatio(img) < 0.035) {
        issues.push({ level: 'warn', text: 'Wajah atau area makeup tidak terdeteksi jelas. Gunakan foto wajah yang lebih dekat dan jelas, atau lanjutkan lalu koreksi hasil analisis.' });
      }
    }
    return issues;
  }

  /* Jalankan model AI (MobileNetV2 + BlazeFace) di browser; mengembalikan status tak tersedia bila gagal. */
  async function analyzeWithAI(canvas) {
    const layer = window.AI;
    if (!layer) return { available: false, error: 'Modul AI tidak ditemukan', engine: 'none' };
    try { return await layer.analyze(canvas); }
    catch (e) { return { available: false, error: (e && e.message) ? e.message : String(e), engine: 'none' }; }
  }

  function aiDescription(ai) {
    const layer = window.AI;
    if (layer && layer.describe) return layer.describe(ai);
    return '';
  }

  async function processFile(file, slot, opts) {
    opts = opts || {};
    if (!file) throw userError('Tidak ada file yang dipilih.');
    if (!ALLOWED.includes(file.type) && !(opts.fromCamera && /^image\//.test(file.type))) throw userError('Format file tidak didukung. Gunakan JPG, PNG, atau WEBP.');
    if (file.size > MAX_FILE) throw userError('Ukuran foto melebihi 10 MB. Pilih foto lain atau kompres terlebih dahulu.');
    let img;
    try { img = await fileToImage(file); } catch (e) { throw userError('File tidak dapat dibaca sebagai gambar.'); }
    if (opts.fromCamera) {
      // Hasil kamera: resolusi mengikuti perangkat (umumnya 4:3), jadi batasnya lebih longgar
      if (Math.max(img.naturalWidth, img.naturalHeight) < 640 || Math.min(img.naturalWidth, img.naturalHeight) < 240) {
        throw userError(`Resolusi kamera terlalu kecil (${img.naturalWidth}×${img.naturalHeight} px). Gunakan kamera dengan resolusi lebih tinggi atau unggah foto.`);
      }
    } else if (img.naturalWidth < 512 || img.naturalHeight < 512) {
      throw userError(`Resolusi foto terlalu kecil (${img.naturalWidth}×${img.naturalHeight} px). Minimal 512×512 px.`);
    }

    // Pratinjau terkompresi (maks. 1024 px)
    const scale = Math.min(1, 1024 / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.round(img.naturalWidth * scale), h = Math.round(img.naturalHeight * scale);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const ctx = cv.getContext('2d'); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
    const dataUrl = cv.toDataURL('image/jpeg', 0.85);

    // Data piksel untuk analisis (maks. 160 px; area wajah untuk ciri makeup)
    const s = Math.min(1, 160 / Math.max(img.naturalWidth, img.naturalHeight));
    const aw = Math.max(8, Math.round(img.naturalWidth * s)), ah = Math.max(8, Math.round(img.naturalHeight * s));
    const ac = document.createElement('canvas'); ac.width = aw; ac.height = ah;
    const actx = ac.getContext('2d'); actx.fillStyle = '#ffffff'; actx.fillRect(0, 0, aw, ah); actx.drawImage(img, 0, 0, aw, ah);
    const imageData = actx.getImageData(0, 0, aw, ah);

    // Model AI (TensorFlow.js): MobileNet untuk sinyal gaya pakaian + BlazeFace untuk deteksi wajah
    const ai = await analyzeWithAI(cv);
    // Validasi penutup rambut (hijab/kerudung/topi) dari piksel di sekitar kotak wajah
    const headCover = Engine.detectHeadCover(imageData, ai);

    return {
      slot, dataUrl, name: file.name, size: file.size, width: img.naturalWidth, height: img.naturalHeight,
      imageData, issues: judgeQuality(imageData, slot, ai, headCover), ai, headCover
    };
  }

  async function handleFileObject(file, slot, opts) {
    if (!file) return;
    opts = opts || {};
    delete lastErrors[slot];
    try {
      const rec = await processFile(file, slot, opts);
      rec.source = opts.fromCamera ? 'camera' : 'upload';
      uploads[slot] = rec;
      state.analyzingInvalid = false;
      track('upload_completed', { slot, source: rec.source });
      if (rec.headCover && rec.headCover.covered) track('head_cover_detected', { slot, confidence: rec.headCover.confidence });
      render({ scroll: false });
      // Semua foto yang dibutuhkan sudah ada -> analisis otomatis & rekomendasi langsung tampil
      if (parseRoute().name === 'upload' && hasRequiredPhotos()) {
        if (hasBlockingIssues()) {
          toast('Foto tidak valid: terdeteksi penutup rambut (hijab/kerudung/topi). Gunakan foto tanpa penutup rambut.', 'warn');
        } else {
          toast('Foto siap! Menganalisis gaya Anda…');
          scheduleAutoAnalysis();
        }
      }
    } catch (err) {
      delete uploads[slot];
      lastErrors[slot] = err.user ? err.message : 'Terjadi kesalahan saat memproses foto. Coba lagi.';
      render({ scroll: false });
    }
  }

  /* ================= Kamera (getUserMedia) ================= */
  let cam = null; // { slot, stream, facing, devices, deviceIndex, opener, live }

  function cameraSupported() { return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }

  function camTitleForSlot(slot) {
    try { const found = slotMeta().find((s) => s.key === slot); if (found) return found.title; } catch (e) { /* ignore */ }
    return slot === 'outfit' ? 'Foto Outfit' : slot === 'makeup' ? 'Foto Makeup' : 'Foto';
  }
  function camFrameClass(slot) { return slot === 'outfit' ? 'frame-full' : 'frame-face'; }

  function cameraErrorMessage(err) {
    const name = err && err.name ? err.name : '';
    if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
      return 'Izin kamera ditolak. Izinkan akses kamera untuk situs ini melalui ikon kunci/kamera di bilah alamat browser, lalu tekan "Coba Lagi".';
    }
    if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
      return 'Kamera tidak ditemukan di perangkat ini. Anda tetap dapat mengunggah foto melalui tombol "Unggah Foto".';
    }
    if (name === 'NotReadableError' || name === 'TrackStartError' || name === 'AbortError') {
      return 'Kamera sedang digunakan aplikasi lain atau tidak dapat diakses. Tutup aplikasi tersebut, lalu tekan "Coba Lagi".';
    }
    return 'Kamera tidak dapat diakses' + (err && err.message ? ' (' + err.message + ')' : '') + '. Anda tetap dapat mengunggah foto.';
  }

  function stopCameraStream() {
    if (cam && cam.stream) { try { cam.stream.getTracks().forEach((t) => t.stop()); } catch (e) { /* ignore */ } cam.stream = null; }
    cam && (cam.live = false);
  }

  function closeCamera() {
    stopCameraStream();
    const root = $('#camModal');
    if (root) { root.innerHTML = ''; root.classList.remove('open'); root.setAttribute('aria-hidden', 'true'); }
    document.body.classList.remove('cam-open');
    const opener = cam && cam.opener;
    cam = null;
    if (opener && document.body.contains(opener)) { try { opener.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }

  function cameraModalShell(stateClass, inner) {
    return `<div class="cam-backdrop" data-action="camera-close"></div>
      <div class="cam-dialog ${stateClass}" role="dialog" aria-modal="true" aria-label="Ambil foto dengan kamera">
        <div class="cam-head">
          <div><span class="cam-kicker">Kamera</span><h3>Ambil Foto — ${esc(camTitleForSlot(cam ? cam.slot : ''))}</h3></div>
          <button type="button" class="cam-close" data-action="camera-close" aria-label="Tutup kamera">${I.x}</button>
        </div>
        ${inner}
      </div>`;
  }

  function renderCameraModal(stateClass, errorText) {
    const root = $('#camModal');
    if (!root || !cam) return;
    let inner;
    if (stateClass === 'is-error') {
      inner = `<div class="cam-error-box">
          <div class="cam-error-ico">${I.videoOff || I.camera}</div>
          <h4>Kamera tidak dapat digunakan</h4>
          <p>${esc(errorText || 'Kamera tidak dapat diakses.')}</p>
          <div class="cam-error-actions">
            <button type="button" class="btn btn-primary" data-action="camera-retry">${I.refresh} Coba Lagi</button>
            <button type="button" class="btn btn-outline" data-action="camera-close">Tutup</button>
          </div>
          <p class="cam-error-note">Foto yang diambil dengan kamera diproses langsung di browser dan tidak diunggah ke server.</p>
        </div>`;
    } else {
      const mirror = cam.facing === 'user';
      const multi = cam.devices && cam.devices.length > 1;
      inner = `<div class="cam-stage">
          <video id="camVideo" class="cam-video ${mirror ? 'mirror' : ''}" autoplay playsinline muted></video>
          <div class="cam-frame ${camFrameClass(cam.slot)}" aria-hidden="true"></div>
          ${stateClass === 'is-loading' ? `<div class="cam-loading" id="camLoading"><span class="cam-spinner" aria-hidden="true"></span><span>Menyiapkan kamera…</span></div>` : ''}
          <div class="cam-flash" aria-hidden="true"></div>
        </div>
        <p class="cam-tip">${cam.slot === 'outfit' ? 'Posisikan outfit Anda memenuhi bingkai dan pastikan pencahayaan cukup.' : 'Posisikan wajah di dalam bingkai, menghadap kamera, dengan pencahayaan yang cukup.'}</p>
        <div class="cam-controls">
          <button type="button" class="btn btn-ghost btn-sm cam-switch" data-action="camera-switch" ${multi ? '' : 'hidden'}>${I.refresh} Ganti kamera</button>
          <button type="button" class="cam-shutter" data-action="camera-capture" aria-label="Ambil foto" title="Ambil foto" ${stateClass === 'is-loading' ? 'disabled' : ''}><span></span></button>
          <button type="button" class="btn btn-ghost btn-sm" data-action="camera-close">Batal</button>
        </div>
        <p class="cam-privacy">${I.shieldSmall} Kamera hanya aktif selama jendela ini terbuka. Foto diproses di browser Anda.</p>`;
    }
    root.innerHTML = cameraModalShell(stateClass, inner);
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
  }

  async function startCamera() {
    if (!cam) return;
    stopCameraStream();
    renderCameraModal('is-loading');
    document.body.classList.add('cam-open');
    const slot = cam.slot;
    try {
      const base = { width: { ideal: 1280 }, height: { ideal: 720 } };
      let constraints;
      if (cam.deviceId) constraints = { audio: false, video: Object.assign({ deviceId: { exact: cam.deviceId } }, base) };
      else if (cam.facing === 'environment') constraints = { audio: false, video: Object.assign({ facingMode: { ideal: 'environment' } }, base) };
      else constraints = { audio: false, video: Object.assign({ facingMode: 'user' }, base) };
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia(constraints);
      } catch (e) {
        if (e && (e.name === 'OverconstrainedError' || e.name === 'ConstraintNotSatisfiedError')) {
          stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true });
        } else { throw e; }
      }
      if (!cam || cam.slot !== slot) { try { stream.getTracks().forEach((t) => t.stop()); } catch (e) { } return; }
      cam.stream = stream;
      cam.live = true;
      // Deteksi kamera lain untuk tombol "Ganti kamera"
      try {
        const all = await navigator.mediaDevices.enumerateDevices();
        cam.devices = all.filter((d) => d.kind === 'videoinput');
      } catch (e) { cam.devices = []; }
      const track = stream.getVideoTracks()[0];
      const settings = track && track.getSettings ? track.getSettings() : {};
      if (settings.facingMode === 'environment') cam.facing = 'environment';
      if (settings.deviceId) cam.deviceId = settings.deviceId;
      renderCameraModal('is-live');
      const video = $('#camVideo');
      if (video) {
        video.srcObject = stream;
        video.muted = true;
        try { await video.play(); } catch (e) { /* autoplay umumnya diizinkan karena muted */ }
      }
      const shutter = $('.cam-shutter'); if (shutter) { shutter.disabled = false; try { shutter.focus({ preventScroll: true }); } catch (e) { } }
      const sw = $('.cam-switch'); if (sw) sw.hidden = !(cam.devices && cam.devices.length > 1);
    } catch (err) {
      cam.live = false;
      renderCameraModal('is-error', cameraErrorMessage(err));
      const retry = $('[data-action="camera-retry"]'); if (retry) { try { retry.focus({ preventScroll: true }); } catch (e) { } }
    }
  }

  function openCamera(slot, opener) {
    if (!cameraSupported()) {
      toast('Kamera tidak tersedia di browser ini. Gunakan tombol "Unggah Foto" atau buka situs melalui http://localhost / HTTPS.', 'warn');
      return;
    }
    if (cam) closeCamera();
    cam = { slot, stream: null, facing: 'user', devices: [], deviceId: null, opener: opener || null, live: false };
    startCamera();
  }

  async function switchCamera() {
    if (!cam || !cam.devices || cam.devices.length < 2) return;
    const idx = cam.devices.findIndex((d) => d.deviceId === cam.deviceId);
    const next = cam.devices[(idx + 1) % cam.devices.length];
    cam.deviceId = next.deviceId;
    // Perkirakan arah kamera dari label bila tersedia
    const label = (next.label || '').toLowerCase();
    cam.facing = /back|rear|belakang|environment/.test(label) ? 'environment' : (/front|depan|user/.test(label) ? 'user' : cam.facing);
    await startCamera();
  }

  function captureFromCamera() {
    if (!cam || !cam.live) return;
    const video = $('#camVideo');
    if (!video || !video.videoWidth || !video.videoHeight) { toast('Kamera belum siap. Tunggu sebentar lalu coba lagi.', 'warn'); return; }
    const vw = video.videoWidth, vh = video.videoHeight;
    const scale = Math.min(1, 1280 / Math.max(vw, vh));
    const cw = Math.round(vw * scale), ch = Math.round(vh * scale);
    const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
    const ctx = cv.getContext('2d');
    if (cam.facing === 'user') { ctx.translate(cw, 0); ctx.scale(-1, 1); } // hasil sesuai pratinjau (mirror untuk kamera depan)
    ctx.drawImage(video, 0, 0, cw, ch);
    const slot = cam.slot;
    const flash = $('.cam-flash'); if (flash) { flash.classList.add('go'); }
    try { navigator.vibrate && navigator.vibrate(15); } catch (e) { /* ignore */ }
    cv.toBlob((blob) => {
      if (!blob) { toast('Gagal mengambil foto. Coba lagi.', 'error'); return; }
      const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);
      const file = new File([blob], `kamera-${stamp}.jpg`, { type: 'image/jpeg' });
      closeCamera();
      handleFileObject(file, slot, { fromCamera: true });
    }, 'image/jpeg', 0.9);
  }

  /* ================= Analisis AI ================= */
  function imgOf(key) {
    const u = uploads[key];
    if (!u || !u.imageData) throw new Error('Foto tidak dapat dibaca untuk dianalisis.');
    return u.imageData;
  }

  /* Deteksi otomatis gender & panjang rambut dari foto utama (utamakan foto yang memuat wajah). */
  function detectProfileFromUploads() {
    const order = ['combined', 'makeup', 'outfit'];
    for (let i = 0; i < order.length; i++) {
      const u = uploads[order[i]];
      if (u && u.imageData && u.imageData.data) {
        const p = Engine.detectHairProfile(u.imageData, u.ai || null);
        return Object.assign(blankProfile(), p, { slot: order[i], auto: { gender: p.gender, hairLength: p.hairLength } });
      }
    }
    return blankProfile();
  }

  function computeAnalysis() {
    const t = state.analysisType;
    const a = { outfit: null, makeup: null };
    const aiOf = (key) => (uploads[key] && uploads[key].ai) ? uploads[key].ai : null;
    const g = effectiveGender();
    if (t === 'outfit') { a.outfit = Engine.analyzeOutfit(imgOf('outfit'), aiOf('outfit'), g); }
    else if (t === 'makeup') { a.makeup = Engine.analyzeMakeup(imgOf('makeup'), aiOf('makeup')); }
    else if (t === 'complete') {
      if (state.completeMode === 'separate') {
        if (uploads.outfit && uploads.outfit.imageData) a.outfit = Engine.analyzeOutfit(imgOf('outfit'), aiOf('outfit'), g);
        if (g !== 'male' && uploads.makeup && uploads.makeup.imageData) a.makeup = Engine.analyzeMakeup(imgOf('makeup'), aiOf('makeup'));
      } else {
        const img = imgOf('combined');
        const ai = aiOf('combined');
        a.outfit = Engine.analyzeOutfit(img, ai, g);
        a.makeup = g === 'male' ? null : Engine.analyzeMakeup(img, ai);
      }
    }
    if (!a.outfit && !a.makeup) throw new Error('Tidak ada foto yang dapat dianalisis.');
    return a;
  }

  function recompute() {
    if (!state.analysis) return;
    state.recommendations = Engine.recommend({
      analysisType: state.analysisType,
      analysis: state.analysis,
      prefs: effectivePrefs(),
      catalog: catalogForEngine(),
      config
    });
    persist();
  }

  function setAnalysisDom(stepIndex, percent, label) {
    $$('.analysis-steps li').forEach((li, i) => {
      li.classList.toggle('done', i < stepIndex);
      li.classList.toggle('active', i === stepIndex);
    });
    const fill = $('.progress-fill'); if (fill) fill.style.width = percent + '%';
    const lbl = $('#analyzingLabel'); if (lbl && label) lbl.textContent = label;
  }

  async function runAnalysis() {
    if (busyAnalyzing) return;
    busyAnalyzing = true;
    state.analyzingError = null; state.analyzingInvalid = false;
    persist();
    try {
      setAnalysisDom(0, 22, 'Mengunggah foto…'); await sleep(650);
      setAnalysisDom(1, 58, 'Mendeteksi profil rambut & menganalisis foto…'); await sleep(800);
      // Validasi penutup rambut (hijab/kerudung/topi): foto tidak valid -> analisis diblokir
      if (hasBlockingIssues()) {
        state.analyzingInvalid = true;
        const err = new Error(HEAD_COVER_MSG); err.invalid = true; throw err;
      }
      // Deteksi otomatis gender & panjang rambut (tanpa memilih Wanita/Pria lebih dulu)
      state.hairProfile = detectProfileFromUploads();
      if (state.hairProfile.headCover && state.hairProfile.headCover.covered) {
        state.analyzingInvalid = true;
        const err = new Error(HEAD_COVER_MSG); err.invalid = true; throw err;
      }
      track('hair_profile_detected', { gender: state.hairProfile.gender, hairLength: state.hairProfile.hairLength, source: state.hairProfile.genderSource });
      const analysis = computeAnalysis(); // dapat melempar error
      setAnalysisDom(2, 86, 'Menyusun rekomendasi & menyiapkan hasil try-on…'); await sleep(650);
      state.rawAnalysis = clone(analysis);
      state.analysis = clone(analysis);
      state.recommendations = null;
      state.edited = false;
      lastAutoTryonSig = null;
      // Langsung susun rekomendasi (preferensi opsional; bila kosong dipakai penilaian netral)
      recompute();
      track('analysis_completed', { type: state.analysisType });
      busyAnalyzing = false;
      setAnalysisDom(3, 100, 'Rekomendasi siap');
      await sleep(180);
      // Rekomendasi hairstyle langsung tampil
      navigate('results');
    } catch (err) {
      busyAnalyzing = false;
      state.analyzingError = (err && err.message) || 'AI gagal menganalisis foto. Silakan coba lagi.';
      state.analyzingInvalid = !!(err && err.invalid);
      persist();
      track('analysis_failed', { invalid: state.analyzingInvalid });
      render({ scroll: false });
    }
  }

  /* ================= Router ================= */
  const app = $('#app');

  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    const parts = raw.split('/');
    return { name: parts[0] || 'home', param: decodeURIComponent(parts.slice(1).join('/') || '') };
  }
  function navigate(path) {
    const target = '#/' + path;
    if (location.hash === target) render(); else location.hash = target;
  }

  function render(opts) {
    opts = opts || {};
    if (cam) closeCamera(); // tutup kamera bila layar berubah
    if (tryon) closeTryOn(); // tutup jendela Virtual Try-On bila layar berubah
    const r = parseRoute();
    if (r.name !== 'upload') cancelAutoAnalysis();
    // ---- Guard ----
    let redirect = null;
    if (r.name === 'upload' && !state.analysisType) redirect = 'style';
    else if (r.name === 'personalize') {
      if (!state.analysisType) redirect = 'style';
      else if (!state.analysis && !hasRequiredPhotos()) redirect = state.analysisType ? 'upload' : 'style';
    } else if (r.name === 'analyzing') {
      if (!state.analysisType) redirect = 'style';
      else if (!hasRequiredPhotos()) redirect = 'upload';
    } else if (r.name === 'review') {
      if (!state.analysis) redirect = state.analysisType ? (hasRequiredPhotos() ? 'personalize' : 'upload') : 'style';
    } else if (r.name === 'results') {
      if (!state.recommendations) redirect = state.analysis ? 'review' : 'style';
    } else if ((r.name === 'hairstyle' || r.name === 'tutorial') && !hsById[r.param]) redirect = 'home';
    if (redirect) { location.hash = '#/' + redirect; return; }

    const views = {
      home: viewHome, style: viewStyle, upload: viewUpload, personalize: viewPersonalize,
      analyzing: viewAnalyzing, review: viewReview, results: viewResults, hairstyle: viewDetails,
      tutorial: viewTutorial, favorites: viewFavorites, finish: viewFinish, privacy: viewPrivacy,
      admin: viewAdmin, catalog: viewCatalog
    };
    const fn = views[r.name] || viewHome;
    const scrollY = window.scrollY;
    app.innerHTML = fn(r.param);
    updateHeader(r.name);
    if (opts.scroll === false) window.scrollTo(0, scrollY); else window.scrollTo(0, 0);
    afterRender(r);
  }

  function afterRender(r) {
    if (r.name === 'home') track('home_view');
    if (r.name === 'results') { track('results_view'); maybeAutoTryon(); }
    if (r.name === 'analyzing' && !state.analyzingError && !busyAnalyzing) {
      // mulai analisis setelah panel tampil
      setTimeout(runAnalysis, 80);
    }
    // Drag & drop untuk dropzone
    $$('[data-dropzone]').forEach((dz) => {
      const slot = dz.dataset.slot;
      ['dragenter', 'dragover'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.add('drag'); }));
      ['dragleave', 'drop'].forEach((ev) => dz.addEventListener(ev, (e) => { e.preventDefault(); dz.classList.remove('drag'); }));
      dz.addEventListener('drop', (e) => {
        const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
        if (file) handleFileObject(file, slot);
      });
    });
  }

  function updateHeader(routeName) {
    const map = { home: 'home', favorites: 'favorites', privacy: 'privacy' };
    $$('#siteHeader [data-nav]').forEach((el) => el.classList.toggle('active', el.dataset.nav === map[routeName]));
    const count = getFavs().length;
    const badge = $('#favCount');
    if (badge) { badge.textContent = count; badge.style.display = count ? 'inline-grid' : 'none'; }
    $$('[data-fav-total]').forEach((el) => { el.textContent = count; });
  }

  /* ================= Komponen HTML ================= */
  function stepsBar(current) {
    return '<ol class="steps-bar" aria-label="Langkah alur">' + FLOW_STEPS.map((s, i) => {
      const cls = i < current ? 'done' : (i === current ? 'active' : '');
      const dot = i < current ? I.check : (i + 1);
      let html = `<li class="${cls}"><span class="dot">${dot}</span><span>${s}</span></li>`;
      if (i < FLOW_STEPS.length - 1) html += '<li class="bar" aria-hidden="true"></li>';
      return html;
    }).join('') + '</ol>';
  }

  function outfitLabel(k) { return (L.outfitStyle && L.outfitStyle[k]) || (L.outfitStyleMale && L.outfitStyleMale[k]) || k; }

  function optsFor(key) {
    const emoji = {
      female: '👩', male: '👨',
      straight: '📏', wavy: '🌊', curly: '🌀',
      short: '✂️', medium: '💇', long: '👱',
      daily: '☀️', work: '💼', party: '🎉', wedding: '💍', dinner: '🍽️',
      natural: '🌿', elegant: '✨', glamorous: '💎', casual: '😎'
    };
    return Object.keys(L[key]).map((v) => ({ value: v, label: L[key][v], emoji: emoji[v] || '•' }));
  }

  function badge(text, cls, ico) { return `<span class="badge ${cls}">${ico || ''}${esc(text)}</span>`; }

  /* ================= View: Homepage ================= */
  function viewHome() {
    const example = [
      { id: 'wavy-hair', score: 94, reason: 'Warna hangat pada outfit Anda selaras dengan kesan lembut dari Wavy Hair.' },
      { id: 'straight-hair', score: 91, reason: 'Kesan old money yang anggun pada outfit Anda cocok dengan Straight Hair yang rapi dan berkelas.' },
      { id: 'layered-hair', score: 88, reason: 'Makeup bergaya soft yang hangat terangkat oleh Layered Hair.' }
    ];
    const how = [
      { n: 1, t: 'Pilih & unggah foto', d: 'Pilih jenis analisis—outfit, makeup, atau complete look—lalu unggah foto atau ambil langsung dengan kamera.' },
      { n: 2, t: 'AI langsung menganalisis', d: 'Begitu foto siap, AI membaca warna dominan dan karakteristik gaya lalu memilih tiga gaya rambut paling relevan. Tanpa langkah tambahan.' },
      { n: 3, t: 'Rekomendasi langsung muncul', d: 'Lihat tiga gaya rambut beserta alasannya, produk Dyson, dan panduan styling. Preferensi rambut & acara bisa disesuaikan kapan saja.' }
    ];
    return `
    <section class="hero view">
      <div class="container hero-inner">
        <div class="hero-copy">
          <span class="eyebrow eyebrow-logo" aria-label="Dyson"><img src="assets/dyson-logo.png" alt="Dyson" width="58" height="22"></span>
          <h1>Temukan gaya rambut yang <span class="grad">serasi dengan gaya Anda.</span></h1>
          <div class="hero-actions">
            <a class="btn btn-primary btn-lg" href="#/style" data-track="get_started">Get Started ${I.arrowRight}</a>
            <button class="btn btn-outline btn-lg hero-btn-soft" data-action="scroll-how">Lihat cara kerja</button>
          </div>
          <ul class="hero-points">
            <li>${I.check} Foto → rekomendasi seketika</li>
            <li>${I.check} 3 rekomendasi + alasan</li>
            <li>${I.check} Gratis &amp; tanpa akun</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" id="how">
      <div class="container">
        <div class="section-head center">
          <span class="kicker">Cara Kerja</span>
          <h2>Tiga langkah menuju gaya rambut yang tepat</h2>
          <p class="section-sub">Tanpa registrasi, tanpa aplikasi tambahan. Cukup foto Anda dan beberapa preferensi.</p>
        </div>
        <div class="grid-3">
          ${how.map((s) => `<div class="card how-card"><div class="step-no">${s.n}</div><h3>${s.t}</h3><p>${s.d}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head center">
          <span class="kicker">Choose Your Style</span>
          <h2>Mulai dari apa yang ingin Anda cocokkan?</h2>
          <p class="section-sub">Pilih jenis analisis, unggah atau jepret foto, dan rekomendasi gaya rambut langsung muncul—tanpa langkah tambahan.</p>
        </div>
        <div class="choice-grid">
          <button class="choice-card" data-action="choose-mode" data-mode="outfit">
            <span class="mode-ico ico-outfit">${I.shirt}</span>
            <h3>Match My Outfit</h3>
            <p>Temukan hairstyle yang cocok dengan outfit Anda.</p>
            <span class="need"><span>${I.check} 1 foto outfit / foto diri memakai outfit</span><span>${I.check} Fokus pada warna &amp; gaya berpakaian</span></span>
            <span class="go">Mulai analisis ${I.arrowRight}</span>
          </button>
          <button class="choice-card" data-action="choose-mode" data-mode="makeup">
            <span class="mode-ico ico-makeup">${I.brush}</span>
            <h3>Match My Makeup</h3>
            <p>Temukan hairstyle yang cocok dengan makeup Anda.</p>
            <span class="need"><span>${I.check} 1 foto wajah bermakeup / referensi makeup</span><span>${I.check} Fokus pada gaya &amp; warna makeup</span></span>
            <span class="go">Mulai analisis ${I.arrowRight}</span>
          </button>
          <button class="choice-card" data-action="choose-mode" data-mode="complete">
            <span class="mode-ico ico-complete">${I.spark}</span>
            <h3>Match My Complete Look</h3>
            <p>Temukan hairstyle yang cocok dengan kombinasi outfit dan makeup.</p>
            <span class="need"><span>${I.check} 1 foto lengkap atau 2 foto terpisah</span><span>${I.check} Hasil paling menyeluruh</span></span>
            <span class="go">Mulai analisis ${I.arrowRight}</span>
          </button>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-head section-head-row">
          <div>
            <span class="kicker">Contoh Hasil</span>
            <h2>Contoh rekomendasi hairstyle</h2>
            <p class="section-sub">Gambaran singkat hasil yang akan Anda terima—setiap gaya dilengkapi alasan, produk Dyson, dan panduan styling.</p>
          </div>
          <a class="btn btn-outline" href="#/catalog">${I.layers} Lihat katalog 20 gaya ${I.arrowRight}</a>
        </div>
        <div class="grid-3">
          ${example.map((e, i) => {
            const h = hsById[e.id]; const dev = devById[h.deviceId];
            return `<article class="card rec-card">
              <div class="rec-media">
                <img src="${Art.hairURI(h.id)}" alt="Foto referensi gaya rambut ${esc(h.name)}" loading="lazy">
                <span class="rank-pill">Recommendation ${i + 1}</span>
                <span class="score-pill">${I.star} <b>${e.score}%</b> cocok</span>
              </div>
              <div class="rec-body">
                <h3>${esc(h.name)}</h3>
                <p class="rec-tagline">${esc(h.tagline)}</p>
                <ul class="reason-list"><li>${I.check}<span>${esc(e.reason)}</span></li></ul>
                <div class="rec-meta" style="margin-top:4px">${badge(dev.name, 'badge-blue', I.wand)}${badge(h.difficulty + ' · ' + h.durationMinutes + ' mnt', 'badge-soft', I.clock)}</div>
                <div class="rec-actions"><a class="btn btn-outline btn-sm" href="#/style">Coba dengan foto Anda ${I.arrowRight}</a></div>
              </div>
            </article>`;
          }).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="cta-band">
          <div>
            <h2>Siap menemukan gaya rambut Anda?</h2>
            <p>Mulai dari foto outfit atau makeup favorit Anda—hasilnya dalam hitungan detik.</p>
          </div>
          <a class="btn btn-lg" href="#/style" data-track="get_started" style="background:#fff;color:#0b1f3a">Get Started ${I.arrowRight}</a>
        </div>
      </div>
    </section>`;
  }

  /* ================= View: Choose Your Style ================= */
  function viewStyle() {
    const modes = [
      { key: 'outfit', ico: 'ico-outfit', icon: I.shirt, need: ['1 foto outfit atau foto diri memakai outfit', 'Cocok jika Anda sudah punya outfit pilihan'] },
      { key: 'makeup', ico: 'ico-makeup', icon: I.brush, need: ['1 foto wajah bermakeup atau referensi makeup', 'Cocok jika Anda ingin menonjolkan makeup'] },
      { key: 'complete', ico: 'ico-complete', icon: I.spark, need: ['1 foto lengkap atau 2 foto terpisah', 'Rekomendasi paling menyeluruh'] }
    ];
    return `<div class="container view">
      <div class="flow-head">
        <div>
          <span class="kicker">Langkah 2 · Choose Your Style</span>
          <h1>Pilih jenis analisis</h1>
        </div>
      </div>
      ${stepsBar(0)}
      <div class="choice-grid">
        ${modes.map((m) => `<button class="choice-card" data-action="choose-mode" data-mode="${m.key}">
          <span class="mode-ico ${m.ico}">${m.icon}</span>
          <h3>${L.analysis[m.key].title}</h3>
          <p>${L.analysis[m.key].desc}</p>
          <span class="need">${m.need.map((n) => `<span>${I.check} ${n}</span>`).join('')}</span>
          <span class="go">Pilih &amp; unggah foto ${I.arrowRight}</span>
        </button>`).join('')}
      </div>
      <div class="action-bar"><a class="link-back" href="#/home">${I.arrowLeft} Kembali ke Homepage</a></div>
    </div>`;
  }

  /* ================= View: Upload Your Photo ================= */
  function viewUpload() {
    const type = state.analysisType;
    const slots = slotMeta();
    const single = slots.length === 1;
    const blocked = hasBlockingIssues();
    const ready = hasRequiredPhotos() && !blocked;
    const missingCount = slots.filter((s) => !uploads[s.key]).length;

    const renderSlot = (s) => {
      const up = uploads[s.key];
      const err = lastErrors[s.key];
      if (up) {
        const issues = up.issues || [];
        const blockedSlot = issues.some((is) => is.blocking);
        return `<div class="photo-card ${blockedSlot ? 'has-error' : (issues.length ? 'has-issue' : '')}">
          <div class="photo-preview">
            <img src="${up.dataUrl}" alt="Pratinjau ${esc(s.title)}">
            <button class="btn-icon remove" data-action="remove-photo" data-slot="${s.key}" aria-label="Hapus ${esc(s.title)}" title="Hapus foto">${I.trash}</button>
          </div>
          <div class="photo-meta">
            <div><strong>${esc(up.name)}</strong>${up.width}×${up.height} px · ${(up.size / 1024 / 1024).toFixed(2)} MB</div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${up.source === 'camera' ? badge('Diambil dari kamera', 'badge-blue', I.camera) : ''}${blockedSlot ? badge('Foto tidak valid', 'badge-red', I.error) : badge('Format & ukuran valid', 'badge-green', I.check)}</div>
          </div>
          ${issues.length ? `<ul class="issue-list">${issues.map((is) => `<li class="${is.level === 'error' ? 'err' : is.level}">${is.level === 'error' ? I.error : I.warn}<span>${esc(is.text)}</span></li>`).join('')}</ul>` : ''}
          ${blockedSlot ? `<div style="margin-top:10px"><button type="button" class="btn btn-soft btn-sm" data-action="override-cover" data-slot="${s.key}">${I.refresh} Bukan penutup rambut — lanjutkan dengan foto ini</button></div>` : ''}
        </div>`;
      }
      return `<div>
        <div class="dropzone" data-action="pick-file" data-slot="${s.key}" data-dropzone role="button" tabindex="0" aria-label="Unggah ${esc(s.title)}">
          <div class="dz-icon">${I.upload}</div>
          <div class="dz-title">${esc(s.title)}</div>
          <p class="dz-sub">${esc(s.desc)}</p>
          <div class="dz-hint">Klik atau tarik &amp; lepas foto ke sini · JPG, PNG, WEBP · maks. 10 MB · min. 512×512 px</div>
        </div>
        <div class="upload-alt" aria-label="Pilihan sumber foto ${esc(s.title)}">
          <button type="button" class="btn btn-outline btn-sm" data-action="pick-file" data-slot="${s.key}">${I.upload} Unggah Foto</button>
          <span class="upload-alt-or">atau</span>
          <button type="button" class="btn btn-soft btn-sm btn-camera" data-action="open-camera" data-slot="${s.key}">${I.camera} Ambil Foto dengan Kamera</button>
        </div>
        ${err ? `<ul class="issue-list"><li class="err">${I.error}<span>${esc(err)}</span></li></ul>` : ''}
        <input type="file" class="sr-only" id="file-${s.key}" accept="image/jpeg,image/png,image/webp" data-change="file" data-slot="${s.key}" tabindex="-1" aria-hidden="true">
      </div>`;
    };

    return `<div class="container view">
      <div class="flow-head">
        <div>
          <span class="kicker">Langkah 2 · Upload Your Photo</span>
          <h1>Unggah atau ambil foto Anda</h1>
          <p>${esc(L.analysis[type].title)} — ${type === 'outfit' ? 'gunakan foto outfit yang jelas.' : type === 'makeup' ? 'gunakan foto wajah bermakeup atau referensi makeup yang jelas.' : 'Anda dapat mengunggah satu foto lengkap atau dua foto terpisah (analisis makeup hanya untuk pengguna wanita; pria fokus pada outfit).'} Begitu foto siap, gender &amp; panjang rambut dideteksi otomatis, rekomendasi gaya rambut langsung muncul, dan rambut di foto Anda langsung diubah sesuai rekomendasi teratas.</p>
        </div>
        <div>${badge(L.analysis[type].title, 'badge-blue', I.spark)}</div>
      </div>
      ${stepsBar(1)}
      <div class="panel card">
        ${type === 'complete' ? `<div class="seg" role="tablist" aria-label="Mode unggah Complete Look">
          <button class="${state.completeMode !== 'separate' ? 'active' : ''}" data-action="set-complete-mode" data-mode="single" role="tab" aria-selected="${state.completeMode !== 'separate'}">Satu foto (outfit + makeup)</button>
          <button class="${state.completeMode === 'separate' ? 'active' : ''}" data-action="set-complete-mode" data-mode="separate" role="tab" aria-selected="${state.completeMode === 'separate'}">Dua foto terpisah</button>
        </div>` : ''}
        <div class="upload-grid ${single ? 'single' : ''}">
          ${slots.map(renderSlot).join('')}
        </div>
        <div class="tips-box">
          <strong>Tips agar hasil analisis akurat</strong>
          <ul>
            <li>Gunakan pencahayaan alami atau terang, hindari bayangan keras dan foto buram.</li>
            <li>Pastikan objek utama (outfit / wajah) memenuhi sebagian besar frame.</li>
            <li>Gunakan foto dengan satu orang saja dan latar belakang yang tidak terlalu ramai.</li>
            <li>Tanpa foto di galeri? Klik <strong>Ambil Foto dengan Kamera</strong> untuk memotret langsung dari webcam atau kamera perangkat Anda (izin kamera diperlukan).</li>
            <li>Analisis memakai model AI <strong>TensorFlow.js: MobileNet</strong> (label pakaian → 21 gaya outfit) + profil warna dan <strong>BlazeFace</strong> (deteksi wajah &amp; panjang rambut), berjalan di browser Anda.</li>
            <li><strong>Gender dan panjang rambut dideteksi otomatis</strong> dari foto: pengguna pria hanya mendapat hairstyle pria, rambut panjang tidak diubah menjadi pendek dan sebaliknya.</li>
            <li><strong>Foto wajib tanpa penutup rambut</strong> (hijab, kerudung, topi, atau penutup kepala lain) agar gaya rambut dapat dianalisis. Foto dengan penutup rambut otomatis ditandai <strong>tidak valid</strong> dan tidak diproses.</li>
            <li>Foto diproses langsung di browser Anda dan tidak diunggah ke server.</li>
          </ul>
        </div>
        ${blocked ? `<div class="note-banner" role="alert" style="margin-top:14px;background:#fff1f2;border-color:#ffd3d8;color:#8c1d2d">${I.error}<div><strong>Foto tidak valid — terdeteksi penutup rambut (hijab/kerudung/topi)</strong>Rambut yang tertutup kain tidak dapat dianalisis. Hapus foto tersebut lalu unggah foto tanpa penutup rambut. Bila deteksi keliru (mis. bukan penutup rambut), gunakan tombol <em>Bukan penutup rambut — lanjutkan dengan foto ini</em> pada kartu foto.</div></div>` : ''}
        <div class="action-bar">
          <a class="link-back" href="#/style">${I.arrowLeft} Ganti jenis analisis</a>
          <div class="right">
            ${ready
              ? `<a class="btn btn-outline" href="#/personalize">${I.layers} Atur preferensi (opsional)</a>
                 <button class="btn btn-primary" data-action="upload-continue">Lihat Rekomendasi ${I.arrowRight}</button>`
              : blocked
                ? `<span class="auto-note" style="color:#93262f">${I.error} Analisis diblokir: foto berisi penutup rambut. Ganti dengan foto tanpa penutup rambut untuk melanjutkan.</span>`
                : `<span class="auto-note">${I.spark} ${type === 'complete' && state.completeMode === 'separate' && missingCount === 1 ? 'Unggah foto kedua (outfit &amp; makeup) — rekomendasi muncul otomatis setelah keduanya siap.' : 'Rekomendasi gaya rambut muncul otomatis setelah foto diunggah atau diambil dengan kamera.'}</span>`}
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Personalize (opsional) ================= */
  function viewPersonalize() {
    const detLen = state.hairProfile && state.hairProfile.hairLength;
    const groups = [
      { key: 'hairType', label: 'Hair Type', hint: 'Jenis tekstur rambut Anda' },
      { key: 'hairLength', label: 'Hair Length', hint: detLen ? `Kosongkan untuk memakai panjang rambut terdeteksi otomatis (${L.hairLength[detLen]})` : 'Panjang rambut saat ini — rekomendasi hanya untuk panjang ini' },
      { key: 'occasion', label: 'Occasion', hint: 'Acara yang akan Anda hadiri' },
      { key: 'stylePreference', label: 'Style Preference', hint: 'Gaya yang Anda sukai' }
    ];
    const type = state.analysisType;
    const hasResult = !!state.analysis;
    const hp = state.hairProfile || {};
    return `<div class="container view">
      <div class="flow-head">
        <div>
          <span class="kicker">Opsional · Personalize Your Hairstyle</span>
          <h1>Sesuaikan preferensi (opsional)</h1>
          <p>Ingin rekomendasi yang lebih personal? Tentukan preferensi rambut, acara, dan gaya favorit Anda. Klik pilihan yang sama untuk membatalkannya—preferensi yang kosong dinilai netral. Gender &amp; panjang rambut sudah dideteksi otomatis dari foto Anda, jadi tidak perlu dipilih lagi.</p>
        </div>
        <div>${badge(L.analysis[type].title, 'badge-blue', I.spark)}</div>
      </div>
      ${stepsBar(2)}
      <div class="note-banner" role="note" style="margin-bottom:16px">${I.spark}<div><strong>Profil rambut terdeteksi otomatis</strong>${effectiveGender() === 'male' ? 'Pria' : 'Wanita'} · Rambut ${effectiveHairLength() && L.hairLength[effectiveHairLength()] ? esc(L.hairLength[effectiveHairLength()].toLowerCase()) : 'belum terdeteksi'}${hp.genderSource === 'manual' || hp.hairLengthSource === 'manual' ? ' (dikoreksi manual)' : ''}. Koreksi profil dapat dilakukan di halaman <em>Koreksi Hasil Analisis AI</em>.</div></div>
      <div class="panel card">
        ${groups.map((g, gi) => {
          const cur = state.prefs[g.key];
          return `<div class="field-group opt-group" data-group="${g.key}">
            <div class="field-label"><span class="num">${gi + 1}</span>${g.label}<small>${g.hint} · opsional</small></div>
            <div class="opt-grid">
              ${optsFor(g.key).map((o) => `<button type="button" class="opt ${cur === o.value ? 'selected' : ''}" data-action="pick-pref" data-key="${g.key}" data-value="${o.value}" aria-pressed="${cur === o.value}">
                <span class="opt-emoji" aria-hidden="true">${o.emoji}</span><span>${esc(o.label)}</span><span class="tick">${I.check}</span>
              </button>`).join('')}
            </div>
          </div>`;
        }).join('')}
        <div class="tips-box" style="margin-top:6px">
          <strong>${I.info} Cara kerja preferensi</strong>
          Preferensi dipakai sebagai bobot tambahan pada skor kecocokan: <em>Hair Type</em> &amp; <em>Hair Length</em> menyaring gaya yang tidak realistis, sedangkan <em>Occasion</em> &amp; <em>Style Preference</em> menyesuaikan suasana. <b>Gender bersifat ketat dan otomatis:</b> pengguna pria hanya menerima hairstyle pria dan pengguna wanita hanya menerima hairstyle wanita—tidak pernah tercampur, bahkan di mode Alternatif Terdekat. <b>Hair Length juga ketat:</b> bila Anda memilih <b>Short</b>, <b>Medium</b>, atau <b>Long</b>, pilihan itu menggantikan panjang rambut terdeteksi dan rekomendasi hanya berisi hairstyle untuk panjang tersebut (termasuk saat alternatif terdekat); kosongkan pilihan untuk memakai panjang rambut hasil deteksi otomatis. Anda dapat mengubahnya kapan saja—rekomendasi langsung dihitung ulang tanpa perlu mengunggah ulang foto.
        </div>
        <div class="action-bar">
          <a class="link-back" href="${hasResult ? '#/results' : '#/upload'}">${I.arrowLeft} ${hasResult ? 'Kembali ke rekomendasi' : 'Kembali ke unggah foto'}</a>
          <div class="right">
            <button class="btn btn-primary btn-lg" data-action="save-prefs">${hasResult ? 'Simpan & Perbarui Rekomendasi' : 'Simpan Preferensi & Lihat Rekomendasi'} ${I.spark}</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Analyzing ================= */
  function viewAnalyzing() {
    if (state.analyzingError) {
      const invalid = !!state.analyzingInvalid;
      return `<div class="container view">
        ${stepsBar(2)}
        <div class="card error-panel" id="analysisErrorPanel" data-invalid="${invalid ? '1' : '0'}">
          <div class="error-ico">${I.error}</div>
          <h1 style="font-size:1.5rem">${invalid ? 'Foto tidak valid — analisis dibatalkan' : 'AI gagal menganalisis foto'}</h1>
          <p style="color:var(--muted)">${esc(state.analyzingError)}</p>
          <p style="color:var(--muted);font-size:.9rem">${invalid ? 'Kembali ke halaman unggah, hapus foto tersebut, lalu unggah foto tanpa penutup rambut (hijab/kerudung/topi).' : 'Foto dan preferensi Anda masih tersimpan, jadi Anda tidak perlu mengunggah ulang.'}</p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
            ${invalid ? `<a class="btn btn-primary" href="#/upload" data-action="retry-analysis">${I.upload} Ganti Foto</a>` : `<button class="btn btn-primary" data-action="retry-analysis">${I.refresh} Try Again</button>
            <a class="btn btn-outline" href="#/upload">Ganti foto</a>`}
          </div>
        </div>
      </div>`;
    }
    return `<div class="container view">
      ${stepsBar(2)}
      <div class="card analyzing-panel">
        <div class="loader"><div class="loader-core">${I.spark}</div></div>
        <h1 style="font-size:1.5rem" id="analyzingLabel">AI sedang menganalisis foto Anda…</h1>
        <p style="color:var(--muted);margin-bottom:0">Proses ini biasanya membutuhkan beberapa detik. Mohon jangan menutup halaman.</p>
        <div class="progress-track"><div class="progress-fill"></div></div>
        <ol class="analysis-steps">
          <li class="active"><span class="as-dot">${I.check}</span>Mengunggah foto</li>
          <li><span class="as-dot">${I.check}</span>Menganalisis elemen visual foto</li>
          <li><span class="as-dot">${I.check}</span>Mencocokkan dengan preferensi rambut</li>
          <li><span class="as-dot">${I.check}</span>Memilih tiga hairstyle terbaik</li>
        </ol>
        <div class="rec-list grid-3" style="margin-top:30px" aria-hidden="true">
          ${[1, 2, 3].map(() => `<div class="card" style="overflow:hidden"><div style="aspect-ratio:4/3;background:linear-gradient(100deg,#e9eef7 30%,#f6f9fe 50%,#e9eef7 70%);background-size:200% 100%;animation:pulse 1.4s ease-in-out infinite"></div><div style="padding:18px"><div style="height:14px;width:60%;border-radius:8px;background:#e9eef7;margin-bottom:10px"></div><div style="height:11px;width:90%;border-radius:8px;background:#eef2f8;margin-bottom:7px"></div><div style="height:11px;width:75%;border-radius:8px;background:#eef2f8"></div></div></div>`).join('')}
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Review hasil analisis AI ================= */
  function colorChip(hex, name, palette, factor, index, removable) {
    return `<span class="color-chip">
      <input type="color" value="${esc(hex)}" data-change="color" data-factor="${factor}" data-index="${index}" aria-label="Ubah warna ${esc(name)}">
      <span>${esc(name)}</span><small>${esc(L.palette[palette] || palette)}</small>
      ${removable ? `<button type="button" data-action="remove-color" data-factor="${factor}" data-index="${index}" aria-label="Hapus warna ${esc(name)}">${I.x}</button>` : ''}
    </span>`;
  }

  /* Chip ciri outfit yang terukur (transparansi analisis 21 gaya outfit). */
  function outfitFeatureChips(o) {
    const f = o && o.features;
    if (!f) return '';
    const pct = (v) => Math.round((Number(v) || 0) * 100) + '%';
    const chips = [
      `<span class="tag tag-outfit">Terang ${pct(f.brightness)} · saturasi ${pct(f.saturation)} · kontras ${pct(f.contrast)}</span>`,
      `<span class="tag tag-outfit">Netral ${pct(f.neutral)} · gelap ${pct(f.dark)} · terang ${pct(f.light)}</span>`,
      `<span class="tag tag-outfit">Hangat ${pct(f.warm)} · dingin ${pct(f.cool)}</span>`,
      `<span class="tag tag-outfit">Earthy ${pct(f.earth)} · pastel ${pct(f.pastel)} · pink ${pct(f.pink)}</span>`,
      `<span class="tag tag-outfit">Denim ${pct(f.denim)} · keragaman warna ${pct(f.variety)}</span>`
    ];
    const cands = (o.styleCandidates && o.styleCandidates.length)
      ? `<div class="attr-sub" style="margin:8px 0 0">Tiga kandidat gaya outfit teratas: ${o.styleCandidates.map((c) => esc(outfitLabel(c.style)) + ' (' + Math.round(c.score * 100) + '%)').join(' · ')}</div>`
      : '';
    return `<div class="attr-block">
      <div class="attr-label">Ciri outfit terdeteksi (21 gaya outfit didukung)</div>
      <div class="suit-tags">${chips.join('')}</div>
      ${cands}
    </div>`;
  }

  /* Chip ciri makeup yang terukur (transparansi analisis). */
  function makeupFeatureChips(m) {
    const f = m && m.features;
    if (!f) return '';
    const pct = (v) => Math.round((Number(v) || 0) * 100) + '%';
    const lvl = (v, lo, mid) => (v >= mid ? 'tinggi' : (v >= lo ? 'sedang' : 'rendah'));
    const chips = [
      `<span class="tag tag-makeup">Bibir: merah ${pct(f.lipRed)} · saturasi ${pct(f.lipSat)} · terang ${pct(f.lipLight)}</span>`,
      `<span class="tag tag-makeup">Gloss bibir: ${lvl(f.gloss, 0.2, 0.45)} (${pct(f.gloss)})</span>`,
      `<span class="tag tag-makeup">Smoky eye: ${lvl(f.smoke, 0.2, 0.45)} (${pct(f.smoke)})</span>`,
      `<span class="tag tag-makeup">Shimmer mata: ${lvl(f.shimmer, 0.2, 0.45)} (${pct(f.shimmer)})</span>`,
      `<span class="tag tag-makeup">Blush: ${lvl(f.blush, 0.2, 0.45)} (${pct(f.blush)})</span>`,
      `<span class="tag tag-makeup">Nuansa: ${f.warmth >= 0.55 ? 'hangat' : (f.warmth <= 0.45 ? 'dingin' : 'netral')} (${pct(f.warmth)})</span>`,
      `<span class="tag tag-makeup">Alis: ${lvl(f.brow, 0.25, 0.5)} (${pct(f.brow)})</span>`,
      `<span class="tag tag-makeup">Wajah: terang ${pct(f.brightness)} · kontras ${pct(f.contrast)}</span>`
    ];
    const cands = (m.styleCandidates && m.styleCandidates.length)
      ? `<div class="attr-sub" style="margin:8px 0 0">Tiga kandidat gaya teratas: ${m.styleCandidates.map((c) => esc(L.makeupStyle[c.style] || c.style) + ' (' + Math.round(c.score * 100) + '%)').join(' · ')}</div>`
      : '';
    return `<div class="attr-block">
      <div class="attr-label">Ciri makeup terdeteksi (17 gaya makeup didukung)</div>
      <div class="suit-tags">${chips.join('')}</div>
      ${cands}
    </div>`;
  }

  function viewReview() {
    const a = state.analysis;
    const conf = (v) => badge(`Keyakinan AI ${Math.round(v * 100)}%`, v >= 0.75 ? 'badge-green' : 'badge-amber', I.spark);
    let cards = '';
    const hp = state.hairProfile || blankProfile();
    const effG = effectiveGender();
    const effL = effectiveHairLength();
    const pct = (v) => Math.round((Number(v) || 0) * 100) + '%';
    const srcLabel = (s) => s === 'manual' ? 'dikoreksi manual' : s === 'mobilenet+heuristik' ? 'MobileNet + heuristik' : s === 'heuristik' ? 'heuristik piksel' : s === 'piksel+BlazeFace' ? 'piksel + BlazeFace' : s === 'default' ? 'default (tidak ada sinyal kuat)' : (s || 'otomatis');
    const genderBtns = [['female', 'Wanita'], ['male', 'Pria']].map(([v, label]) => `<button type="button" class="filter-chip ${effG === v ? 'active' : ''}" data-action="set-profile" data-key="gender" data-value="${v}" aria-pressed="${effG === v}">${esc(label)}</button>`).join('');
    const lenBtns = [['short', 'Short'], ['medium', 'Medium'], ['long', 'Long']].map(([v, label]) => `<button type="button" class="filter-chip ${effL === v ? 'active' : ''}" data-action="set-profile" data-key="hairLength" data-value="${v}" aria-pressed="${effL === v}">${esc(label)}</button>`).join('');
    cards += `<div class="card attr-card" id="profileCard">
      <div class="attr-head"><h3>${I.spark} Profil Rambut Terdeteksi Otomatis</h3>${badge('Gender ' + pct(hp.genderConfidence) + ' · Panjang ' + pct(hp.hairLengthConfidence), 'badge-blue', I.spark)}</div>
      <p class="attr-sub">Anda tidak perlu memilih Wanita/Pria: gender dan panjang rambut dibaca otomatis dari foto. <b>Aturan ketat:</b> pengguna pria hanya menerima (dan di-try-on dengan) hairstyle pria; rambut panjang tidak diubah menjadi pendek dan rambut pendek tidak diubah menjadi panjang. Koreksi manual di sini akan dipakai untuk rekomendasi dan try-on.</p>
      <div class="attr-block">
        <div class="attr-label">Gender — sumber: ${esc(srcLabel(hp.genderSource))}</div>
        <div class="filter-row" role="group" aria-label="Koreksi gender">${genderBtns}</div>
      </div>
      <div class="attr-block">
        <div class="attr-label">Panjang rambut saat ini — sumber: ${esc(srcLabel(hp.hairLengthSource))}${state.prefs.hairLength ? ' · preferensi Hair Length di halaman Personalize sedang aktif (' + esc(L.hairLength[state.prefs.hairLength] || state.prefs.hairLength) + ')' : ''}</div>
        <div class="filter-row" role="group" aria-label="Koreksi panjang rambut">${lenBtns}</div>
      </div>
      ${(hp.signals && hp.signals.length) ? `<div class="attr-sub" style="margin-top:6px">Sinyal: ${hp.signals.map((s) => esc(s)).join(' · ')}${hp.faces ? ' · ' + hp.faces + ' wajah terdeteksi BlazeFace' : ''}</div>` : (hp.faces ? `<div class="attr-sub" style="margin-top:6px">${hp.faces} wajah terdeteksi BlazeFace</div>` : '')}
    </div>`;
    if (a.outfit) {
      const o = a.outfit;
      const maleOutfit = effG === 'male';
      const styleMap = maleOutfit ? (L.outfitStyleMale || {}) : L.outfitStyle;
      const styleCount = Object.keys(styleMap).length;
      cards += `<div class="card attr-card">
        <div class="attr-head"><h3>${I.shirt} Analisis Outfit</h3>${conf(o.confidence)}</div>
        <p class="attr-sub">Warna dominan dan gaya berpakaian yang terbaca dari foto. Klik warna untuk mengubahnya.${maleOutfit ? ' <b>Taksonomi outfit pria (8 gaya)</b> dipakai—terpisah dari 21 gaya outfit wanita.' : ''}</p>
        ${o.ai
          ? `<p class="attr-ai">${I.spark}<span><strong>Model AI:</strong> ${esc(aiDescription(o.ai))}. Gaya outfit ${o.styleSource === 'profile+mobilenet' ? 'digabung dari profil warna outfit (65%) + label pakaian MobileNet (35%)' : 'ditentukan dari profil warna outfit (tidak ada label pakaian MobileNet yang kuat)'}.</span></p>`
          : (o.aiUnavailable ? `<p class="attr-ai attr-ai-warn">${I.warn}<span><strong>Model AI tidak aktif:</strong> ${esc(o.aiUnavailable)}. Analisis memakai profil warna outfit cadangan — jalankan lewat <code>http://localhost</code> agar model TensorFlow.js (MobileNet &amp; BlazeFace) aktif.</span></p>` : '')}
        ${outfitFeatureChips(o)}
        <div class="attr-block">
          <div class="attr-label">Warna dominan</div>
          <div class="color-chips">
            ${o.colors.map((c, i) => colorChip(c.hex, c.name, c.palette, 'outfit', i, o.colors.length > 1)).join('')}
            <button type="button" class="btn btn-soft btn-sm" data-action="add-color" data-factor="outfit">+ Tambah warna</button>
          </div>
        </div>
        <div class="attr-block">
          <div class="attr-label">Gaya outfit / aesthetic (${styleCount} gaya ${maleOutfit ? 'pria' : 'wanita'})</div>
          <select class="select" data-change="outfit-style" aria-label="Gaya outfit">
            ${Object.keys(styleMap).map((k) => `<option value="${k}" ${o.style === k ? 'selected' : ''}>${esc(styleMap[k])}</option>`).join('')}
          </select>
        </div>
        <div class="attr-block">
          <div class="attr-label">Jenis potongan outfit (opsional — menaikkan akurasi +8 poin untuk gaya yang cocok)</div>
          <select class="select" data-change="outfit-item" aria-label="Jenis potongan outfit">
            <option value="" ${!o.item ? 'selected' : ''}>— Tidak yakin / lewati —</option>
            ${Object.keys(L.outfitItem).map((k) => `<option value="${k}" ${o.item === k ? 'selected' : ''}>${esc(L.outfitItem[k])}</option>`).join('')}
          </select>
        </div>
      </div>`;
    }
    if (a.makeup && effG !== 'male') {
      const m = a.makeup;
      cards += `<div class="card attr-card">
        <div class="attr-head"><h3>${I.brush} Analisis Makeup</h3>${conf(m.confidence)}</div>
        <p class="attr-sub">Gaya makeup dan warna bibir yang terbaca dari foto. Klik warna untuk mengubahnya.</p>
        ${m.ai
          ? `<p class="attr-ai">${I.spark}<span><strong>Model AI:</strong> ${esc(aiDescription(m.ai))}. ${m.ai.faces > 0 ? 'Wajah terdeteksi BlazeFace sehingga analisis makeup dijalankan pada area wajah.' : 'BlazeFace tidak mendeteksi wajah — keyakinan analisis diturunkan.'}</span></p>`
          : (m.aiUnavailable ? `<p class="attr-ai attr-ai-warn">${I.warn}<span><strong>Model AI tidak aktif:</strong> ${esc(m.aiUnavailable)}. Analisis memakai heuristik piksel cadangan.</span></p>` : '')}
        ${makeupFeatureChips(m)}
        <div class="attr-block">
          <div class="attr-label">Gaya makeup</div>
          <select class="select" data-change="makeup-style" aria-label="Gaya makeup">
            ${Object.keys(L.makeupStyle).map((k) => `<option value="${k}" ${m.style === k ? 'selected' : ''}>${esc(L.makeupStyle[k])}</option>`).join('')}
          </select>
        </div>
        <div class="attr-block">
          <div class="attr-label">Warna bibir / lipstik</div>
          <div class="color-chips">
            <span class="color-chip"><input type="color" value="${esc(m.lipColor.hex)}" data-change="lip-color" aria-label="Ubah warna bibir"><span>${esc(m.lipColor.name)}</span><small>${esc(L.palette[m.lipColor.palette] || m.lipColor.palette)}</small></span>
          </div>
        </div>
        <div class="attr-block">
          <div class="attr-label">Warna dominan lain</div>
          <div class="color-chips">
            ${m.colors.slice(1).map((c, i) => colorChip(c.hex, c.name, c.palette, 'makeup', i + 1, true)).join('') || '<span style="color:var(--muted);font-size:.87rem">Tidak ada warna dominan lain yang signifikan.</span>'}
            <button type="button" class="btn btn-soft btn-sm" data-action="add-color" data-factor="makeup">+ Tambah warna</button>
          </div>
        </div>
      </div>`;
    }
    return `<div class="container view">
      <div class="flow-head">
        <div>
          <span class="kicker">Opsional · Koreksi Hasil Analisis AI</span>
          <h1>Perbaiki hasil analisis AI</h1>
          <p>AI telah membaca elemen visual pada foto Anda. Jika ada yang kurang tepat—misalnya karena foto kurang jelas—perbaiki di sini, lalu rekomendasi akan dihitung ulang.</p>
        </div>
        <div>${badge(L.analysis[state.analysisType].title, 'badge-blue', I.spark)}</div>
      </div>
      ${stepsBar(2)}
      <div class="review-grid">${cards}</div>
      <div class="tips-box" style="margin-top:20px">
        <strong>${I.info} Pengaruh koreksi Anda</strong>
        Nilai yang Anda ubah akan menggantikan hasil pembacaan AI dan dipakai untuk menghitung ulang skor kecocokan. Perubahan tidak memerlukan unggah ulang foto.
      </div>
      <div class="action-bar">
        <a class="link-back" href="#/upload">${I.arrowLeft} Kembali ke foto</a>
        <div class="right">
          <a class="btn btn-outline" href="#/personalize">Ubah preferensi</a>
          <button class="btn btn-primary btn-lg" data-action="apply-review">Apply Changes &amp; Lihat Rekomendasi ${I.arrowRight}</button>
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Results ================= */
  function prefChips() {
    const p = state.prefs || {};
    const hp = state.hairProfile || {};
    const chips = [badge(L.analysis[state.analysisType].title, 'badge-blue', I.spark)];
    const effL = effectiveHairLength();
    const corrected = hp.genderSource === 'manual' || hp.hairLengthSource === 'manual' || p.hairLength;
    chips.push(badge('Profil: ' + (effectiveGender() === 'male' ? 'Pria' : 'Wanita') + (effL && L.hairLength[effL] ? ' · Rambut ' + L.hairLength[effL] : '') + (corrected ? ' (dikoreksi)' : ' (terdeteksi otomatis)'), 'badge-soft', I.spark));
    let prefCount = 0;
    const hair = [p.hairType && L.hairType[p.hairType], p.hairLength && L.hairLength[p.hairLength]].filter(Boolean);
    if (hair.length) { chips.push(badge('Hair: ' + hair.join(' · '), 'badge-soft')); prefCount++; }
    if (p.occasion) { chips.push(badge('Occasion: ' + L.occasion[p.occasion], 'badge-soft')); prefCount++; }
    if (p.stylePreference) { chips.push(badge('Style: ' + L.stylePreference[p.stylePreference], 'badge-soft')); prefCount++; }
    if (!prefCount) chips.push(badge('Tanpa preferensi tambahan', 'badge-soft', I.info));
    return chips.join('');
  }

  function recCard(item, index) {
    const h = hsById[item.hairstyleId];
    if (!h) return '';
    const dev = devById[h.deviceId];
    const saved = isFav(h.id);
    const fb = state.feedback[h.id];
    return `<article class="card rec-card" data-rec="${h.id}">
      <div class="rec-media">
        <img src="${Art.hairURI(h.id)}" alt="Foto referensi gaya rambut ${esc(h.name)}">
        <span class="rank-pill">Recommendation ${index + 1}</span>
        ${item.closest ? `<span class="badge badge-amber closest-tag">${I.warn} Alternatif Terdekat</span>` : ''}
        <span class="score-pill">${I.star} <b>${item.score}%</b> cocok</span>
      </div>
      <div class="rec-body">
        <h3>${esc(h.name)}</h3>
        <p class="rec-tagline">${esc(h.tagline)}</p>
        <div class="rec-meta">${badge(dev.name, 'badge-blue', I.wand)}${badge(h.difficulty, 'badge-soft')}${badge(h.durationMinutes + ' menit', 'badge-soft', I.clock)}</div>
        <ul class="reason-list">${item.reasons.map((r) => `<li>${I.check}<span>${esc(r)}</span></li>`).join('')}</ul>
        <div class="rec-tryon"><button class="btn btn-tryon" data-action="tryon" data-id="${h.id}">${I.wand} Try On — Coba di Foto Saya</button></div>
        <div class="rec-actions">
          <button class="btn btn-dark" data-action="view-details" data-id="${h.id}">View Details ${I.arrowRight}</button>
          <button class="btn ${saved ? 'btn-soft' : 'btn-outline'}" data-action="toggle-fav" data-id="${h.id}" aria-pressed="${saved}">${I.heart} ${saved ? 'Saved' : 'Save Style'}</button>
        </div>
        <div class="feedback-row">
          <span>Apakah rekomendasi ini cocok?</span><span class="spacer"></span>
          <button class="btn-icon ${fb === 'up' ? 'active' : ''}" data-action="feedback" data-vote="up" data-id="${h.id}" aria-label="Cocok" title="Cocok">${I.thumbUp}</button>
          <button class="btn-icon ${fb === 'down' ? 'active-down' : ''}" data-action="feedback" data-vote="down" data-id="${h.id}" aria-label="Tidak cocok" title="Tidak cocok">${I.thumbDown}</button>
        </div>
      </div>
    </article>`;
  }

  function viewResults() {
    const rec = state.recommendations;
    const items = rec.items || [];
    return `<div class="container view">
      <div class="result-head">
        <div>
          <span class="kicker">Hairstyle Recommendation</span>
          <h1>Tiga rekomendasi untuk Anda</h1>
          <div class="summary-chips">${prefChips()}</div>
        </div>
        <div>${badge(items.length + ' rekomendasi', 'badge-dark', I.spark)}</div>
      </div>
      ${stepsBar(2)}
      ${rec.closestMode ? `<div class="note-banner" role="status">${I.warn}<div><strong>Alternatif terdekat</strong>${esc(rec.note)}</div></div>` : ''}
      <div class="grid-3 rec-list">
        ${items.map((it, i) => recCard(it, i)).join('') || '<p>Belum ada rekomendasi.</p>'}
      </div>
      <p class="rec-footnote">Skor kecocokan dihitung dari bobot outfit/makeup serta preferensi opsional (hair type, hair length, occasion, style preference). Profil pria/wanita dan panjang rambut dideteksi otomatis dan berlaku ketat: pria hanya menerima hairstyle pria, rambut panjang tetap panjang dan rambut pendek tetap pendek. Hasil akhir berupa perubahan rambut di foto Anda sesuai rekomendasi teratas langsung disiapkan otomatis — tanpa klik tambahan. Hasil AI realistis dibuat lewat AI editor gambar (Gemini/OpenAI/OpenRouter) memakai API key Anda sendiri; tanpa API key Anda dapat menyalin prompt ke Gemini/ChatGPT.</p>
      <div class="panel card" style="margin-top:22px">
        <div class="action-bar" style="margin-top:0">
          <a class="link-back" href="#/review">${I.arrowLeft} Koreksi hasil analisis</a>
          <div class="right">
            <a class="btn btn-outline" href="#/personalize">${I.layers} Ubah preferensi</a>
            <button class="btn btn-outline" data-action="go-home">${I.home} Back to Home</button>
            <button class="btn btn-primary" data-action="try-another">${I.refresh} Try Another Style</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Katalog Hairstyle ================= */
  function suitTags(h) {
    return `<div class="suit-grid">
      <div><span class="suit-label">Untuk</span><div class="suit-tags"><span class="tag tag-gender">${esc((L.gender && L.gender[h.gender]) || 'Wanita')}</span></div></div>
      <div><span class="suit-label">Cocok dengan outfit${h.gender === 'male' ? ' pria' : ''}</span><div class="suit-tags">${h.outfitStyles.map((k) => `<span class="tag tag-outfit">${esc(outfitLabel(k))}</span>`).join('')}</div></div>
      ${(h.makeupStyles && h.makeupStyles.length) ? `<div><span class="suit-label">Cocok dengan makeup</span><div class="suit-tags">${h.makeupStyles.map((k) => `<span class="tag tag-makeup">${esc(L.makeupStyle[k])}</span>`).join('')}</div></div>` : ''}
      <div><span class="suit-label">Acara</span><div class="suit-tags">${h.occasions.map((k) => `<span class="tag tag-occ">${esc(L.occasion[k])}</span>`).join('')}</div></div>
      <div><span class="suit-label">Jenis &amp; panjang rambut</span><div class="suit-tags">${h.hairTypes.map((k) => `<span class="tag">${esc(L.hairType[k])}</span>`).join('')}${h.hairLengths.map((k) => `<span class="tag">${esc(L.hairLength[k])}</span>`).join('')}</div></div>
      <div><span class="suit-label">Preferensi gaya</span><div class="suit-tags">${h.stylePrefs.map((k) => `<span class="tag">${esc(L.stylePreference[k])}</span>`).join('')}</div></div>
    </div>`;
  }

  function viewCatalog() {
    const f = state.catalogFilter || '';
    const g = state.catalogGender || '';
    const list = HS.filter((h) => (!g || (h.gender || 'female') === g) && (!f || h.occasions.includes(f)));
    const occChips = [['', 'Semua']].concat(Object.keys(L.occasion).map((k) => [k, L.occasion[k]]));
    const genderChips = [['', 'Semua'], ['female', 'Wanita'], ['male', 'Pria']];
    return `<div class="container view">
      <div class="flow-head">
        <div>
          <span class="kicker">Katalog Hairstyle</span>
          <h1>${HS.length} gaya rambut &amp; apa yang cocok untuknya</h1>
          <p>Setiap gaya dilengkapi gambar, karakter rambut yang cocok, suasana outfit, gaya makeup, dan acara yang paling pas. Pilih salah satu untuk melihat detail, produk Dyson, dan tutorialnya.</p>
        </div>
        <a class="btn btn-primary" href="#/style" data-track="get_started">Coba dengan foto Anda ${I.arrowRight}</a>
      </div>
      <div class="filter-row" role="group" aria-label="Filter katalog berdasarkan gender">
        ${genderChips.map(([k, label]) => `<button type="button" class="filter-chip ${g === k ? 'active' : ''}" data-action="filter-gender" data-filter="${k}" aria-pressed="${g === k}">${esc(label)}</button>`).join('')}
        <span class="filter-count" style="margin-left:auto">${list.length} gaya</span>
      </div>
      <div class="filter-row" role="group" aria-label="Filter katalog berdasarkan acara">
        ${occChips.map(([k, label]) => `<button type="button" class="filter-chip ${f === k ? 'active' : ''}" data-action="filter-catalog" data-filter="${k}" aria-pressed="${f === k}">${esc(label)}</button>`).join('')}
      </div>
      <div class="catalog-grid">
        ${list.map((h) => {
          const dev = devById[h.deviceId];
          return `<article class="card catalog-card">
            <a class="catalog-media" href="#/hairstyle/${h.id}" aria-label="Lihat detail ${esc(h.name)}"><img src="${Art.hairURI(h.id)}" alt="Foto referensi gaya rambut ${esc(h.name)}"></a>
            <div class="catalog-body">
              <h3><a href="#/hairstyle/${h.id}" style="color:inherit;text-decoration:none">${esc(h.name)}</a></h3>
              <p class="catalog-tag">${esc(h.tagline)}</p>
              ${suitTags(h)}
              <div class="catalog-foot">
                ${badge(dev.name, 'badge-blue', I.wand)}${badge(h.difficulty + ' · ' + h.durationMinutes + ' mnt', 'badge-soft', I.clock)}
                <a class="btn btn-soft btn-sm" href="#/hairstyle/${h.id}" style="margin-left:auto">Detail ${I.arrowRight}</a>
              </div>
            </div>
          </article>`;
        }).join('') || '<p>Belum ada gaya untuk filter ini.</p>'}
      </div>
      <p class="rec-footnote">Label "Cocok dengan outfit / makeup" menunjukkan suasana gaya yang paling sesuai menurut katalog. Untuk foto Anda, rekomendasi dihitung dari hasil analisis outfit/makeup, profil gender &amp; panjang rambut yang dideteksi otomatis dari foto, dan preferensi opsional. Gaya <b>Pria</b> dan <b>Wanita</b> tidak pernah dicampur: pengguna pria hanya menerima hairstyle pria dan pengguna wanita hanya menerima hairstyle wanita (koreksi profil tersedia di halaman Koreksi Hasil Analisis AI). Filter di atas hanya untuk menjelajah katalog. Foto referensi hairstyle wanita: vocabineer.com &amp; 3 lembar referensi pengguna; foto hairstyle pria: 30 Men's Hairstyle Ideas (referensi pengguna).</p>
    </div>`;
  }

  /* ================= View: Hairstyle Details ================= */
  function recItemFor(id) {
    const rec = state.recommendations;
    if (!rec || !rec.items) return null;
    return rec.items.find((it) => it.hairstyleId === id) || null;
  }

  function viewDetails(id) {
    const h = hsById[id];
    state.currentHairstyle = id; persist();
    track('view_details', { id });
    const item = recItemFor(id);
    const dev = devById[h.deviceId];
    const reasons = item && item.reasons && item.reasons.length ? item.reasons : [h.highlight, 'Gaya ini dapat disesuaikan dengan berbagai outfit dan makeup favorit Anda.'];
    const saved = isFav(h.id);
    return `<div class="container view">
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="#/home">Home</a>${I.chevronRight}<a href="#/catalog">Katalog</a>${I.chevronRight}${state.recommendations ? `<button data-action="go-results">Rekomendasi</button>${I.chevronRight}` : ''}<span>Detail Hairstyle</span>
      </nav>
      <div class="detail-layout">
        <div class="detail-media">
          <img src="${Art.hairURI(h.id)}" alt="Foto referensi gaya rambut ${esc(h.name)}">
          <div class="media-foot">
            ${item ? `<span class="score-pill">${I.star} <b>${item.score}%</b> cocok</span>` : ''}
            ${item && item.closest ? badge('Alternatif Terdekat', 'badge-amber', I.warn) : ''}
          </div>
        </div>
        <div class="detail-main">
          <span class="kicker">Hairstyle Details</span>
          <h1>${esc(h.name)}</h1>
          <p class="tagline">${esc(h.tagline)}</p>
          <div class="rec-meta">${badge(h.difficulty, 'badge-soft')}${badge('± ' + h.durationMinutes + ' menit', 'badge-soft', I.clock)}${badge('Cocok untuk ' + h.occasions.map((o) => L.occasion[o]).join(', '), 'badge-blue', I.happy)}</div>
          <p style="margin-top:18px">${esc(h.description)}</p>

          <div class="detail-section">
            <h2>${I.layers} Cocok untuk</h2>
            ${suitTags(h)}
          </div>

          <div class="detail-section">
            <h2>${I.spark} Mengapa cocok untuk Anda</h2>
            <ul class="why-list">${reasons.map((r) => `<li>${I.check}<span>${esc(r)}</span></li>`).join('')}</ul>
          </div>

          <div class="detail-section">
            <h2>${I.wand} Produk Dyson yang Direkomendasikan</h2>
            <div class="card device-card">
              <img src="${Art.deviceURI(dev.id)}" alt="${esc(dev.name)}">
              <div>
                <h4>${esc(dev.name)}</h4>
                <div class="dev-tag">${esc(dev.tagline)}</div>
                <p>${esc(dev.description)}</p>
                <a class="btn btn-soft btn-sm" href="${esc(dev.productUrl)}" target="_blank" rel="noopener" data-track="view_product" style="margin-top:10px">View Dyson Product ${I.external}</a>
                ${h.accessoryIds && h.accessoryIds.length ? `<div style="margin-top:8px;font-size:.84rem;color:var(--muted)">Aksesori: ${h.accessoryIds.map((a) => esc((accById[a] || {}).name || '')).join(', ')}</div>` : ''}
              </div>
            </div>
          </div>

          <div class="detail-actions">
            <button class="btn btn-primary btn-lg" data-action="view-tutorial" data-id="${h.id}">View Styling Tutorial ${I.arrowRight}</button>
            <button class="btn btn-tryon btn-lg" data-action="tryon" data-id="${h.id}">${I.wand} Try On — Coba di Foto Saya</button>
            <button class="btn ${saved ? 'btn-soft' : 'btn-outline'} btn-lg" data-action="toggle-fav" data-id="${h.id}" aria-pressed="${saved}">${I.heart} ${saved ? 'Saved' : 'Save Style'}</button>
          </div>
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Dyson Styling Tutorial ================= */
  function viewTutorial(id) {
    const h = hsById[id];
    state.currentHairstyle = id; persist();
    track('view_tutorial', { id });
    const dev = devById[h.deviceId];
    const accs = (h.accessoryIds || []).map((a) => accById[a]).filter(Boolean);
    const saved = isFav(h.id);
    return `<div class="container view">
      <nav class="crumbs" aria-label="Breadcrumb">
        ${state.recommendations ? `<button data-action="go-results">Rekomendasi</button>${I.chevronRight}` : `<a href="#/home">Home</a>${I.chevronRight}`}
        <button data-action="view-details" data-id="${h.id}">Detail Hairstyle</button>${I.chevronRight}<span>Styling Tutorial</span>
      </nav>
      <div class="card tut-hero">
        <img src="${Art.hairURI(h.id)}" alt="Foto referensi ${esc(h.name)}">
        <div>
          <span class="kicker">Dyson Styling Tutorial</span>
          <h1>Cara membuat ${esc(h.name)}</h1>
          <p>${esc(h.tagline)}</p>
          <div class="rec-meta" style="margin-top:10px">${badge(h.difficulty, 'badge-soft')}${badge('± ' + h.durationMinutes + ' menit', 'badge-soft', I.clock)}${badge(dev.name, 'badge-blue', I.wand)}</div>
        </div>
      </div>

      <div class="tut-grid">
        <div>
          <div class="panel card">
            <div class="panel-title">${I.wand}<h2>Produk Dyson</h2></div>
            <p class="panel-sub">Alat utama yang direkomendasikan untuk menghasilkan gaya ini.</p>
            <div class="card device-card" style="box-shadow:none;background:#fafbfe">
              <img src="${Art.deviceURI(dev.id)}" alt="${esc(dev.name)}">
              <div>
                <h4>${esc(dev.name)}</h4>
                <div class="dev-tag">${esc(dev.tagline)}</div>
                <p>${esc(dev.description)}</p>
              </div>
            </div>
            <a class="btn btn-primary" style="margin-top:16px;width:100%" href="${esc(dev.productUrl)}" target="_blank" rel="noopener" data-track="view_product">View Dyson Product ${I.external}</a>
          </div>

          <div class="panel card">
            <div class="panel-title">${I.layers}<h2>Aksesori yang Dibutuhkan</h2></div>
            <p class="panel-sub">${accs.length ? 'Siapkan aksesori berikut sebelum mulai menata.' : 'Tidak ada aksesori khusus yang dibutuhkan.'}</p>
            ${accs.length ? `<ul class="acc-list">${accs.map((a) => `<li><span class="acc-ico">${a.deviceId ? I.wand : I.layers}</span><div><strong>${esc(a.name)}</strong><small>${esc(a.note)}</small></div></li>`).join('')}</ul>` : ''}
          </div>
        </div>

        <div>
          <div class="panel card">
            <div class="panel-title">${I.play}<h2>Langkah Styling</h2></div>
            <p class="panel-sub">Ikuti langkah berikut secara berurutan. Perkiraan total waktu: ± ${h.durationMinutes} menit.</p>
            <ol class="timeline">
              ${h.steps.map((s, i) => `<li><span class="tl-num">${i + 1}</span><div class="tl-body"><strong>Langkah ${i + 1}</strong><p>${esc(s)}</p></div></li>`).join('')}
            </ol>
          </div>

          <div class="panel card">
            <div class="panel-title">${I.star}<h2>Tips</h2></div>
            <p class="panel-sub">Agar hasil styling lebih maksimal dan tahan lama.</p>
            <ul class="tips-list">${h.tips.map((t) => `<li>${I.star}<span>${esc(t)}</span></li>`).join('')}</ul>
          </div>

          <div class="disclaimer">${I.shieldSmall}<span>Rekomendasi produk bersifat saran dan hasil dapat berbeda tergantung kondisi rambut serta teknik penataan. Panduan ini bukan pengganti buku petunjuk resmi produk Dyson.</span></div>
        </div>
      </div>

      <div class="action-bar">
        <button class="link-back" data-action="view-details" data-id="${h.id}">${I.arrowLeft} Kembali ke detail</button>
        <div class="right">
          <button class="btn ${saved ? 'btn-soft' : 'btn-outline'}" data-action="toggle-fav" data-id="${h.id}" aria-pressed="${saved}">${I.heart} ${saved ? 'Saved' : 'Save Style'}</button>
          <a class="btn btn-primary" href="#/finish">Selesai ${I.arrowRight}</a>
        </div>
      </div>
    </div>`;
  }

  /* ================= View: Favorites ================= */
  function viewFavorites() {
    const favs = getFavs();
    track('favorites_view');
    if (!favs.length) {
      return `<div class="container view">
        <div class="flow-head"><div><span class="kicker">My Favorites</span><h1>Gaya rambut favorit Anda</h1><p>Simpan rekomendasi yang Anda sukai agar mudah dibuka kembali.</p></div></div>
        <div class="card empty-state">
          <div class="es-ico">${I.heart}</div>
          <h2>Belum ada gaya favorit</h2>
          <p>Tekan <strong>Save Style</strong> pada halaman rekomendasi, detail, atau tutorial untuk menyimpannya di sini.</p>
          <a class="btn btn-primary" href="#/style" data-track="get_started">Get Started ${I.arrowRight}</a>
        </div>
      </div>`;
    }
    return `<div class="container view">
      <div class="flow-head">
        <div><span class="kicker">My Favorites</span><h1>Gaya rambut favorit Anda</h1><p>${favs.length} gaya tersimpan di browser perangkat ini.</p></div>
        <button class="btn btn-danger-soft btn-sm" data-action="clear-favs">${I.trash} Hapus semua</button>
      </div>
      <div class="fav-list">
        ${favs.map((f) => {
          const h = hsById[f.hairstyle_id];
          const img = h ? Art.hairURI(h.id) : f.image_url;
          return `<div class="card fav-row">
            <img src="${img}" alt="Foto referensi ${esc(f.name)}">
            <div class="fav-info">
              <h3>${esc(f.name)}</h3>
              <p>${esc(h ? h.tagline : '')}</p>
              <div class="rec-meta">${(f.devices || []).map((d) => badge(d.name, 'badge-blue', I.wand)).join('')}${badge('Disimpan ' + fmtDate(f.saved_at), 'badge-soft', I.clock)}</div>
              <div class="fav-actions" style="margin-top:12px">
                ${h ? `<button class="btn btn-dark btn-sm" data-action="view-details" data-id="${f.hairstyle_id}">View Details ${I.arrowRight}</button>
                <button class="btn btn-outline btn-sm" data-action="view-tutorial" data-id="${f.hairstyle_id}">${I.play} View Styling Tutorial</button>` : ''}
                <button class="btn btn-danger-soft btn-sm" data-action="remove-fav" data-id="${esc(f.hairstyle_id)}">${I.trash} Hapus</button>
              </div>
            </div>
          </div>`;
        }).join('')}
      </div>
      <p class="rec-footnote">Favorit tersimpan di browser ini (localStorage) dan tidak memuat foto atau data pribadi Anda.</p>
    </div>`;
  }

  /* ================= View: Finish ================= */
  function viewFinish() {
    track('finish_view');
    const cur = state.currentHairstyle ? hsById[state.currentHairstyle] : null;
    const saved = cur ? isFav(cur.id) : false;
    const favs = getFavs();
    return `<div class="container view finish-wrap">
      <div class="finish-hero">
        <div class="finish-check">${I.check}</div>
        <span class="kicker">Finish</span>
        <h1>Analisis selesai!</h1>
        <p>${cur ? `Gaya ${esc(cur.name)} siap Anda coba. Simpan ke favorit atau mulai analisis dengan foto dan preferensi berbeda.` : 'Simpan gaya favorit Anda atau mulai analisis baru dengan foto dan preferensi berbeda.'}</p>
      </div>
      <div class="finish-grid">
        <button class="finish-card" data-action="${cur ? 'toggle-fav' : 'go-favorites'}" data-id="${cur ? cur.id : ''}">
          <span class="fi ico-outfit">${I.heart}</span>
          <h3>${saved ? 'Tersimpan di Favorit' : 'Save Style'}</h3>
          <p>${cur ? (saved ? `${esc(cur.name)} sudah ada di daftar favorit Anda. Klik untuk menghapus.` : `Simpan ${esc(cur.name)} beserta produk Dyson dan panduan styling ke favorit.`) : 'Buka daftar favorit yang tersimpan di browser ini.'}</p>
          <span class="go">${saved ? 'Kelola favorit' : 'Simpan sekarang'} ${I.arrowRight}</span>
        </button>
        <button class="finish-card" data-action="try-another">
          <span class="fi ico-complete">${I.refresh}</span>
          <h3>Try Another Style</h3>
          <p>Ulangi analisis dengan jenis, foto, atau preferensi berbeda. Preferensi sebelumnya tetap terisi sebagai default.</p>
          <span class="go">Mulai analisis baru ${I.arrowRight}</span>
        </button>
        <a class="finish-card" href="#/home">
          <span class="fi ico-makeup">${I.home}</span>
          <h3>Back to Home</h3>
          <p>Kembali ke halaman utama untuk melihat informasi dan contoh rekomendasi lainnya.</p>
          <span class="go">Ke Homepage ${I.arrowRight}</span>
        </a>
      </div>
      ${favs.length ? `<div class="fav-mini">
        <h3>Favorit Anda (${favs.length})</h3>
        <div class="card" style="padding:8px 18px">
          ${favs.map((f) => `<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--line)">
            <img src="${hsById[f.hairstyle_id] ? Art.hairURI(f.hairstyle_id) : f.image_url}" alt="" style="width:42px;height:42px;border-radius:12px;object-fit:cover">
            <strong style="color:var(--navy);flex:1">${esc(f.name)}</strong>
            ${hsById[f.hairstyle_id] ? `<button class="btn btn-soft btn-sm" data-action="view-tutorial" data-id="${f.hairstyle_id}">Tutorial</button>` : ''}
          </div>`).join('')}
          <div style="padding:12px 0"><a href="#/favorites" style="font-weight:650;font-size:.9rem">Lihat semua favorit ${I.arrowRight}</a></div>
        </div>
      </div>` : ''}
    </div>`;
  }

  /* ================= Virtual Try-On (Edit Hairstyle dengan AI) ================= */
  function tryonPhoto() {
    const order = ['combined', 'makeup', 'outfit'];
    for (let i = 0; i < order.length; i++) {
      const u = uploads[order[i]];
      if (u && u.dataUrl) return { slot: order[i], url: u.dataUrl, name: u.name || 'foto.jpg', real: !!u.imageData };
    }
    return null;
  }

  function tryonPickHtml(activeId) {
    const rec = state.recommendations;
    if (!rec || !rec.items || rec.items.length < 2) return '';
    return `<div class="tryon-picks" role="group" aria-label="Pilih rekomendasi untuk dicoba">
      <span class="tryon-picks-label">${I.layers} Coba rekomendasi lain:</span>
      ${rec.items.map((it, i) => {
        const h = hsById[it.hairstyleId];
        if (!h) return '';
        return `<button type="button" class="filter-chip ${it.hairstyleId === activeId ? 'active' : ''}" data-action="tryon-pick" data-id="${h.id}">#${i + 1} ${esc(h.name)}</button>`;
      }).join('')}
    </div>`;
  }

  function tryonSettingsFromDom(s) {
    const sel = $('#tryonProvider');
    if (sel && TryOn.PROVIDERS[sel.value]) s.provider = sel.value;
    const inp = $('#tryonKey');
    if (inp) s.keys[s.provider] = inp.value.trim();
    return s;
  }

  function tryonDomKeyChanged(el) {
    const s = TryOn.getSettings();
    const sel = $('#tryonProvider');
    if (sel && TryOn.PROVIDERS[sel.value]) s.provider = sel.value;
    s.keys[s.provider] = el.value.trim();
    TryOn.saveSettings(s);
    const st = $('#tryonKeyState');
    if (st) {
      const has = !!el.value.trim();
      st.textContent = has ? 'API key tersimpan di browser ini' : 'API key belum diisi';
      st.className = 'tryon-key-state' + (has ? ' ok' : '');
    }
  }

  function copyText(text) {
    return new Promise((resolve) => {
      const fallback = () => {
        try {
          const ta = document.createElement('textarea');
          ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta); resolve(!!ok);
        } catch (e) { resolve(false); }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => resolve(true), fallback);
      } else fallback();
    });
  }

  function renderTryOn() {
    const root = $('#tryonModal');
    if (!root || !tryon || !TryOn) return;
    const h = hsById[tryon.id];
    if (!h) return;
    const s = TryOn.getSettings();
    const provider = TryOn.PROVIDERS[s.provider];
    const key = s.keys[s.provider] || '';
    const photo = tryonPhoto();
    const busy = !!tryon.busy;
    const res = tryon.result;
    const resUrl = res ? res.imageDataUrl : '';
    const busyLocal = busy && tryon.busyKind === 'local';
    const serverReady = !!(tryonServer && tryonServer.available);
    const canAI = !!key || serverReady;
    // Tanpa API key & tanpa server AI: pratinjau lokal 2D dinonaktifkan; arahkan ke jalur API key.
    const gate = !!photo && !canAI && !resUrl && !busy && !tryon.error;
    const openSettings = !!tryon.forceSettings || gate;
    // Saat hasil sudah jadi (tanpa error): modal hanya menampilkan gambar hasil (tanpa teks prompt).
    const resultOnly = !!resUrl && !busy && !tryon.error;
    root.innerHTML = `<div class="tryon-backdrop" data-action="tryon-close"></div>
      <div class="tryon-dialog${resultOnly ? ' result-only' : ''}" id="tryonDialog" role="dialog" aria-modal="true" aria-labelledby="tryonTitle" tabindex="-1">
        <div class="tryon-head">
          <div>
            <span class="kicker">Hasil Akhir · Virtual Try-On AI Image Edit</span>
            <h2 id="tryonTitle">Coba <em>${esc(h.name)}</em> di foto Anda</h2>
            <p>Hanya rambut yang diubah — wajah, makeup, kacamata, pakaian, pose, dan latar tetap sama. Profil: <b>${h.gender === 'male' ? 'Pria (hairstyle pria)' : 'Wanita (hairstyle wanita)'}</b> · rambut <b>${effectiveHairLength() && L.hairLength[effectiveHairLength()] ? esc(L.hairLength[effectiveHairLength()].toLowerCase()) + ' (panjang dipertahankan)' : 'panjang asli dipertahankan'}</b>.</p>
          </div>
          <button class="btn-icon tryon-close" type="button" data-action="tryon-close" aria-label="Tutup try-on">${I.x}</button>
        </div>
        ${photo ? `<div class="tryon-grid">
          <figure class="tryon-pane">
            <img src="${esc(photo.url)}" alt="Foto Anda">
            <figcaption>${I.upload} Foto Anda</figcaption>
          </figure>
          <figure class="tryon-pane${resUrl ? ' has-result' : ''}" id="tryonResultPane">
            ${resUrl ? `<img src="${esc(resUrl)}" alt="Hasil try-on gaya ${esc(h.name)}">` : `<div class="tryon-empty">${I.wand}<strong>Hasil AI tampil di sini</strong><span>${busy ? 'AI sedang mengubah rambut di foto Anda menjadi <b>' + esc(h.name) + '</b>.' : 'Tambahkan API key di <b>Pengaturan AI editor gambar</b> untuk mengubah rambut di foto Anda menjadi <b>' + esc(h.name) + '</b> dengan AI.'}</span></div>`}
            ${busy ? `<div class="tryon-busy"><span class="tryon-spinner"></span><strong>AI sedang mengedit rambut.</strong><span>biasanya 10-30 detik</span></div>` : ''}
            <figcaption>${I.spark} Hasil - ${esc(h.name)}${res ? ' · AI generatif' : ''}</figcaption>
          </figure>
        </div>` : `<div class="note-banner" role="status">${I.warn}<div><strong>Belum ada foto untuk diedit</strong>Virtual Try-On memakai foto yang Anda unggah di langkah Upload Photo. <a href="#/style" data-action="tryon-close"><b>Pilih gaya &amp; unggah foto</b></a> terlebih dahulu, lalu buka kembali gaya ini.</div></div>`}
        ${busy ? '' : `${photo ? `
        ${tryonPickHtml(h.id)}
        <div class="tryon-prompt">
          <div class="tryon-prompt-head"><label for="tryonPrompt">Prompt untuk AI editor gambar</label><button class="btn btn-soft btn-sm" type="button" data-action="tryon-copy">${I.copy} Salin Prompt</button></div>
          <textarea id="tryonPrompt" rows="4" readonly>${esc(tryon.prompt)}</textarea>
        </div>
        <details class="tryon-settings" id="tryonSettings"${openSettings ? ' open' : ''}>
          <summary>${I.lock} Pengaturan AI editor gambar <span class="tryon-key-state${key ? ' ok' : ''}" id="tryonKeyState">${key ? 'API key tersimpan di browser ini' : 'API key belum diisi'}</span></summary>
          <div class="tryon-settings-body">
            <label for="tryonProvider">Provider
              <select id="tryonProvider">${TryOn.PROVIDER_ORDER.map((k) => `<option value="${k}"${k === s.provider ? ' selected' : ''}>${esc(TryOn.PROVIDERS[k].label)}</option>`).join('')}</select>
            </label>
            <label for="tryonKey">API key ${esc(provider.label)}
              <input id="tryonKey" type="password" autocomplete="off" spellcheck="false" placeholder="${esc(provider.keyPlaceholder)}" value="${esc(key)}">
            </label>
            <label class="tryon-auto-toggle" for="tryonAuto"><input id="tryonAuto" type="checkbox"${s.auto !== false ? ' checked' : ''}> Ubah rambut di foto saya otomatis setiap kali rekomendasi muncul (tanpa klik tambahan)</label>
            <p class="tryon-hint">${esc(provider.note)} Dapatkan API key di <a href="${esc(provider.keyUrl)}" target="_blank" rel="noopener">${esc(provider.keyUrl.replace('https://', ''))}</a>. API key hanya disimpan di <em>localStorage</em> browser Anda dan tidak dikirim ke server Dyson AI StyleMatch.</p>
          </div>
        </details>` : ''}
        ${gate ? `<div class="tryon-gate" id="tryonGate" role="note">${I.wand}<div><strong>Hasil AI realistis membutuhkan API key</strong>Buka <b>Pengaturan AI editor gambar</b> di bawah, pilih provider (Gemini/OpenAI/OpenRouter), tempel API key Anda, lalu klik <b>Edit Rambut Sekarang</b>. Pratinjau lokal 2D dinonaktifkan karena hasilnya tidak realistis. Ingin tanpa API key? Gunakan <b>Salin Prompt &amp; Buka Gemini</b>.</div></div>` : ''}
        ${tryon.error ? `<div class="tryon-error" id="tryonError" role="alert">${I.warn}<span>${esc(tryon.error)}</span></div>` : ''}
        ${tryon.info ? `<div class="tryon-info" role="status">${I.check}<span>${esc(tryon.info)}</span></div>` : ''}
        <div class="tryon-actions">
          ${photo ? `<button class="btn btn-primary btn-lg" type="button" data-action="tryon-generate">${I.wand} ${canAI ? (res ? 'Edit Ulang' : 'Edit Rambut Sekarang') : 'Isi API Key untuk Edit Rambut'}</button>` : `<a class="btn btn-primary btn-lg" href="#/style" data-action="tryon-close">Get Started ${I.arrowRight}</a>`}
          ${resUrl ? `<button class="btn btn-dark btn-lg" type="button" data-action="tryon-download" data-kind="${res ? 'ai' : 'local'}">${I.download} Unduh Hasil</button>` : ''}
          ${photo ? `<button class="btn btn-outline btn-lg" type="button" data-action="tryon-manual" title="Salin prompt lalu buka editor AI favorit Anda untuk ditempeli bersama foto">${I.external} Salin Prompt &amp; Buka Gemini</button>` : ''}
        </div>
        <p class="tryon-note">${I.shield}<span>${serverReady && !key ? `<b>Server AI aktif:</b> foto Anda + foto referensi hairstyle + prompt dikirim melalui server aplikasi ke ${esc(tryonServer.provider || 'Gemini')} (API key tidak perlu diisi); wajah Anda tidak diubah. API key pribadi tetap opsional untuk memakai provider lain.` : `<b>Hasil AI realistis membutuhkan API key:</b> foto Anda + foto referensi hairstyle + prompt dikirim ke provider AI editor gambar yang Anda pilih (Gemini/OpenAI/OpenRouter) memakai API key Anda sendiri, tidak pernah ke server Dyson AI StyleMatch; wajah Anda tidak diubah. Tanpa API key, gunakan <b>Salin Prompt &amp; Buka Gemini</b> lalu tempel bersama foto Anda di Gemini/ChatGPT.`}</span></p>`}
        ${resultOnly ? `<div class="tryon-result-view" id="tryonResultView">
          <img class="tryon-result-img" src="${esc(resUrl)}" alt="Hasil try-on gaya ${esc(h.name)}">
          <button class="tryon-result-close" type="button" data-action="tryon-close" aria-label="Tutup hasil try-on">${I.x}</button>
          <div class="tryon-result-tools">
            <button class="btn btn-dark btn-lg" type="button" data-action="tryon-download" data-kind="${res ? 'ai' : 'local'}">${I.download} Unduh</button>
          </div>
        </div>` : ''}
      </div>`;
    if (tryon.forceError && $('#tryonError') && $('#tryonError').scrollIntoView) {
      try { $('#tryonError').scrollIntoView({ block: 'nearest' }); } catch (e) { /* ignore */ }
    }
  }

  async function openTryOn(id, opts) {
    opts = opts || {};
    let h = hsById[id];
    if (!h || !TryOn) return;
    // Cek apakah server menyediakan proxy AI (API key disimpan di server, pengguna tidak perlu API key).
    try { tryonServer = await TryOn.probeServer(); } catch (e) { tryonServer = { available: false }; }
    // ATURAN GENDER KETAT saat try-on: pria hanya boleh memakai hairstyle pria (dan wanita hanya hairstyle wanita).
    const g = effectiveGender();
    if ((h.gender || 'female') !== g) {
      const rec = state.recommendations;
      const alt = rec && rec.items && rec.items.map((it) => hsById[it.hairstyleId]).filter((x) => x && (x.gender || 'female') === g)[0];
      const msg = g === 'male'
        ? 'Profil Anda terdeteksi pria — try-on hanya memakai hairstyle pria, bukan rambut wanita.'
        : 'Profil Anda terdeteksi wanita — try-on hanya memakai hairstyle wanita.';
      if (opts.auto && alt) { h = alt; id = alt.id; }
      else { toast(msg + (alt ? '' : ' Koreksi profil di halaman Koreksi Hasil Analisis AI bila kurang tepat.'), 'warn'); if (!alt) return; h = alt; id = alt.id; }
    }
    if (cam) closeCamera();
    const lengthOpt = effectiveHairLength();
    tryon = {
      id: id, prompt: TryOn.buildPrompt(h, { hairLength: lengthOpt, gender: h.gender || g, referenceImage: true }),
      busy: false, busyKind: null, result: null, local: null, error: null, info: null, forceSettings: false, forceError: false, auto: !!opts.auto
    };
    track('tryon_open', { id: id, auto: !!opts.auto });
    const root = $('#tryonModal');
    if (!root) return;
    renderTryOn();
    root.classList.add('open');
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('tryon-open');
    const dlg = $('#tryonDialog');
    if (dlg) { try { dlg.focus(); } catch (e) { /* ignore */ } }
    const ts = TryOn.getSettings();
    const tkey = (ts.keys[ts.provider] || '').trim();
    if (!tkey && !(tryonServer && tryonServer.available)) {
      // Tanpa API key & tanpa server AI: pratinjau lokal 2D dinonaktifkan; modal menampilkan gerbang API key + pengaturan terbuka.
      renderTryOn();
    } else if (opts.auto && ts.auto !== false) {
      // Langsung ubah rambut di foto tanpa klik tambahan lewat AI generatif
      actions['tryon-generate']();
    }
  }

  /* Try-on otomatis untuk rekomendasi teratas setelah hasil analisis tampil (hanya untuk foto unggahan nyata).
     Tanpa API key: pratinjau lokal di browser. Dengan API key & mode otomatis: AI generatif. */
  async function maybeAutoTryon() {
    if (tryon) return;
    const rec = state.recommendations;
    if (!rec || !rec.items || !rec.items.length || !TryOn) return;
    const photo = tryonPhoto();
    if (!photo || !photo.real) return; // mode demo / tanpa foto unggahan tidak memicu API
    const s = TryOn.getSettings();
    if (s.auto === false) return;
    // Tanpa API key: coba cek server AI; bila tidak tersedia, jangan buka try-on otomatis
    // (pratinjau lokal 2D dinonaktifkan).
    if (!(s.keys[s.provider] || '').trim()) {
      try { tryonServer = await TryOn.probeServer(); } catch (e) { tryonServer = { available: false }; }
      if (!(tryonServer && tryonServer.available)) return;
    }
    const g = effectiveGender();
    const item = rec.items.filter((it) => { const h = hsById[it.hairstyleId]; return h && (h.gender || 'female') === g; })[0];
    if (!item) return;
    const sig = state.analysisType + '|' + rec.items.map((it) => it.hairstyleId + ':' + it.score).join(',') + '|' + g + '|' + effectiveHairLength() + '|' + (photo.name || '') + '|' + (photo.url || '').length;
    if (sig === lastAutoTryonSig) return;
    lastAutoTryonSig = sig;
    openTryOn(item.hairstyleId, { auto: true });
  }

  function closeTryOn() {
    tryon = null;
    const root = $('#tryonModal');
    if (root) { root.classList.remove('open'); root.setAttribute('aria-hidden', 'true'); root.innerHTML = ''; }
    document.body.classList.remove('tryon-open');
  }

  /* ================= View: Kebijakan Privasi ================= */
  function viewPrivacy() {
    return `<div class="container view">
      <div class="flow-head"><div><span class="kicker">Privasi</span><h1>Kebijakan Privasi</h1><p>Ringkasan bagaimana Dyson AI StyleMatch menangani foto dan data Anda.</p></div></div>
      <div class="card prose">
        <h2>Data yang diproses</h2>
        <ul>
          <li><strong>Foto</strong> — pada versi demo ini, foto Anda diproses langsung di browser (di perangkat Anda) untuk membaca warna dominan dan karakteristik gaya. Foto tidak diunggah atau dikirim ke server mana pun.</li>
          <li><strong>Kamera</strong> — bila Anda memilih <em>Ambil Foto dengan Kamera</em>, browser akan meminta izin kamera. Kamera hanya aktif selama jendela kamera terbuka, dan bingkai yang diambil diproses di browser Anda tanpa dikirim ke server. Izin dapat dicabut kapan saja melalui pengaturan situs di browser.</li>
          <li><strong>Preferensi</strong> — hair type, hair length, occasion, dan style preference disimpan sementara di sesi browser agar alur dapat dilanjutkan.</li>
          <li><strong>Favorit</strong> — nama gaya, gambar referensi, produk Dyson, dan panduan styling disimpan di <em>localStorage</em> browser ini tanpa data pribadi.</li>
          <li><strong>Statistik anonim</strong> — jumlah interaksi (mis. jumlah analisis, klik produk) disimpan lokal di browser untuk demo dashboard admin.</li>
          <li><strong>Virtual Try-On / Coba di Foto Saya (opsional)</strong> — <em>tanpa API key</em>, hasil akhir disusun sebagai pratinjau lokal langsung di browser Anda dengan kanvas (rambut dari foto referensi gaya dipindahkan ke foto Anda); tidak ada foto yang dikirim ke mana pun. <em>Dengan API key</em> milik Anda sendiri, foto beserta prompt dikirim ke penyedia AI editor gambar yang <em>Anda pilih</em> (Google Gemini, OpenAI, atau OpenRouter) hanya ketika try-on dijalankan. API key dan pilihan provider disimpan di <em>localStorage</em> browser ini. Mode <em>Salin Prompt</em> manual ke Gemini/ChatGPT tetap tersedia.</li>
          <li><strong>Validasi penutup rambut</strong> — deteksi penutup rambut (hijab/kerudung/topi) dijalankan di browser pada foto yang diunggah dan hanya dipakai untuk menilai kelayakan foto; hasilnya tidak dikirim ke mana pun.</li>
        </ul>
        <h2>Yang tidak kami lakukan</h2>
        <ul>
          <li>Tidak membuat akun dan tidak meminta nama, email, atau nomor telepon.</li>
          <li>Tidak menyimpan foto di penyimpanan favorit dan tidak mengirim foto ke server Dyson AI StyleMatch. Pada Virtual Try-On, foto hanya dikirim ke penyedia AI editor gambar pilihan Anda saat Anda sendiri menjalankannya dengan API key; tanpa API key semuanya diproses di browser.</li>
          <li>Tidak menggunakan foto untuk pelatihan model AI.</li>
          <li>Hasil try-on hanya disimpan di memori sesi browser dan tidak diunggah ke server kami.</li>
        </ul>
        <h2>Kontrol Anda</h2>
        <ul>
          <li>Hapus foto kapan saja melalui tombol hapus di layar unggah sebelum analisis.</li>
          <li>Hapus API key kapan saja dengan mengosongkan kolom API key di jendela Virtual Try-On, atau hapus data situs melalui pengaturan browser.</li>
          <li>Hapus favorit satu per satu atau seluruhnya dari halaman <a href="#/favorites">My Favorites</a>.</li>
          <li>Menghapus data situs melalui pengaturan browser akan menghapus favorit dan preferensi yang tersimpan.</li>
        </ul>
        <h2>Disclaimer</h2>
        <p>Rekomendasi gaya rambut dan produk Dyson bersifat saran. Hasil styling dapat berbeda tergantung kondisi rambut, teknik, dan produk yang digunakan. Dyson AI StyleMatch bukan situs resmi Dyson; tautan produk mengarah ke situs resmi Dyson.</p>
      </div>
      <div class="action-bar" style="max-width:820px;margin-left:auto;margin-right:auto"><a class="link-back" href="#/home">${I.arrowLeft} Kembali ke Homepage</a></div>
    </div>`;
  }

  /* ================= View: Admin ================= */
  function adminLogin() {
    return `<div class="container view">
      <div class="card login-panel">
        <div class="error-ico">${I.lock}</div>
        <h1 style="font-size:1.45rem;text-align:center">Panel Admin</h1>
        <p style="color:var(--muted);text-align:center;font-size:.92rem">Masuk untuk mengelola bobot rekomendasi, ambang batas, dan status katalog.</p>
        <div style="margin:18px 0 12px">
          <label for="admin-pass" style="font-weight:650;font-size:.88rem;color:var(--navy);display:block;margin-bottom:6px">Kata sandi admin</label>
          <input class="input" type="password" id="admin-pass" placeholder="Masukkan kata sandi" autocomplete="off">
          <div class="field-error-msg ${adminLoginError ? 'show' : ''}" id="adminLoginError" role="alert">Kata sandi salah. Coba lagi.</div>
        </div>
        <button class="btn btn-primary" style="width:100%" data-action="admin-login">${I.lock} Masuk</button>
        <p style="text-align:center;color:var(--muted);font-size:.8rem;margin:14px 0 0">Demo: gunakan kata sandi <code>admin123</code></p>
      </div>
    </div>`;
  }

  function adminTotals(cfg) {
    const t = {};
    MODES.forEach((m) => { t[m] = FACTOR_KEYS.reduce((a, f) => a + (Number(cfg.weights[m][f]) || 0), 0); });
    return t;
  }

  function viewAdmin() {
    if (!adminAuthed) return adminLogin();
    const totals = adminTotals(config);
    const ev = readJSON(KEYS.events, []);
    const counts = {};
    ev.forEach((e) => { counts[e.name] = (counts[e.name] || 0) + 1; });
    const disabled = config.disabled || [];
    const funnel = [
      ['home_view', 'Membuka Homepage'], ['choose_style', 'Memilih jenis analisis'], ['upload_completed', 'Mengunggah foto'],
      ['analysis_completed', 'Analisis selesai'], ['results_view', 'Melihat rekomendasi'], ['view_details', 'Membuka Hairstyle Details'],
      ['view_tutorial', 'Membuka Styling Tutorial'], ['view_product', 'Klik View Dyson Product'], ['save_style', 'Save Style']
    ];
    const resultsViews = counts.results_view || 0;
    const ctr = resultsViews ? Math.min(100, Math.round(((counts.view_product || 0) / resultsViews) * 100)) : 0;
    return `<div class="container view">
      <div class="flow-head">
        <div><span class="kicker">Admin</span><h1>Panel Admin</h1><p>Kelola bobot rekomendasi, ambang batas, dan katalog gaya. Perubahan berlaku untuk analisis baru berikutnya.</p></div>
        <button class="btn btn-outline btn-sm" data-action="admin-logout">${I.lock} Keluar</button>
      </div>
      <div class="stat-row">
        <div class="stat"><b>${HS.filter((h) => !disabled.includes(h.id)).length}/${HS.length}</b><span>Hairstyle aktif</span></div>
        <div class="stat"><b>${counts.analysis_completed || 0}</b><span>Analisis selesai (browser ini)</span></div>
        <div class="stat"><b>${getFavs().length}</b><span>Favorit tersimpan</span></div>
        <div class="stat"><b>${ctr}%</b><span>CTR View Dyson Product</span></div>
      </div>

      <div class="panel card">
        <div class="panel-title">${I.chart}<h2>Ambang batas &amp; bobot faktor</h2></div>
        <p class="panel-sub">Total bobot setiap jenis analisis harus tepat 100%. Bila skor tertinggi di luar peringkat atas batas (atau kandidat layak kurang dari 3), sistem menampilkan "Alternatif Terdekat".</p>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;flex-wrap:wrap">
          <label for="cfg-threshold" style="font-weight:650;color:var(--navy);font-size:.92rem">Ambang batas kecocokan (%)</label>
          <input type="number" id="cfg-threshold" class="input" style="width:100px;text-align:center" min="0" max="100" step="1" value="${config.threshold}" data-input="threshold">
          <span style="color:var(--muted);font-size:.85rem">Default: ${C.defaultConfig.threshold}%</span>
        </div>
        <div class="table-scroll"><table class="admin-table" id="weightTable">
          <thead><tr><th>Faktor</th>${MODES.map((m) => `<th>${L.analysis[m].title}</th>`).join('')}</tr></thead>
          <tbody>
            ${FACTOR_KEYS.map((f) => `<tr><td><strong style="color:var(--navy)">${FL[f]}</strong></td>${MODES.map((m) => `<td><input type="number" min="0" max="100" step="5" value="${config.weights[m][f]}" data-input="weight" data-mode="${m}" data-factor="${f}" aria-label="Bobot ${FL[f]} untuk ${L.analysis[m].title}"></td>`).join('')}</tr>`).join('')}
            <tr><td><strong style="color:var(--navy)">Total</strong></td>${MODES.map((m) => `<td class="total ${totals[m] === 100 ? 'total-ok' : 'total-bad'}" id="total-${m}">${totals[m]}%</td>`).join('')}</tr>
          </tbody>
        </table></div>
        <div class="field-error-msg" id="weightError" role="alert">Total bobot setiap jenis analisis harus 100% sebelum disimpan.</div>
        <div class="action-bar">
          <button class="btn btn-outline btn-sm" data-action="reset-config">${I.refresh} Reset ke default</button>
          <div class="right"><button class="btn btn-primary" id="saveConfigBtn" data-action="save-config" ${MODES.every((m) => totals[m] === 100) ? '' : 'disabled'}>${I.save} Simpan pengaturan</button></div>
        </div>
      </div>

      <div class="panel card">
        <div class="panel-title">${I.hair}<h2>Katalog hairstyle</h2></div>
        <p class="panel-sub">Nonaktifkan gaya yang tidak ingin ditampilkan pada rekomendasi.</p>
        <div class="table-scroll"><table class="admin-table">
          <thead><tr><th>Hairstyle</th><th>Produk Dyson</th><th>Kesulitan</th><th>Durasi</th><th>Aktif</th></tr></thead>
          <tbody>
            ${HS.map((h) => `<tr><td><strong style="color:var(--navy)">${esc(h.name)}</strong></td><td>${esc(devById[h.deviceId].name)}</td><td>${esc(h.difficulty)}</td><td>${h.durationMinutes} mnt</td><td><label class="switch"><input type="checkbox" ${disabled.includes(h.id) ? '' : 'checked'} data-change="toggle-hairstyle" data-id="${h.id}" aria-label="Aktifkan ${esc(h.name)}"><span></span></label></td></tr>`).join('')}
          </tbody>
        </table></div>
      </div>

      <div class="panel card">
        <div class="panel-title">${I.chart}<h2>Aktivitas (analytics demo)</h2></div>
        <p class="panel-sub">Dihitung dari event yang tersimpan di browser ini. Berguna untuk memeriksa funnel alur.</p>
        <div class="table-scroll"><table class="admin-table">
          <thead><tr><th>Tahap funnel</th><th>Event</th><th>Jumlah</th></tr></thead>
          <tbody>${funnel.map(([k, label]) => `<tr><td>${label}</td><td><code>${k}</code></td><td><strong>${counts[k] || 0}</strong></td></tr>`).join('')}</tbody>
        </table></div>
      </div>
    </div>`;
  }

  let adminLoginError = false;

  /* ================= Aksi (delegated) ================= */
  const actions = {
    'scroll-how': () => { const el = $('#how'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
    'filter-catalog': (el) => {
      state.catalogFilter = el.dataset.filter || '';
      track('catalog_filter', { filter: state.catalogFilter || 'all' });
      persist(); render({ scroll: false });
    },
    'filter-gender': (el) => {
      state.catalogGender = el.dataset.filter || '';
      track('catalog_filter', { gender: state.catalogGender || 'all' });
      persist(); render({ scroll: false });
    },
    'set-profile': (el) => {
      const key = el.dataset.key, val = el.dataset.value;
      const hp = state.hairProfile || (state.hairProfile = blankProfile());
      if (key === 'gender' && (val === 'male' || val === 'female')) {
        if (effectiveGender() === val && hp.genderSource === 'manual') return;
        hp.gender = val; hp.genderSource = 'manual'; hp.genderConfidence = 1;
        // Aturan gender ketat juga saat koreksi: bila mode makeup dan pengguna pria, hapus analisis makeup.
        if (val === 'male') {
          if (state.analysisType === 'makeup') {
            state.analysisType = null; state.analysis = null; state.rawAnalysis = null; state.recommendations = null; state.analyzingError = null;
            cancelAutoAnalysis(); uploads = {}; lastErrors = {};
            persist(); toast('Profil dikoreksi menjadi Pria — Match My Makeup tidak tersedia untuk pria. Pilih mode lain.'); navigate('style'); return;
          }
          if (state.completeMode === 'separate') state.completeMode = 'single';
          if (state.analysis && state.analysis.makeup) { state.analysis.makeup = null; if (state.rawAnalysis) state.rawAnalysis.makeup = null; }
        }
        toast('Profil dikoreksi: ' + (val === 'male' ? 'Pria — hanya hairstyle pria' : 'Wanita — hanya hairstyle wanita') + '.');
        track('profile_corrected', { key, value: val });
      } else if (key === 'hairLength' && (val === 'short' || val === 'medium' || val === 'long')) {
        if (effectiveHairLength() === val && hp.hairLengthSource === 'manual' && !state.prefs.hairLength) return;
        hp.hairLength = val; hp.hairLengthSource = 'manual'; hp.hairLengthConfidence = 1;
        state.prefs.hairLength = ''; // koreksi manual menggantikan preferensi Hair Length
        toast('Panjang rambut dikoreksi: ' + L.hairLength[val] + ' — rekomendasi mengikuti panjang ini.');
        track('profile_corrected', { key, value: val });
      } else return;
      lastAutoTryonSig = null;
      if (state.analysis) recompute();
      persist(); render({ scroll: false });
    },
    'tryon-pick': (el) => {
      if (!tryon || tryon.busy) return;
      const id = el.dataset.id;
      if (!id || id === tryon.id) return;
      openTryOn(id, { auto: true });
    },
    'choose-mode': (el) => {
      const mode = el.dataset.mode;
      if (!L.analysis[mode]) return;
      cancelAutoAnalysis();
      if (state.analysisType !== mode) { uploads = {}; lastErrors = {}; }
      state.analysisType = mode;
      state.analysis = null; state.rawAnalysis = null; state.recommendations = null; state.analyzingError = null; state.analyzingInvalid = false; state.edited = false;
      state.hairProfile = blankProfile(); lastAutoTryonSig = null;
      state.completeMode = 'single';
      persist(); track('choose_style', { mode });
      navigate('upload');
    },
    'pick-file': (el) => { const input = document.getElementById('file-' + el.dataset.slot); if (input) input.click(); },
    'open-camera': (el) => {
      const slot = el.dataset.slot;
      if (slotKeys().indexOf(slot) === -1) return;
      track('camera_open', { slot });
      openCamera(slot, el);
    },
    'camera-close': () => { if (cam) { track('camera_close', { slot: cam.slot }); closeCamera(); } },
    'camera-retry': () => { if (cam) startCamera(); },
    'camera-capture': () => { if (cam) { track('camera_capture', { slot: cam.slot }); captureFromCamera(); } },
    'camera-switch': () => { switchCamera(); },
    'remove-photo': (el) => { cancelAutoAnalysis(); const slot = el.dataset.slot; delete uploads[slot]; delete lastErrors[slot]; state.analyzingInvalid = false; render({ scroll: false }); },
    'set-complete-mode': (el) => { cancelAutoAnalysis(); state.completeMode = el.dataset.mode === 'separate' ? 'separate' : 'single'; lastErrors = {}; state.analyzingInvalid = false; persist(); render({ scroll: false }); },
    'override-cover': (el) => {
      const slot = el.dataset.slot;
      const up = uploads[slot];
      if (!up) return;
      up.issues = (up.issues || []).filter((is) => !(is && is.blocking));
      up.coverOverride = true;
      state.analyzingInvalid = false;
      track('head_cover_override', { slot });
      render({ scroll: false });
      if (canAnalyzePhotos()) {
        toast('Penutup rambut diabaikan — menganalisis gaya Anda…');
        scheduleAutoAnalysis();
      }
    },
    'upload-continue': () => {
      if (!hasRequiredPhotos()) { toast('Unggah foto yang dibutuhkan terlebih dahulu.', 'warn'); return; }
      if (hasBlockingIssues()) { toast('Foto tidak valid: terdeteksi penutup rambut. Ganti foto tanpa penutup rambut terlebih dahulu.', 'warn'); return; }
      cancelAutoAnalysis(); state.analyzingError = null; state.analyzingInvalid = false; busyAnalyzing = false; navigate('analyzing');
    },
    'pick-pref': (el) => {
      const k = el.dataset.key;
      if (k === 'gender' || !Object.prototype.hasOwnProperty.call(state.prefs, k)) return;
      state.prefs[k] = state.prefs[k] === el.dataset.value ? '' : el.dataset.value; // klik lagi = batalkan
      if (k === 'hairLength') lastAutoTryonSig = null;
      persist(); render({ scroll: false });
    },
    'save-prefs': () => {
      showPrefErrors = false; persist();
      if (state.analysis) { recompute(); track('prefs_updated'); toast('Preferensi tersimpan — rekomendasi diperbarui.'); navigate('results'); return; }
      if (hasRequiredPhotos() && hasBlockingIssues()) {
        state.analyzingInvalid = false;
        toast('Foto tidak valid: terdeteksi penutup rambut. Ganti foto tanpa penutup rambut terlebih dahulu.', 'warn');
        navigate('upload'); return;
      }
      if (hasRequiredPhotos()) { navigate('upload'); scheduleAutoAnalysis(); return; }
      navigate('upload');
    },
    'retry-analysis': () => {
      busyAnalyzing = false;
      if (state.analyzingInvalid) {
        state.analyzingError = null; state.analyzingInvalid = false; persist(); navigate('upload'); return;
      }
      state.analyzingError = null; persist(); render({ scroll: false });
    },
    'apply-review': () => { lastAutoTryonSig = null; recompute(); track('review_applied', { edited: !!state.edited }); navigate('results'); },
    'add-color': (el) => {
      const factor = el.dataset.factor;
      if (!state.analysis) return;
      const target = factor === 'outfit' ? state.analysis.outfit : state.analysis.makeup;
      if (!target) return;
      const meta = Engine.hexMeta('#8a9bb5');
      if (factor === 'outfit') target.colors.push(Object.assign(meta, { share: 0.15 }));
      else target.colors.push(Object.assign(meta, { role: 'umum', share: 0.15 }));
      state.edited = true; persist(); render({ scroll: false });
    },
    'remove-color': (el) => {
      const factor = el.dataset.factor, idx = Number(el.dataset.index);
      if (!state.analysis) return;
      const target = factor === 'outfit' ? state.analysis.outfit : state.analysis.makeup;
      if (!target) return;
      if (factor === 'outfit' && target.colors.length <= 1) { toast('Minimal satu warna dominan harus tersisa.', 'warn'); return; }
      target.colors.splice(idx, 1);
      state.edited = true; persist(); render({ scroll: false });
    },
    'toggle-fav': (el) => { const id = el.dataset.id; if (!id) { navigate('favorites'); return; } toggleFav(id); updateHeader(parseRoute().name); render({ scroll: false }); },
    'go-favorites': () => navigate('favorites'),
    'remove-fav': (el) => { toggleFav(el.dataset.id); updateHeader('favorites'); render({ scroll: false }); },
    'clear-favs': () => {
      if (!getFavs().length) return;
      if (window.confirm('Hapus semua gaya dari daftar favorit?')) { writeJSON(KEYS.fav, []); toast('Semua favorit dihapus'); updateHeader('favorites'); render({ scroll: false }); }
    },
    'view-details': (el) => { state.currentHairstyle = el.dataset.id; persist(); navigate('hairstyle/' + el.dataset.id); },
    'view-tutorial': (el) => { state.currentHairstyle = el.dataset.id; persist(); navigate('tutorial/' + el.dataset.id); },
    'tryon': (el) => { openTryOn(el.dataset.id); },
    'tryon-close': () => { if (tryon) { track('tryon_close', { id: tryon.id }); closeTryOn(); } },
    'tryon-copy': () => {
      if (!tryon) return;
      copyText(tryon.prompt).then((ok) => toast(ok ? 'Prompt disalin ke clipboard.' : 'Gagal menyalin otomatis — pilih teks prompt lalu salin manual.', ok ? '' : 'warn'));
    },
    'tryon-manual': () => {
      if (!tryon) return;
      copyText(tryon.prompt).then(() => toast('Prompt disalin. Tempel di Gemini/ChatGPT bersama foto Anda.'));
      try { window.open('https://gemini.google.com/app', '_blank', 'noopener'); } catch (e) { /* ignore */ }
    },
    'tryon-download': (el) => {
      if (!tryon) return;
      const useLocal = !tryon.result && !!tryon.local;
      const url = tryon.result ? tryon.result.imageDataUrl : (tryon.local ? tryon.local.imageDataUrl : '');
      if (!url) return;
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dyson-stylematch-' + tryon.id + (useLocal ? '-lokal.png' : '.png');
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      track('tryon_download', { id: tryon.id, kind: useLocal ? 'local' : 'ai' });
      toast(useLocal ? 'Pratinjau lokal diunduh.' : 'Hasil try-on diunduh.');
      if (el && el.dataset) el.blur();
    },
    'tryon-local': async () => {
      if (!tryon || tryon.busy) return;
      const photo = tryonPhoto();
      if (!photo) { tryon.error = 'Belum ada foto. Unggah foto terlebih dahulu.'; tryon.forceError = true; renderTryOn(); return; }
      const h = hsById[tryon.id];
      if (!h) return;
      const lens = h.hairLengths || [];
      const targetHairLength = lens.indexOf('long') >= 0 ? 'long' : (lens.indexOf('medium') >= 0 ? 'medium' : 'short');
      const id = tryon.id;
      tryon.busy = true; tryon.busyKind = 'local'; tryon.error = null; tryon.info = null; tryon.forceError = false;
      renderTryOn();
      let out;
      try {
        const up = uploads[photo.slot];
        out = await TryOn.localPreview({
          imageDataUrl: photo.url,
          referenceUrl: 'assets/hairstyles/' + h.id + '.jpg',
          face: (up && up.ai) || null,
          targetHairLength: targetHairLength
        });
      } catch (err) {
        out = { ok: false, reason: 'exception', message: (err && err.message) || 'Pratinjau lokal gagal disusun.' };
      }
      if (!tryon || tryon.id !== id) return;
      tryon.busy = false; tryon.busyKind = null;
      if (!out || !out.ok) {
        tryon.error = (out && out.message) || 'Pratinjau lokal gagal disusun. Coba gaya lain atau tambahkan API key untuk hasil AI generatif.';
        tryon.forceError = true;
        track('tryon_local_error', { id: id, reason: (out && out.reason) || 'unknown' });
        renderTryOn();
        return;
      }
      tryon.local = out;
      tryon.info = 'Pratinjau lokal · tanpa API key · ' + (Math.max(1, Math.round(out.ms / 100)) / 10).toFixed(1) + ' dtk · dibuat di browser Anda';
      track('tryon_local_preview', { id: id, ms: out.ms });
      renderTryOn();
      toast('Pratinjau lokal siap!');
    },
    'tryon-generate': async () => {
      if (!tryon || tryon.busy) return;
      const s = tryonSettingsFromDom(TryOn.getSettings());
      TryOn.saveSettings(s);
      const apiKey = (s.keys[s.provider] || '').trim();
      const photo = tryonPhoto();
      if (!photo) { tryon.error = 'Belum ada foto. Unggah foto terlebih dahulu.'; tryon.forceError = true; renderTryOn(); return; }
      const serverReady = !!(tryonServer && tryonServer.available);
      if (!apiKey && !serverReady) {
        // Tanpa API key & tanpa server AI: pratinjau lokal 2D dinonaktifkan; arahkan ke pengaturan API key.
        tryon.forceSettings = true; tryon.error = null; tryon.info = null;
        renderTryOn();
        const keyEl = $('#tryonKey');
        if (keyEl) { try { keyEl.focus(); } catch (e) { /* ignore */ } }
        toast('Isi API key terlebih dahulu untuk membuat hasil AI.', 'warn');
        return;
      }
      const id = tryon.id, prompt = tryon.prompt;
      tryon.busy = true; tryon.busyKind = 'ai'; tryon.error = null; tryon.info = null; tryon.forceError = false;
      renderTryOn();
      try {
        const out = apiKey
          ? await TryOn.generate({ provider: s.provider, apiKey: apiKey, imageDataUrl: photo.url, referenceUrl: 'assets/hairstyles/' + id + '.jpg', prompt: prompt })
          : await TryOn.generateProxy({ imageDataUrl: photo.url, referenceUrl: 'assets/hairstyles/' + id + '.jpg', prompt: prompt });
        if (!tryon || tryon.id !== id) return;
        tryon.busy = false; tryon.busyKind = null; tryon.result = out; tryon.forceSettings = false;
        tryon.info = (tryon.auto ? 'Otomatis · ' : '') + 'Selesai dalam ' + (out.ms / 1000).toFixed(1) + ' dtk · ' + out.model;
        track('tryon_generated', { id: id, provider: out.provider });
        renderTryOn();
        toast('Hasil try-on siap!');
      } catch (err) {
        if (!tryon || tryon.id !== id) return;
        tryon.busy = false; tryon.busyKind = null; tryon.error = (err && err.message) ? err.message : 'Gagal mengedit foto. Coba lagi.'; tryon.forceError = true;
        track('tryon_error', { id: id, provider: s.provider });
        renderTryOn();
      }
    },
    'go-results': () => navigate('results'),
    'go-home': () => navigate('home'),
    'try-another': () => {
      // Preferensi tetap sebagai default; foto & hasil sebelumnya tidak dipakai ulang
      cancelAutoAnalysis(); uploads = {}; lastErrors = {}; showPrefErrors = false; busyAnalyzing = false;
      state.analysis = null; state.rawAnalysis = null; state.recommendations = null; state.analyzingError = null; state.analyzingInvalid = false; state.edited = false; state.currentHairstyle = null;
      state.hairProfile = blankProfile(); state.prefs.gender = ''; lastAutoTryonSig = null;
      persist(); track('try_another');
      navigate('style');
    },
    'feedback': (el) => {
      const id = el.dataset.id, vote = el.dataset.vote;
      state.feedback[id] = state.feedback[id] === vote ? null : vote;
      track('feedback', { id, vote: state.feedback[id] });
      toast(state.feedback[id] === 'up' ? 'Terima kasih! Senang rekomendasi ini cocok.' : state.feedback[id] === 'down' ? 'Terima kasih, masukan Anda membantu kami.' : 'Umpan balik dibatalkan.');
      render({ scroll: false });
    },
    'admin-login': () => {
      const input = $('#admin-pass');
      if (input && input.value === ADMIN_PASSWORD) {
        adminAuthed = true; adminLoginError = false;
        try { sessionStorage.setItem(KEYS.admin, '1'); } catch (e) { /* ignore */ }
        render({ scroll: false });
      } else {
        adminLoginError = true;
        const err = $('#adminLoginError'); if (err) err.classList.add('show');
        if (input) { input.focus(); input.select(); }
      }
    },
    'admin-logout': () => {
      adminAuthed = false; adminLoginError = false;
      try { sessionStorage.removeItem(KEYS.admin); } catch (e) { /* ignore */ }
      render({ scroll: false });
    },
    'save-config': () => {
      const next = defaultConfig();
      const thr = $('#cfg-threshold'); const t = Number(thr && thr.value);
      if (!isFinite(t) || t < 0 || t > 100) { toast('Ambang batas harus antara 0 dan 100.', 'warn'); return; }
      next.threshold = t;
      MODES.forEach((m) => { FACTOR_KEYS.forEach((f) => { const inp = document.querySelector(`[data-input="weight"][data-mode="${m}"][data-factor="${f}"]`); next.weights[m][f] = Number(inp && inp.value) || 0; }); });
      next.disabled = (config.disabled || []).slice();
      const totals = adminTotals(next);
      if (!MODES.every((m) => totals[m] === 100)) { toast('Total bobot setiap jenis analisis harus 100%.', 'warn'); return; }
      config = next;
      if (saveConfig()) { toast('Pengaturan tersimpan dan langsung berlaku.'); track('config_saved'); } else { toast('Pengaturan tidak dapat disimpan di browser ini.', 'warn'); }
      render({ scroll: false });
    },
    'reset-config': () => {
      if (!window.confirm('Kembalikan bobot, ambang batas, dan status katalog ke pengaturan default?')) return;
      const keep = (config.disabled || []).slice();
      config = defaultConfig(); config.disabled = keep;
      saveConfig(); toast('Pengaturan dikembalikan ke default.'); render({ scroll: false });
    },
    'noop': () => {}
  };

  /* ================= Perubahan input (delegated) ================= */
  function markEdited(part) { state.edited = true; }

  const changes = {
    'file': (el) => { const file = el.files && el.files[0]; const slot = el.dataset.slot; el.value = ''; if (file) handleFileObject(file, slot); },
    'color': (el) => {
      const factor = el.dataset.factor, idx = Number(el.dataset.index);
      if (!state.analysis) return;
      const target = factor === 'outfit' ? state.analysis.outfit : state.analysis.makeup;
      if (!target || !target.colors[idx]) return;
      const prev = target.colors[idx];
      target.colors[idx] = Object.assign(Engine.hexMeta(el.value), { share: prev.share, role: prev.role });
      markEdited(factor); persist(); render({ scroll: false });
    },
    'lip-color': (el) => {
      if (!state.analysis || !state.analysis.makeup) return;
      const m = state.analysis.makeup;
      const meta = Engine.hexMeta(el.value);
      m.lipColor = { hex: meta.hex, name: meta.name, palette: meta.palette };
      if (m.colors[0]) m.colors[0] = Object.assign({}, m.colors[0], meta, { role: 'lip' }); else m.colors.unshift(Object.assign(meta, { role: 'lip', share: 1 }));
      markEdited('makeup'); persist(); render({ scroll: false });
    },
    'outfit-style': (el) => { if (!state.analysis || !state.analysis.outfit) return; state.analysis.outfit.style = el.value; markEdited('outfit'); persist(); },
    'outfit-item': (el) => { if (!state.analysis || !state.analysis.outfit) return; state.analysis.outfit.item = el.value || ''; markEdited('outfit'); persist(); },
    'makeup-style': (el) => { if (!state.analysis || !state.analysis.makeup) return; state.analysis.makeup.style = el.value; markEdited('makeup'); persist(); },
    'toggle-hairstyle': (el) => {
      const id = el.dataset.id; const dis = new Set(config.disabled || []);
      if (el.checked) dis.delete(id); else dis.add(id);
      config.disabled = Array.from(dis);
      if (saveConfig()) toast(el.checked ? 'Gaya diaktifkan.' : 'Gaya dinonaktifkan dari katalog.');
    }
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action]');
    if (!el) {
      const tr = e.target.closest('[data-track]');
      if (tr) track(tr.dataset.track, { href: tr.getAttribute('href') || '' });
      return;
    }
    if (el.tagName === 'A' && el.getAttribute('href') === '#') e.preventDefault();
    const fn = actions[el.dataset.action];
    if (fn) fn(el, e);
  });

  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'tryonProvider') {
      const s = TryOn.getSettings(); s.provider = el.value; TryOn.saveSettings(s);
      if (tryon) { tryon.error = null; tryon.forceSettings = false; renderTryOn(); }
      return;
    }
    if (el.id === 'tryonKey') { tryonDomKeyChanged(el); return; }
    if (el.id === 'tryonAuto') {
      const s = TryOn.getSettings(); s.auto = !!el.checked; TryOn.saveSettings(s);
      if (tryon) { tryon.info = el.checked ? 'Mode otomatis aktif: rambut di foto Anda akan langsung diubah setiap kali rekomendasi muncul.' : 'Mode otomatis nonaktif: klik Edit Rambut Sekarang untuk mengubah rambut di foto.'; renderTryOn(); }
      toast(el.checked ? 'Try-on otomatis diaktifkan.' : 'Try-on otomatis dinonaktifkan.');
      return;
    }
    if (el.tagName === 'INPUT' && el.type === 'file') {
      if (el.dataset.change === 'file' || el.id.indexOf('file-') === 0) { changes.file(el); return; }
    }
    const fn = changes[el.dataset && el.dataset.change];
    if (fn) fn(el, e);
  });

  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'tryonKey') { tryonDomKeyChanged(el); return; }
    if (el.dataset && el.dataset.input === 'weight') {
      const totals = {};
      MODES.forEach((m) => {
        totals[m] = FACTOR_KEYS.reduce((a, f) => { const inp = document.querySelector(`[data-input="weight"][data-mode="${m}"][data-factor="${f}"]`); return a + (Number(inp && inp.value) || 0); }, 0);
        const cell = document.getElementById('total-' + m);
        if (cell) { cell.textContent = totals[m] + '%'; cell.className = 'total ' + (totals[m] === 100 ? 'total-ok' : 'total-bad'); }
      });
      const ok = MODES.every((m) => totals[m] === 100);
      const btn = $('#saveConfigBtn'); if (btn) btn.disabled = !ok;
      const err = $('#weightError'); if (err) err.classList.toggle('show', !ok);
    }
  });

  // Aksesibilitas: Enter/Space pada elemen role=button (dropzone)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cam) { e.preventDefault(); closeCamera(); return; }
    if (e.key === 'Escape' && tryon) { e.preventDefault(); closeTryOn(); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const el = e.target.closest && e.target.closest('[role="button"][data-action]');
    if (el && el.tagName !== 'BUTTON' && el.tagName !== 'A') { e.preventDefault(); el.click(); }
  });

  window.addEventListener('hashchange', () => render());
  window.addEventListener('storage', (e) => { if (e.key === KEYS.fav) { updateHeader(parseRoute().name); } });

  /* ================= Mode demo (untuk pratinjau tanpa mengunggah foto) =================
     Contoh: index.html?demo=results#/results, ?demo=upload, ?demo=review, ?demo=details, ?demo=tutorial
     Hanya mengisi state awal di memori; tidak mengubah data favorit/pengaturan. */
  (function seedDemoFromQuery() {
    let kind = null;
    try { kind = new URLSearchParams(location.search).get('demo'); } catch (e) { kind = null; }
    if (!kind) return;
    const outfitA = {
      colors: [Object.assign(Engine.hexMeta('#8e2233'), { share: 0.45 }), Object.assign(Engine.hexMeta('#efe6d8'), { share: 0.35 }), Object.assign(Engine.hexMeta('#3b3f58'), { share: 0.2 })],
      style: 'old-money', confidence: 0.86
    };
    const makeupA = {
      colors: [Object.assign(Engine.hexMeta('#a61e3f'), { role: 'lip', share: 1 }), Object.assign(Engine.hexMeta('#d9a08a'), { role: 'umum', share: 0.45 }), Object.assign(Engine.hexMeta('#b98a6e'), { role: 'umum', share: 0.3 })],
      style: 'soft', lipColor: Engine.hexMeta('#a61e3f'), confidence: 0.82
    };
    const basePrefs = { gender: '', hairType: 'wavy', hairLength: '', occasion: 'wedding', stylePreference: 'elegant' };
    state = freshState();
    uploads = {}; lastErrors = {}; showPrefErrors = false; busyAnalyzing = false;
    state.analysisType = 'complete';
    state.hairProfile = Object.assign(blankProfile(), {
      gender: 'female', genderConfidence: 0.86, genderSource: 'mobilenet+heuristik',
      hairLength: 'long', hairLengthConfidence: 0.74, hairLengthSource: 'piksel+BlazeFace',
      auto: { gender: 'female', hairLength: 'long' }, signals: ['label wanita: gown', 'riasan kuat'], faces: 1, slot: 'combined'
    });
    if (kind === 'upload') { location.hash = '#/upload'; return; }
    state.prefs = basePrefs;
    if (kind === 'personalize') { uploads = { combined: { imageData: {} } }; location.hash = '#/personalize'; return; }
    state.analysis = { outfit: clone(outfitA), makeup: clone(makeupA) };
    state.rawAnalysis = clone(state.analysis);
    state.currentHairstyle = 'layered-hair';
    if (kind === 'review') { location.hash = '#/review'; return; }
    // Foto contoh untuk pratinjau Virtual Try-On pada mode demo (tanpa mengunggah foto)
    uploads = { combined: { dataUrl: 'assets/hairstyles/natural-straight.jpg', name: 'demo.jpg', source: 'demo' } };
    recompute();
    const target = { details: '#/hairstyle/layered-hair', tutorial: '#/tutorial/layered-hair', finish: '#/finish' }[kind] || '#/results';
    location.hash = target;
  })();

  /* ================= Start ================= */
  $$('.js-logo').forEach((el) => { el.innerHTML = Art.logoSVG(); });
  if (!location.hash) location.hash = '#/home';
  render();
})();
