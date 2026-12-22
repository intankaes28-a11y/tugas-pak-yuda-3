/* =========================================================
   Dyson AI StyleMatch — Mesin Analisis & Rekomendasi
   - Analisis foto berbasis piksel (warna dominan, heuristik gaya)
   - Mesin skoring rekomendasi sesuai PRD Bab 8
   Catatan: modul ini berjalan sepenuhnya di browser (demo).
   Untuk produksi, fungsi analyzeOutfit/analyzeMakeup dapat
   diganti dengan pemanggilan API computer-vision di backend.
   ========================================================= */
(function (global) {
  'use strict';

  /* ================= Utilitas warna ================= */
  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function parseHex(hex) {
    const h = String(hex || '').replace('#', '').trim();
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return { r: 0, g: 0, b: 0 };
    return { r: parseInt(full.slice(0, 2), 16), g: parseInt(full.slice(2, 4), 16), b: parseInt(full.slice(4, 6), 16) };
  }

  function rgbToHex(r, g, b) {
    const to = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
    return '#' + to(r) + to(g) + to(b);
  }

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const l = (max + min) / 2;
    let h = 0, s = 0;
    const d = max - min;
    if (d !== 0) {
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
      else if (max === g) h = ((b - r) / d + 2) * 60;
      else h = ((r - g) / d + 4) * 60;
    }
    return [h, s, l];
  }

  /* ================= Nama warna (Bahasa Indonesia) ================= */
  function colorName(hex) {
    const { r, g, b } = parseHex(hex);
    const [h, s, l] = rgbToHsl(r, g, b);
    if (l > 0.93) return 'Putih';
    if (l < 0.1) return 'Hitam';
    if (s < 0.12) {
      if (l > 0.74) return 'Abu-abu muda';
      if (l > 0.42) return 'Abu-abu';
      return 'Abu-abu tua';
    }
    if (l > 0.84 && s < 0.4) return 'Krem';
    if (h < 12 || h >= 345) {
      if (l < 0.32 && s < 0.7) return 'Marun';
      if (l > 0.74) return 'Pink';
      return s > 0.6 ? 'Merah' : 'Merah bata';
    }
    if (h < 40) {
      if (l < 0.3) return 'Cokelat tua';
      if (s < 0.5 && l < 0.62) return 'Cokelat';
      if (l > 0.8) return 'Krem';
      if (l > 0.64 && s < 0.7) return 'Kuning muda';
      return s > 0.6 ? 'Oranye' : 'Terakota';
    }
    if (h < 68) {
      if (l > 0.72) return 'Kuning muda';
      if (s < 0.5 && l < 0.55) return 'Oker';
      return 'Kuning';
    }
    if (h < 160) {
      if (l < 0.3) return 'Hijau tua';
      if (l > 0.74) return 'Hijau muda';
      return 'Hijau';
    }
    if (h < 200) return 'Teal';
    if (h < 255) {
      if (l < 0.33) return 'Biru tua';
      if (l > 0.72) return 'Biru muda';
      return 'Biru';
    }
    if (h < 290) return 'Ungu';
    if (l > 0.72) return 'Pink';
    return 'Magenta';
  }

  /* ================= Palet warna ================= */
  function classifyPalette(hex) {
    const { r, g, b } = parseHex(hex);
    const [h, s, l] = rgbToHsl(r, g, b);
    if (s < 0.18 || l > 0.86 || l < 0.1) return 'neutral';
    if (s >= 0.6 && l >= 0.26 && l <= 0.74) return 'bold';
    if (h >= 15 && h <= 62) {
      if (s < 0.56 && l < 0.56) return 'earthy';
      return 'warm';
    }
    if (h < 15 || h >= 330) return s >= 0.6 ? 'bold' : 'warm';
    if (h > 160 && h < 310) return 'cool';
    if (h >= 62 && h <= 160) return l < 0.62 ? 'earthy' : 'cool';
    return 'neutral';
  }

  function hexMeta(hex) {
    const safe = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toLowerCase() : '#cccccc';
    return { hex: safe, name: colorName(safe), palette: classifyPalette(safe) };
  }

  /* ================= Fitur global gambar ================= */
  function imageFeatures(img) {
    const d = img.data, n = img.width * img.height;
    let sSum = 0, lSum = 0, lumSum = 0, lumSq = 0, dark = 0, light = 0, neutral = 0, warm = 0, cool = 0, satPixels = 0;
    const bucketCounts = new Map();
    let step = Math.max(1, Math.floor(n / 20000));
    let count = 0;
    for (let i = 0; i < n; i += step) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
      const [h, s, l] = rgbToHsl(r, g, b);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      sSum += s; lSum += l; lumSum += lum; lumSq += lum * lum;
      if (l < 0.3) dark++;
      if (l > 0.75) light++;
      if (s < 0.18) neutral++;
      if (s >= 0.2 && h >= 15 && h <= 62) warm++;
      if (s >= 0.2 && h > 160 && h < 310) cool++;
      if (s >= 0.35) satPixels++;
      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      bucketCounts.set(key, (bucketCounts.get(key) || 0) + 1);
      count++;
    }
    const avgLum = lumSum / count;
    const lumStd = Math.sqrt(Math.max(0, lumSq / count - avgLum * avgLum)) / 255;
    let significant = 0;
    bucketCounts.forEach((v) => { if (v / count >= 0.02) significant++; });
    return {
      avgSat: sSum / count, avgL: lSum / count, avgLum: avgLum / 255,
      lumStd, darkRatio: dark / count, lightRatio: light / count,
      neutralRatio: neutral / count, warmRatio: warm / count, coolRatio: cool / count,
      satRatio: satPixels / count, colorCount: significant
    };
  }

  /* ================= Ekstraksi warna dominan ================= */
  function extractColors(img, maxColors) {
    maxColors = maxColors || 5;
    const d = img.data, n = img.width * img.height;
    const buckets = new Map();
    for (let i = 0; i < n; i++) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
      const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4);
      let bk = buckets.get(key);
      if (!bk) { bk = { r: 0, g: 0, b: 0, c: 0 }; buckets.set(key, bk); }
      bk.r += r; bk.g += g; bk.b += b; bk.c++;
    }
    const list = Array.from(buckets.values()).sort((a, b) => b.c - a.c);
    const total = n;
    const picked = [];
    for (const bk of list) {
      if (picked.length >= maxColors) break;
      const r = bk.r / bk.c, g = bk.g / bk.c, b = bk.b / bk.c;
      const share = bk.c / total;
      if (share < 0.015) break;
      // Lewati latar belakang yang hampir putih polos bila sudah ada kandidat lain
      if (r > 244 && g > 244 && b > 244 && picked.length > 0) continue;
      let tooClose = false;
      for (const p of picked) {
        const dist = Math.sqrt((p.r - r) ** 2 + (p.g - g) ** 2 + (p.b - b) ** 2);
        if (dist < 52) { tooClose = true; break; }
      }
      if (tooClose) continue;
      picked.push({ r, g, b, share });
    }
    if (!picked.length) picked.push({ r: 200, g: 200, b: 200, share: 1 });
    // normalisasi share terhadap total kandidat terpilih
    const sum = picked.reduce((a, p) => a + p.share, 0) || 1;
    return picked.map((p) => {
      const hex = rgbToHex(p.r, p.g, p.b);
      const meta = hexMeta(hex);
      return { hex, name: meta.name, palette: meta.palette, share: +(p.share / sum).toFixed(3) };
    });
  }

  /* ================= Analisis Outfit ================= */
  function classifyOutfitStyle(f) {
    let style = 'casual', conf = 0.74;
    if (f.avgSat < 0.2) {
      if (f.darkRatio > 0.36 || f.avgL < 0.45) { style = 'formal'; conf = 0.82; }
      else { style = 'minimalist'; conf = 0.8; }
    } else if (f.avgSat > 0.5 && f.colorCount >= 4) {
      style = 'streetwear'; conf = 0.8;
    } else if (f.avgSat > 0.5) {
      style = f.avgL < 0.42 ? 'glam' : 'sporty'; conf = 0.76;
    } else if (f.avgL > 0.72 && f.avgSat < 0.45) {
      style = 'elegant'; conf = 0.76;
    } else if (f.warmRatio > 0.42 && f.avgSat < 0.52) {
      style = f.colorCount >= 3 ? 'bohemian' : 'vintage'; conf = 0.74;
    } else {
      style = 'casual'; conf = 0.7;
    }
    return { style, confidence: +conf.toFixed(2) };
  }

  function aiSnapshot(ai) {
    return {
      available: true,
      engine: ai.engine, backend: ai.backend || null, faces: ai.faces, labels: ai.labels,
      suggestedStyle: ai.suggestedStyle, suggestedLabel: ai.suggestedLabel || null,
      styleScore: ai.styleScore, styleRank: ai.styleRank || null,
      makeupSignals: ai.makeupSignals, latencyMs: ai.latencyMs
    };
  }

  /* ai (opsional) = hasil AI.analyze(): { available, faces, labels, suggestedStyle, styleScore, ... }
     Bila model MobileNetV2 memberi sinyal gaya pakaian yang cukup kuat (>= 0.25),
     gaya outfit diambil dari prediksi model; jika tidak, dipakai heuristik piksel. */
  function analyzeOutfit(img, ai) {
    const f = imageFeatures(img);
    const colors = extractColors(img, 5);
    const cls = classifyOutfitStyle(f);
    let style = cls.style, styleConfidence = cls.confidence, styleSource = 'heuristic';
    if (ai && ai.available && ai.suggestedStyle && (ai.styleRank || 1) <= 3 && ai.styleScore >= 0.015) {
      style = ai.suggestedStyle;
      const rank = ai.styleRank || 1;
      styleConfidence = +clamp(0.78 - (rank - 1) * 0.06 + Math.min(0.08, ai.styleScore), 0.6, 0.9).toFixed(2);
      styleSource = 'mobilenet';
    }
    const topShare = colors[0] ? colors[0].share : 0.5;
    const confidence = +clamp(0.62 + 0.03 * colors.length + (topShare < 0.6 ? 0.08 : 0) + (f.colorCount >= 3 ? 0.04 : 0), 0.6, 0.93).toFixed(2);
    const aiInfo = ai && ai.available ? aiSnapshot(ai) : null;
    return { colors, style, styleConfidence, confidence, styleSource, ai: aiInfo, aiUnavailable: ai && !ai.available ? (ai.error || 'Model AI tidak tersedia') : null };
  }

  /* ================= Analisis Makeup ================= */
  function regionStats(d, w, h, x0, x1, y0, y1, mode) {
    const xa = Math.floor(w * x0), xb = Math.ceil(w * x1), ya = Math.floor(h * y0), yb = Math.ceil(h * y1);
    let count = 0, rSum = 0, gSum = 0, bSum = 0, sSum = 0, lumSum = 0, lumSq = 0, redCount = 0, dramatic = 0, unusual = 0;
    const reds = [];
    for (let y = ya; y < yb; y++) {
      for (let x = xa; x < xb; x++) {
        const i = (y * w + x) * 4;
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const [hh, s, l] = rgbToHsl(r, g, b);
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        count++; rSum += r; gSum += g; bSum += b; sSum += s; lumSum += lum; lumSq += lum * lum;
        const redness = r - (g + b) / 2;
        if (redness > 26) { redCount++; if (mode === 'lip') reds.push({ r, g, b, redness }); }
        // "Dramatis" = gelap (smokey eye) atau warna vivid yang bukan warna kulit/redness alami
        if (l < 0.28 || (s > 0.5 && (redness < 12 || hh < 12 || hh > 335))) dramatic++;
        if (s > 0.3 && ((hh >= 250 && hh <= 330) || (hh >= 70 && hh <= 160))) unusual++;
      }
    }
    count = count || 1;
    const avgLum = lumSum / count;
    return {
      count, avgR: rSum / count, avgG: gSum / count, avgB: bSum / count,
      avgSat: sSum / count, avgLum: avgLum / 255,
      lumStd: Math.sqrt(Math.max(0, lumSq / count - avgLum * avgLum)) / 255,
      redRatio: redCount / count, lipRedness: redCount / count,
      dramaticRatio: dramatic / count, unusualRatio: unusual / count, reds
    };
  }

  function analyzeMakeup(img, ai) {
    const d = img.data, w = img.width, h = img.height;
    const lip = regionStats(d, w, h, 0.34, 0.66, 0.60, 0.84, 'lip');
    const eye = regionStats(d, w, h, 0.26, 0.74, 0.24, 0.48, 'eye');

    // Warna lipstik: rata-rata piksel paling "merah" di area mulut
    let lipHex = null, lipSat = 0, lipRed = 0;
    if (lip.reds.length > lip.count * 0.012) {
      lip.reds.sort((a, b) => b.redness - a.redness);
      const top = lip.reds.slice(0, Math.max(1, Math.floor(lip.reds.length * 0.25)));
      const ar = top.reduce((a, p) => a + p.r, 0) / top.length;
      const ag = top.reduce((a, p) => a + p.g, 0) / top.length;
      const ab = top.reduce((a, p) => a + p.b, 0) / top.length;
      lipHex = rgbToHex(ar, ag, ab);
      const hsl = rgbToHsl(ar, ag, ab);
      lipSat = hsl[1]; lipRed = (ar - (ag + ab) / 2) / 255;
    }

    let style = 'natural', styleConfidence = 0.72;
    if (lipHex && lipSat >= 0.52 && lipRed >= 0.26) { style = 'bold'; styleConfidence = 0.84; }
    else if (eye.dramaticRatio > 0.42 && (eye.avgSat > 0.4 || eye.unusualRatio > 0.28)) { style = 'editorial'; styleConfidence = 0.72; }
    else if ((lipHex && lipSat >= 0.3) || eye.dramaticRatio > 0.2) { style = 'soft-glam'; styleConfidence = 0.78; }
    else { style = 'natural'; styleConfidence = 0.76; }

    // Warna dominan makeup = lipstik + warna dominan foto
    const colors = [];
    if (lipHex) {
      const meta = hexMeta(lipHex);
      colors.push({ hex: meta.hex, name: meta.name, palette: meta.palette, role: 'lip', share: 1 });
    } else {
      // fallback: warna bibir natural
      colors.push({ hex: '#cf8f83', name: 'Nude rosy', palette: 'warm', role: 'lip', share: 1 });
    }
    const general = extractColors(img, 4);
    for (const c of general) {
      if (colors.length >= 4) break;
      if (colors.some((x) => x.hex === c.hex)) continue;
      colors.push({ hex: c.hex, name: c.name, palette: c.palette, role: 'umum', share: c.share });
    }
    const faceDetected = ai && ai.available ? ai.faces > 0 : null;
    let confidence = +clamp(0.66 + (lipHex ? 0.12 : 0) + (eye.lumStd > 0.12 ? 0.05 : 0), 0.6, 0.92).toFixed(2);
    if (faceDetected === false) confidence = Math.min(confidence, 0.66); // tanpa wajah terdeteksi, keyakinan diturunkan
    const lipMeta = colors[0];
    const aiInfo = ai && ai.available ? aiSnapshot(ai) : null;
    return {
      colors, style, styleConfidence, confidence,
      lipColor: { hex: lipMeta.hex, name: lipMeta.name, palette: lipMeta.palette },
      faceDetected, ai: aiInfo, aiUnavailable: ai && !ai.available ? (ai.error || 'Model AI tidak tersedia') : null
    };
  }

  /* ================= Mesin Rekomendasi ================= */
  const ADJ_TYPE = { straight: { wavy: 0.5 }, wavy: { straight: 0.5, curly: 0.5 }, curly: { wavy: 0.5 } };
  const ADJ_LEN = { short: { medium: 0.5 }, medium: { short: 0.5, long: 0.5 }, long: { medium: 0.5 } };

  function factorScores(h, ctx) {
    const { analysisType, analysis, prefs } = ctx;
    const out = {};
    const useOutfit = analysisType !== 'makeup' && analysis.outfit;
    const useMakeup = analysisType !== 'outfit' && analysis.makeup;

    if (useOutfit) {
      const cols = analysis.outfit.colors || [];
      let colorScore = 0.5;
      if (cols.length) {
        const hits = cols.map((c) => (h.palettes.includes(c.palette) ? 1 : 0.12));
        const shares = cols.map((c) => c.share || 1);
        const sumShare = shares.reduce((a, b) => a + b, 0) || 1;
        const weighted = cols.reduce((a, c, i) => a + hits[i] * (shares[i] / sumShare), 0);
        colorScore = 0.5 * Math.max(...hits) + 0.5 * weighted;
      }
      const styleHit = analysis.outfit.style && h.outfitStyles.includes(analysis.outfit.style) ? 1 : 0.2;
      out.outfit = { score: 0.45 * colorScore + 0.55 * styleHit, colorScore, styleHit };
    }
    if (useMakeup) {
      const styleHit = analysis.makeup.style && h.makeupStyles.includes(analysis.makeup.style) ? 1 : 0.2;
      let lipHit = 0.5;
      if (analysis.makeup.lipColor) lipHit = h.palettes.includes(analysis.makeup.lipColor.palette) ? 1 : 0.3;
      out.makeup = { score: 0.6 * styleHit + 0.4 * lipHit, styleHit, lipHit };
    }

    // Preferensi bersifat opsional: bila tidak diisi, faktor dinilai netral (0.6)
    // sehingga tidak mengeliminasi gaya dan tidak mengarang alasan yang tidak relevan.
    const ht = prefs.hairType;
    if (!ht) out.hairType = { score: 0.6, neutral: true };
    else out.hairType = { score: h.hairTypes.includes(ht) ? 1 : Math.max(0, ...h.hairTypes.map((t) => (ADJ_TYPE[ht] && ADJ_TYPE[ht][t]) || 0)) };
    const hl = prefs.hairLength;
    if (!hl) out.hairLength = { score: 0.6, neutral: true };
    else out.hairLength = { score: h.hairLengths.includes(hl) ? 1 : Math.max(0, ...h.hairLengths.map((t) => (ADJ_LEN[hl] && ADJ_LEN[hl][t]) || 0)) };
    out.occasion = { score: !prefs.occasion ? 0.6 : (h.occasions.includes(prefs.occasion) ? 1 : 0.15), neutral: !prefs.occasion };
    out.stylePreference = { score: !prefs.stylePreference ? 0.6 : (h.stylePrefs.includes(prefs.stylePreference) ? 1 : 0.2), neutral: !prefs.stylePreference };
    return out;
  }

  const HOOKS = {
    outfitColor: {
      neutral: 'Palet warna netral ({colors}) pada outfit Anda membuat {name} tampil bersih, elegan, dan mudah dipadukan.',
      warm: 'Warna hangat ({colors}) pada outfit Anda selaras dengan kesan lembut dari {name}.',
      cool: 'Warna dingin ({colors}) pada outfit Anda memberi kontras yang segar dengan {name}.',
      bold: 'Warna mencolok ({colors}) pada outfit Anda berpadu baik dengan karakter {name} yang berani.',
      earthy: 'Nuansa earthy ({colors}) pada outfit Anda cocok dengan suasana natural dari {name}.'
    },
    outfitStyle: {
      formal: 'Gaya berpakaian formal Anda selaras dengan siluet {name} yang rapi dan terstruktur.',
      casual: 'Gaya kasual Anda membuat {name} terasa santai namun tetap terawat.',
      streetwear: 'Nuansa streetwear pada outfit Anda cocok dengan karakter {name} yang modern dan ekspresif.',
      minimalist: 'Prinsip minimalis pada outfit Anda sejalan dengan garis {name} yang bersih.',
      vintage: 'Sentuhan vintage pada outfit Anda berpadu manis dengan gaya {name}.',
      bohemian: 'Gaya bohemian pada outfit Anda melengkapi kesan mengalir dari {name}.',
      sporty: 'Gaya sporty pada outfit Anda cocok dengan {name} yang praktis dan dinamis.',
      elegant: 'Kesan elegan pada outfit Anda selaras dengan {name} yang anggun.',
      glam: 'Tampilan glam pada outfit Anda semakin bersinar dengan {name}.'
    },
    makeup: {
      natural: 'Makeup natural Anda cocok dengan {name} yang tidak berlebihan.',
      'soft-glam': 'Sentuhan soft glam pada makeup Anda terangkat oleh {name}.',
      bold: 'Makeup bold Anda seimbang dengan karakter {name} yang tegas.',
      editorial: 'Makeup editorial Anda mendapatkan bingkai yang tepat dari {name}.'
    },
    hairType: {
      straight: 'Rambut lurus Anda mudah dibentuk mengikuti pola {name}.',
      wavy: 'Tekstur rambut bergelombang Anda sangat mendukung bentuk {name}.',
      curly: 'Pola curl alami Anda menjadi modal utama untuk {name}.'
    },
    hairLength: {
      short: 'Panjang rambut pendek Anda sudah cukup untuk membentuk {name} tanpa tambahan rambut.',
      medium: 'Panjang rambut sedang Anda ideal untuk membentuk {name}.',
      long: 'Panjang rambut Anda yang terurai memberi keleluasaan untuk membentuk {name}.'
    },
    occasion: {
      daily: 'Untuk aktivitas harian, {name} praktis dan tidak memakan waktu lama.',
      work: 'Untuk acara kerja, {name} memberi kesan profesional namun tetap stylish.',
      party: 'Untuk suasana pesta, {name} tampil lebih ekspresif dan menarik perhatian.',
      wedding: 'Untuk acara pernikahan, {name} terasa istimewa dan berkelas.',
      dinner: 'Untuk makan malam, {name} memberi sentuhan rapi yang berkelas.'
    },
    stylePreference: {
      natural: 'Sesuai preferensi gaya Natural yang Anda pilih, {name} tampil apa adanya dan mudah ditata.',
      elegant: 'Preferensi gaya Elegant Anda terwujud lewat siluet {name} yang anggun.',
      glamorous: 'Preferensi gaya Glamorous Anda terlihat dari kesan mewah {name}.',
      casual: 'Sesuai preferensi gaya Casual, {name} terasa santai dan effortless.'
    }
  };

  const FACTOR_KEYS = ['outfit', 'makeup', 'hairType', 'hairLength', 'occasion', 'stylePreference'];

  function recommend(params) {
    const { analysisType, analysis, prefs, catalog, config } = params;
    const weights = (config && config.weights && config.weights[analysisType]) || {};
    const threshold = config && typeof config.threshold === 'number' ? config.threshold : 60;
    const active = catalog.hairstyles.filter((h) => h.active !== false);
    const labels = catalog.labels;

    const all = active.map((h) => {
      const fs = factorScores(h, { analysisType, analysis, prefs });
      let total = 0, usedWeight = 0;
      FACTOR_KEYS.forEach((k) => {
        const w = Number(weights[k]) || 0;
        if (fs[k]) { total += (w / 100) * fs[k].score; usedWeight += w; }
      });
      const score = usedWeight > 0 ? clamp(total / (usedWeight / 100), 0, 1) : 0;
      const eligible = !(fs.hairType.score === 0 || fs.hairLength.score === 0);
      return { h, fs, score: Math.round(score * 100), eligible, reasons: [] };
    }).sort((a, b) => b.score - a.score || a.h.name.localeCompare(b.h.name));

    const eligible = all.filter((x) => x.eligible);
    const topEligible = eligible.length ? eligible[0].score : 0;
    const closestMode = eligible.length < 3 || topEligible < threshold;
    const picked = closestMode ? all.slice(0, 3) : eligible.slice(0, 3);

    const colorText = (outfit) => {
      const cols = (outfit.colors || []).slice(0, 3).map((c) => c.name.toLowerCase());
      if (!cols.length) return 'netral';
      // hilangkan duplikat nama
      const uniq = cols.filter((c, i) => cols.indexOf(c) === i);
      return uniq.length > 1 ? uniq.slice(0, -1).join(', ') + ' dan ' + uniq[uniq.length - 1] : uniq[0];
    };

    picked.forEach((item) => {
      const h = item.h;
      const cand = [];
      const replace = (s) => s.replace(/\{name\}/g, h.name).replace(/\{colors\}/g, colorText(analysis.outfit || {}));
      const wOf = (k) => Number(weights[k]) || 0;

      // Outfit
      if (item.fs.outfit) {
        const { score, colorScore, styleHit } = item.fs.outfit;
        if (analysis.outfit.colors && analysis.outfit.colors.length) {
          // palet dominan untuk hook
          const best = analysis.outfit.colors
            .filter((c) => h.palettes.includes(c.palette))
            .sort((a, b) => (b.share || 0) - (a.share || 0))[0];
          if (best && HOOKS.outfitColor[best.palette]) {
            cand.push({ factor: 'outfit', w: wOf('outfit') * (0.45 * colorScore), text: replace(HOOKS.outfitColor[best.palette]) });
          }
        }
        if (styleHit === 1 && HOOKS.outfitStyle[analysis.outfit.style]) {
          cand.push({ factor: 'outfit', w: wOf('outfit') * 0.55, text: replace(HOOKS.outfitStyle[analysis.outfit.style]) });
        }
      }
      // Makeup
      if (item.fs.makeup && item.fs.makeup.styleHit === 1 && HOOKS.makeup[analysis.makeup.style]) {
        cand.push({ factor: 'makeup', w: wOf('makeup') * 0.6, text: replace(HOOKS.makeup[analysis.makeup.style]) });
      }
      // Hair type
      if (item.fs.hairType.score === 1 && HOOKS.hairType[prefs.hairType]) {
        cand.push({ factor: 'hairType', w: wOf('hairType'), text: replace(HOOKS.hairType[prefs.hairType]) });
      }
      // Hair length
      if (item.fs.hairLength.score === 1 && HOOKS.hairLength[prefs.hairLength]) {
        cand.push({ factor: 'hairLength', w: wOf('hairLength'), text: replace(HOOKS.hairLength[prefs.hairLength]) });
      }
      // Occasion
      if (item.fs.occasion.score === 1 && HOOKS.occasion[prefs.occasion]) {
        cand.push({ factor: 'occasion', w: wOf('occasion'), text: replace(HOOKS.occasion[prefs.occasion]) });
      }
      // Style preference
      if (item.fs.stylePreference.score === 1 && HOOKS.stylePreference[prefs.stylePreference]) {
        cand.push({ factor: 'stylePreference', w: wOf('stylePreference'), text: replace(HOOKS.stylePreference[prefs.stylePreference]) });
      }

      cand.sort((a, b) => b.w - a.w);
      const reasons = cand.slice(0, 2).map((c) => c.text);
      // Lengkapi dengan highlight khas hairstyle hingga minimal 3 poin (atau 2 bila faktor kurang)
      if (reasons.length < 3) reasons.push(h.highlight);
      if (reasons.length < 2) reasons.push('Gaya ini tetap dapat dipertimbangkan sebagai alternatif terdekat yang paling mendekati preferensi Anda.');
      item.reasons = reasons.slice(0, 3);
      item.closest = closestMode && (!item.eligible || item.score < threshold);
    });

    let note = '';
    if (closestMode) {
      const parts = [];
      if (prefs.hairType && labels.hairType[prefs.hairType]) parts.push(labels.hairType[prefs.hairType] + ' hair');
      if (prefs.hairLength && labels.hairLength[prefs.hairLength]) parts.push('panjang ' + labels.hairLength[prefs.hairLength].toLowerCase());
      if (prefs.occasion && labels.occasion[prefs.occasion]) parts.push('acara ' + labels.occasion[prefs.occasion]);
      const condText = parts.length ? parts.join(', ') : 'preferensi Anda';
      if (active.length < 3) {
        note = `Katalog aktif saat ini hanya memiliki ${active.length} gaya, sehingga rekomendasi ditampilkan seadanya.`;
      } else if (eligible.length < 3) {
        note = `Belum ada cukup gaya di katalog yang sepenuhnya cocok dengan ${condText}. Berikut alternatif terdekat yang paling mendekati preferensi Anda.`;
      } else {
        note = `Belum ada gaya yang mencapai tingkat kecocokan ideal (≥ ${threshold}%) untuk ${condText}. Berikut alternatif terdekat yang paling mendekati.`;
      }
    }

    return {
      items: picked.map((p) => ({ hairstyleId: p.h.id, score: p.score, reasons: p.reasons, closest: !!p.closest, eligible: p.eligible })),
      closestMode, note, threshold, eligibleCount: eligible.length
    };
  }

  function cloneConfig(c) { return JSON.parse(JSON.stringify(c)); }

  const Engine = {
    parseHex, rgbToHex, rgbToHsl, colorName, classifyPalette, hexMeta,
    imageFeatures, extractColors, analyzeOutfit, analyzeMakeup, classifyOutfitStyle,
    recommend, cloneConfig, HOOKS, ADJ_TYPE, ADJ_LEN
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Engine;
  global.Engine = Engine;
})(typeof window !== 'undefined' ? window : globalThis);
