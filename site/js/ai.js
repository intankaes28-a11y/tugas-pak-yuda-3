/* =========================================================
   Dyson AI StyleMatch — Lapisan Model AI (TensorFlow.js)
   - MobileNetV2 (ImageNet 1000 kelas) untuk mengenali jenis pakaian
     → dipetakan ke gaya berpakaian (formal, casual, streetwear, dll.)
   - BlazeFace untuk deteksi wajah (validasi foto makeup / complete look)
   Model & library di-host lokal di folder vendor/ sehingga inferensi
   berjalan di browser tanpa mengirim foto ke server.
   Catatan: model dimuat dari fetch lokal, sehingga fitur AI penuh
   aktif saat situs dijalankan lewat http://localhost (serve.ps1)
   atau HTTPS. Bila gagal dimuat, aplikasi otomatis memakai analisis
   heuristik cadangan di engine.js.
   ========================================================= */
(function (global) {
  'use strict';

  /* Pemetaan kelas ImageNet (MobileNetV2) → gaya berpakaian pada katalog.
     Kunci = nama kelas sebelum koma, huruf kecil. */
  const CLASS_TO_OUTFIT_STYLES = {
    'suit': ['old-money', 'stockholm', 'preppy', 'city-girl'],
    'jersey': ['casual-cool', 'sporty-luxe', 'streetwear', 'baddie', 'baggy'],
    'jean': ['casual-cool', 'y2k', 'baggy', 'stockholm', 'cowgirl', 'vintage', 'city-girl', 'soft-casual'],
    'sweatshirt': ['streetwear', 'sporty-luxe', 'baggy', 'soft-casual'],
    'cardigan': ['preppy', 'soft-casual', 'rich-girl', 'cottage-girl', 'clean-girl', 'old-money'],
    'gown': ['dreamy-dress', 'romantic-minimal', 'cottage-girl', 'gothic', 'coquette'],
    'academic gown': ['old-money', 'stockholm', 'preppy'],
    'lab coat': ['clean-girl', 'old-money', 'stockholm'],
    'military uniform': ['urban-edge', 'stockholm', 'old-money'],
    'trench coat': ['city-girl', 'stockholm', 'old-money'],
    'fur coat': ['old-money', 'rich-girl', 'vintage', 'baddie', 'urban-edge'],
    'kimono': ['romantic-minimal', 'dreamy-dress', 'cottage-girl'],
    'sarong': ['cottage-girl', 'dreamy-dress', 'soft-casual'],
    'poncho': ['cottage-girl', 'vintage', 'soft-casual'],
    'miniskirt': ['coquette', 'y2k', 'baddie', 'urban-edge', 'rich-girl'],
    'hoopskirt': ['dreamy-dress', 'romantic-minimal', 'coquette', 'cottage-girl'],
    'overskirt': ['dreamy-dress', 'romantic-minimal', 'coquette', 'rich-girl'],
    'apron': ['cottage-girl', 'vintage', 'clean-girl'],
    'overall': ['casual-cool', 'baggy', 'sporty-luxe', 'soft-casual'],
    'pajama': ['soft-casual', 'clean-girl'],
    'bikini': ['baddie', 'sporty-luxe'],
    'swimming trunks': ['sporty-luxe'],
    'maillot': ['sporty-luxe', 'baddie'],
    'scarf': ['old-money', 'vintage', 'city-girl', 'stockholm'],
    'stole': ['old-money', 'rich-girl', 'coquette'],
    'feather boa': ['baddie', 'old-money', 'gothic'],
    'bow tie': ['preppy', 'old-money', 'vintage'],
    'necklace': ['rich-girl', 'old-money', 'coquette', 'gothic', 'baddie'],
    'sunglasses': ['baddie', 'y2k', 'urban-edge', 'streetwear', 'city-girl'],
    'running shoe': ['sporty-luxe', 'baggy', 'soft-casual', 'streetwear', 'casual-cool'],
    'sandal': ['soft-casual', 'cottage-girl', 'dreamy-dress', 'romantic-minimal'],
    'clog': ['cottage-girl', 'preppy', 'soft-casual'],
    'cowboy boot': ['cowgirl', 'vintage', 'y2k'],
    'bonnet': ['cottage-girl', 'vintage', 'romantic-minimal'],
    'vestment': ['old-money', 'gothic', 'stockholm'],
    'brassiere': ['baddie', 'y2k', 'soft-casual'],
    'purse': ['rich-girl', 'city-girl', 'old-money', 'preppy', 'coquette'],
    'wallet': ['rich-girl', 'old-money', 'city-girl'],
    'backpack': ['sporty-luxe', 'baggy', 'streetwear', 'casual-cool']
  };

  /* Kelas ImageNet yang menandakan adanya elemen makeup / aksesori wajah */
  const MAKEUP_CLASSES = ['lipstick', 'face powder', 'hair slide', 'wig', 'sunglasses', 'masquerade', 'perfume', 'hand mirror'];

  /* Basis URL dihitung dari lokasi js/ai.js sehingga modul ini bisa dipakai
     dari halaman mana pun (index.html di root maupun tests/ai-eval.html). */
  const BASE_URL = (function () {
    try {
      const s = document.currentScript;
      if (s && s.src) return new URL('../', s.src).href;
    } catch (e) { /* ignore */ }
    return '';
  })();
  const SCRIPT_URLS = {
    tf: BASE_URL + 'vendor/tf.min.js',
    classes: BASE_URL + 'vendor/imagenet_classes.js',
    blazeface: BASE_URL + 'vendor/blazeface.min.js'
  };
  const MODEL_URLS = {
    mobilenet: BASE_URL + 'vendor/models/mobilenet/model.json',
    blazeface: BASE_URL + 'vendor/models/blazeface/model.json'
  };

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-ai-src="' + src + '"]');
      if (existing && existing.dataset.loaded === '1') { resolve(); return; }
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.setAttribute('data-ai-src', src);
      s.onload = () => { s.dataset.loaded = '1'; resolve(); };
      s.onerror = () => reject(new Error('Gagal memuat ' + src));
      document.head.appendChild(s);
    });
  }

  const AI = {
    ready: false,
    loading: null,
    error: null,
    _mnModel: null,
    _blazeface: null,
    ENGINE_NAME: 'TensorFlow.js — MobileNet v1 (α 0.25, ImageNet) + BlazeFace',
    CLASS_TO_OUTFIT_STYLES,
    MAKEUP_CLASSES,

    /* Muat library + model (sekali saja). Mengembalikan true bila siap. */
    ensure() {
      if (this.ready) return Promise.resolve(true);
      if (this.loading) return this.loading;
      const self = this;
      this.loading = (async function () {
        if (typeof fetch !== 'function') throw new Error('fetch tidak tersedia');
        self.stage = 'memuat library TensorFlow.js';
        if (typeof tf === 'undefined') await loadScript(SCRIPT_URLS.tf);
        if (typeof blazeface === 'undefined') await loadScript(SCRIPT_URLS.blazeface);
        if (typeof window.IMAGENET_CLASSES === 'undefined') await loadScript(SCRIPT_URLS.classes);
        if (typeof tf === 'undefined' || typeof blazeface === 'undefined') throw new Error('Library TensorFlow.js tidak lengkap');
        self.stage = 'menyiapkan backend';
        await tf.ready();
        // Bila GPU tidak tersedia (renderer software seperti SwiftShader di headless), pakai backend CPU
        // agar stabil; browser pengguna dengan GPU tetap memakai WebGL yang jauh lebih cepat.
        try {
          if (tf.getBackend() !== 'cpu') {
            let software = !!navigator.webdriver || /HeadlessChrome/i.test(navigator.userAgent || '');
            const c = document.createElement('canvas');
            const gl = c.getContext('webgl') || c.getContext('experimental-webgl');
            if (gl) {
              const ext = gl.getExtension('WEBGL_debug_renderer_info');
              const rnd = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
              if (/swiftshader|llvmpipe|software|basic render/i.test(String(rnd))) software = true;
              const lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext();
            }
            if (software) { await tf.setBackend('cpu'); await tf.ready(); }
          }
        } catch (e) { /* ignore */ }
        self.stage = 'memuat model MobileNetV2 (layers)';
        self._mnModel = await tf.loadLayersModel(MODEL_URLS.mobilenet);
        self.stage = 'memuat model BlazeFace';
        self._blazeface = await blazeface.load({ modelUrl: MODEL_URLS.blazeface });
        self.backend = tf.getBackend();
        self.stage = 'siap';
        self.ready = true;
        return true;
      })()
        .catch(function (e) {
          self.error = (e && e.message) ? e.message : String(e);
          self.loading = null;
          return false;
        });
      return this.loading;
    },

    /* Klasifikasi ImageNet (1000 kelas) dengan MobileNet (Layers model, input 224×224 dinormalisasi ke [-1, 1]). */
    async _classify(source, topk) {
      const classes = window.IMAGENET_CLASSES || {};
      const probs = await tf.tidy(() => {
        let px = tf.browser.fromPixels(source).toFloat();
        px = tf.image.resizeBilinear(px, [224, 224]);
        px = px.div(127.5).sub(1).expandDims(0);
        return tf.softmax(this._mnModel.predict(px).squeeze());
      }).data();
      const arr = [];
      for (let i = 0; i < probs.length; i++) arr.push({ index: i, probability: probs[i] });
      arr.sort(function (a, b) { return b.probability - a.probability; });
      return arr.slice(0, topk || 8).map(function (x) { return { className: classes[x.index] || ('class_' + x.index), probability: x.probability }; });
    },

    /* Deteksi wajah saja (BlazeFace) — dipakai analyzer & kompositor try-on lokal. */
    async detectFaces(source) {
      const ok = await this.ensure();
      if (!ok) return { available: false, faces: 0, faceBox: null, landmarks: null };
      let faces = [];
      try { faces = await this._blazeface.estimateFaces(source, false); } catch (e) { faces = []; }
      const info = this._faceInfo(faces, source);
      return { available: true, faces: faces.length, faceBox: info.faceBox, landmarks: info.landmarks, all: info.all };
    },

    /* Kotak wajah & landmark (dinormalisasi 0..1 terhadap gambar) dari hasil BlazeFace. */
    _faceInfo(faces, source) {
      const clampN = (v) => Math.max(0, Math.min(1, v));
      const sw = source.videoWidth || source.naturalWidth || source.width || 1;
      const sh = source.videoHeight || source.naturalHeight || source.height || 1;
      let faceBox = null, landmarks = null;
      const all = [];
      if (faces && faces.length) {
        let best = faces[0], bestArea = -1;
        faces.forEach((f) => {
          const a = Math.abs((f.bottomRight[0] - f.topLeft[0]) * (f.bottomRight[1] - f.topLeft[1]));
          if (a > bestArea) { bestArea = a; best = f; }
        });
        const x0 = clampN(Math.min(best.topLeft[0], best.bottomRight[0]) / sw);
        const y0 = clampN(Math.min(best.topLeft[1], best.bottomRight[1]) / sh);
        const x1 = clampN(Math.max(best.topLeft[0], best.bottomRight[0]) / sw);
        const y1 = clampN(Math.max(best.topLeft[1], best.bottomRight[1]) / sh);
        if (x1 - x0 > 0.05 && y1 - y0 > 0.05) faceBox = { x0, y0, x1, y1 };
        if (best.landmarks && best.landmarks.length >= 4) {
          // urutan BlazeFace: [mata kanan, mata kiri, hidung, mulut, telinga kanan, telinga kiri]
          landmarks = best.landmarks.map((p) => ({ x: clampN(p[0] / sw), y: clampN(p[1] / sh) }));
        }
        faces.forEach((f) => {
          const bx0 = clampN(Math.min(f.topLeft[0], f.bottomRight[0]) / sw);
          const by0 = clampN(Math.min(f.topLeft[1], f.bottomRight[1]) / sh);
          const bx1 = clampN(Math.max(f.topLeft[0], f.bottomRight[0]) / sw);
          const by1 = clampN(Math.max(f.topLeft[1], f.bottomRight[1]) / sh);
          if (bx1 - bx0 > 0.05 && by1 - by0 > 0.05) {
            all.push({ x0: bx0, y0: by0, x1: bx1, y1: by1, landmarks: (f.landmarks || []).map((p) => ({ x: clampN(p[0] / sw), y: clampN(p[1] / sh) })) });
          }
        });
      }
      return { faceBox, landmarks, all };
    },

    /* Analisis gambar: deteksi wajah + klasifikasi adegan/pakaian.
       source: HTMLImageElement | HTMLCanvasElement | dataURL */
    async analyze(source) {
      const ok = await this.ensure();
      if (!ok) return { available: false, error: this.error || 'Model AI tidak dapat dimuat', engine: 'none' };
      const t0 = (typeof performance !== 'undefined' ? performance.now() : Date.now());
      let faces = [], preds = [];
      try { faces = await this._blazeface.estimateFaces(source, false); } catch (e) { faces = []; }
      try { preds = await this._classify(source, 8); } catch (e) { preds = []; }
      const t1 = (typeof performance !== 'undefined' ? performance.now() : Date.now());

      const info = this._faceInfo(faces, source);
      const faceBox = info.faceBox, landmarks = info.landmarks;

      const labels = preds.map((p) => ({ className: p.className, probability: +Number(p.probability).toFixed(4) }));
      const styleVotes = {};
      const makeupSignals = [];
      labels.forEach((p, idx) => {
        const key = p.className.split(',')[0].trim().toLowerCase();
        const styles = CLASS_TO_OUTFIT_STYLES[key];
        if (styles && idx <= 4) styles.forEach((st) => { styleVotes[st] = +((styleVotes[st] || 0) + p.probability * (1 - idx * 0.15)).toFixed(4); });
        if (MAKEUP_CLASSES.indexOf(key) !== -1 && idx <= 4) makeupSignals.push({ label: key, probability: +p.probability.toFixed(4), rank: idx + 1 });
      });
      // MobileNet α0.25 memiliki probabilitas yang tersebar (flat); karena itu sinyal gaya diambil
      // dari label teratas yang termasuk kelas pakaian/aksesori (peringkat 1–3), bukan dari ambang probabilitas.
      let suggestedStyle = null, styleScore = 0, styleRank = null, suggestedLabel = null;
      for (let i = 0; i < Math.min(3, labels.length); i++) {
        const key = labels[i].className.split(',')[0].trim().toLowerCase();
        const styles = CLASS_TO_OUTFIT_STYLES[key];
        if (styles) { suggestedStyle = styles[0]; styleScore = +labels[i].probability.toFixed(4); styleRank = i + 1; suggestedLabel = key; break; }
      }

      return {
        available: true,
        engine: this.ENGINE_NAME,
        backend: this.backend || null,
        faces: faces.length,
        faceProbability: faces.length && faces[0].probability ? +Number(faces[0].probability[0]).toFixed(3) : null,
        faceBox,
        landmarks,
        labels,
        makeupSignals,
        styleVotes,
        suggestedStyle,
        suggestedLabel,
        styleScore: +Number(styleScore).toFixed(4),
        styleRank,
        latencyMs: Math.round(t1 - t0)
      };
    },

    /* Ringkasan singkat untuk ditampilkan di UI */
    describe(ai) {
      if (!ai || !ai.available) return 'Model AI tidak tersedia — memakai analisis heuristik cadangan.';
      const parts = [];
      parts.push('BlazeFace: ' + (ai.faces > 0 ? ai.faces + ' wajah terdeteksi' : 'tidak ada wajah terdeteksi'));
      if (ai.labels && ai.labels.length) {
        parts.push('MobileNet top-3: ' + ai.labels.slice(0, 3).map((l) => l.className.split(',')[0] + ' (' + (l.probability * 100).toFixed(1) + '%)').join(', '));
      }
      if (ai.suggestedStyle) parts.push('sinyal gaya pakaian: ' + ai.suggestedStyle + ' dari label "' + (ai.suggestedLabel || '') + '" (peringkat ' + ai.styleRank + ', p=' + ai.styleScore + ')');
      parts.push('waktu inferensi ' + ai.latencyMs + ' ms');
      return parts.join(' · ');
    }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = AI;
  global.AI = AI;
})(typeof window !== 'undefined' ? window : globalThis);
