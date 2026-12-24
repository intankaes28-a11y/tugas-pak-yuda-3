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
    let earth = 0, pastel = 0, pink = 0, denim = 0;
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
      // Ciri tambahan untuk 21 gaya outfit (aesthetic)
      if (s >= 0.18 && s < 0.66 && h >= 12 && h <= 58 && l >= 0.12 && l < 0.62) earth++;       // kulit, cokelat, krem tua, olive
      if (l > 0.74 && s >= 0.1 && s < 0.5) pastel++;                                            // pastel / lembut
      if (s >= 0.16 && l >= 0.45 && (h >= 295 || h < 10)) pink++;                               // pink / lilac / merah muda
      if (s >= 0.16 && s < 0.66 && h >= 195 && h <= 252 && l >= 0.18 && l < 0.72) denim++;      // biru denim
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
      satRatio: satPixels / count, colorCount: significant,
      earthRatio: earth / count, pastelRatio: pastel / count, pinkRatio: pink / count, denimRatio: denim / count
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

  /* ================= Analisis Outfit (21 gaya / aesthetic) =================
     Fitur warna outfit diukur dari piksel (kecerahan, saturasi, kontras, keragaman warna, netral,
     gelap, terang, hangat, dingin, earthy, pastel, pink, denim) lalu dicocokkan ke 21 profil gaya
     outfit. Bila MobileNet memberi label pakaian (suit, jean, gown, cardigan, miniskirt, cowboy boot,
     sweatshirt, sneaker, dll.) sebagai sinyal tambahan, skor digabung (bobot 35% label model). */

  const OUTFIT_STYLES = ['clean-girl', 'old-money', 'stockholm', 'city-girl', 'soft-casual', 'rich-girl', 'preppy', 'romantic-minimal', 'coquette', 'cottage-girl', 'dreamy-dress', 'vintage', 'y2k', 'streetwear', 'urban-edge', 'sporty-luxe', 'baggy', 'casual-cool', 'gothic', 'baddie', 'cowgirl'];
  const OUTFIT_FEATURE_WEIGHTS = { brightness: 1.0, saturation: 1.2, contrast: 0.8, variety: 0.8, neutral: 1.3, dark: 1.2, light: 1.0, warm: 1.0, cool: 0.8, earth: 1.1, pastel: 1.0, pink: 1.1, denim: 1.2 };
  const OUTFIT_FEATURE_SIGMA = { brightness: 0.20, saturation: 0.20, contrast: 0.22, variety: 0.25, neutral: 0.22, dark: 0.20, light: 0.20, warm: 0.25, cool: 0.25, earth: 0.20, pastel: 0.20, pink: 0.18, denim: 0.20 };
  const OUTFIT_PROFILES = {
    'clean-girl':       { brightness: 0.78, saturation: 0.15, contrast: 0.25, variety: 0.30, neutral: 0.75, dark: 0.08, light: 0.45, warm: 0.50, cool: 0.25, earth: 0.15, pastel: 0.20, pink: 0.10, denim: 0.15 },
    'old-money':        { brightness: 0.62, saturation: 0.22, contrast: 0.30, variety: 0.35, neutral: 0.70, dark: 0.20, light: 0.25, warm: 0.62, cool: 0.20, earth: 0.35, pastel: 0.10, pink: 0.05, denim: 0.10 },
    'stockholm':        { brightness: 0.55, saturation: 0.10, contrast: 0.45, variety: 0.25, neutral: 0.85, dark: 0.45, light: 0.30, warm: 0.35, cool: 0.30, earth: 0.10, pastel: 0.05, pink: 0.03, denim: 0.08 },
    'city-girl':        { brightness: 0.58, saturation: 0.20, contrast: 0.38, variety: 0.40, neutral: 0.60, dark: 0.40, light: 0.20, warm: 0.45, cool: 0.20, earth: 0.40, pastel: 0.08, pink: 0.05, denim: 0.30 },
    'soft-casual':      { brightness: 0.72, saturation: 0.22, contrast: 0.28, variety: 0.35, neutral: 0.55, dark: 0.12, light: 0.35, warm: 0.45, cool: 0.35, earth: 0.15, pastel: 0.35, pink: 0.10, denim: 0.50 },
    'rich-girl':        { brightness: 0.82, saturation: 0.14, contrast: 0.22, variety: 0.30, neutral: 0.78, dark: 0.05, light: 0.55, warm: 0.55, cool: 0.20, earth: 0.20, pastel: 0.25, pink: 0.20, denim: 0.08 },
    'preppy':           { brightness: 0.55, saturation: 0.28, contrast: 0.36, variety: 0.45, neutral: 0.50, dark: 0.30, light: 0.20, warm: 0.45, cool: 0.25, earth: 0.35, pastel: 0.10, pink: 0.05, denim: 0.15 },
    'romantic-minimal': { brightness: 0.68, saturation: 0.20, contrast: 0.32, variety: 0.30, neutral: 0.65, dark: 0.20, light: 0.30, warm: 0.50, cool: 0.20, earth: 0.30, pastel: 0.15, pink: 0.08, denim: 0.15 },
    'coquette':         { brightness: 0.76, saturation: 0.32, contrast: 0.26, variety: 0.40, neutral: 0.30, dark: 0.08, light: 0.45, warm: 0.42, cool: 0.25, earth: 0.10, pastel: 0.55, pink: 0.55, denim: 0.10 },
    'cottage-girl':     { brightness: 0.72, saturation: 0.30, contrast: 0.30, variety: 0.55, neutral: 0.35, dark: 0.15, light: 0.35, warm: 0.55, cool: 0.20, earth: 0.30, pastel: 0.35, pink: 0.25, denim: 0.08 },
    'dreamy-dress':     { brightness: 0.78, saturation: 0.36, contrast: 0.30, variety: 0.60, neutral: 0.30, dark: 0.10, light: 0.42, warm: 0.55, cool: 0.20, earth: 0.15, pastel: 0.50, pink: 0.30, denim: 0.05 },
    'vintage':          { brightness: 0.48, saturation: 0.38, contrast: 0.36, variety: 0.50, neutral: 0.35, dark: 0.30, light: 0.12, warm: 0.62, cool: 0.15, earth: 0.50, pastel: 0.08, pink: 0.05, denim: 0.35 },
    'y2k':              { brightness: 0.50, saturation: 0.34, contrast: 0.40, variety: 0.45, neutral: 0.35, dark: 0.35, light: 0.15, warm: 0.38, cool: 0.35, earth: 0.15, pastel: 0.12, pink: 0.15, denim: 0.55 },
    'streetwear':       { brightness: 0.32, saturation: 0.22, contrast: 0.35, variety: 0.35, neutral: 0.60, dark: 0.60, light: 0.08, warm: 0.25, cool: 0.25, earth: 0.10, pastel: 0.04, pink: 0.04, denim: 0.12 },
    'urban-edge':       { brightness: 0.34, saturation: 0.20, contrast: 0.42, variety: 0.30, neutral: 0.60, dark: 0.62, light: 0.08, warm: 0.50, cool: 0.15, earth: 0.45, pastel: 0.03, pink: 0.03, denim: 0.15 },
    'sporty-luxe':      { brightness: 0.50, saturation: 0.16, contrast: 0.36, variety: 0.25, neutral: 0.72, dark: 0.40, light: 0.22, warm: 0.35, cool: 0.25, earth: 0.08, pastel: 0.04, pink: 0.03, denim: 0.15 },
    'baggy':            { brightness: 0.48, saturation: 0.30, contrast: 0.30, variety: 0.35, neutral: 0.25, dark: 0.35, light: 0.15, warm: 0.30, cool: 0.50, earth: 0.08, pastel: 0.10, pink: 0.06, denim: 0.58 },
    'casual-cool':      { brightness: 0.52, saturation: 0.48, contrast: 0.38, variety: 0.45, neutral: 0.30, dark: 0.28, light: 0.15, warm: 0.55, cool: 0.15, earth: 0.10, pastel: 0.05, pink: 0.20, denim: 0.45 },
    'gothic':           { brightness: 0.16, saturation: 0.12, contrast: 0.32, variety: 0.20, neutral: 0.55, dark: 0.85, light: 0.04, warm: 0.20, cool: 0.20, earth: 0.06, pastel: 0.02, pink: 0.03, denim: 0.03 },
    'baddie':           { brightness: 0.30, saturation: 0.16, contrast: 0.42, variety: 0.30, neutral: 0.55, dark: 0.68, light: 0.06, warm: 0.50, cool: 0.15, earth: 0.45, pastel: 0.03, pink: 0.04, denim: 0.08 },
    'cowgirl':          { brightness: 0.48, saturation: 0.42, contrast: 0.36, variety: 0.45, neutral: 0.22, dark: 0.28, light: 0.12, warm: 0.62, cool: 0.30, earth: 0.50, pastel: 0.05, pink: 0.05, denim: 0.42 }
  };

  /* ===== Outfit PRIYA (8 gaya) — dipakai hanya saat gender = pria =====
     Taksonomi terpisah dari 21 gaya wanita supaya analisis outfit pria lebih sensitif:
     tidak ada "coquette/baddie/clean-girl" untuk pria, melainkan gaya pakaian pria yang
     relevan (streetwear, smart casual, formal, casual minimal, sporty, urban, baggy, vintage). */
  const MEN_OUTFIT_STYLES = ['m-streetwear', 'm-smart', 'm-formal', 'm-casual', 'm-sporty', 'm-urban', 'm-relaxed', 'm-vintage'];
  const MEN_OUTFIT_PROFILES = {
    'm-streetwear': { brightness: 0.32, saturation: 0.28, contrast: 0.40, variety: 0.45, neutral: 0.45, dark: 0.55, light: 0.08, warm: 0.35, cool: 0.35, earth: 0.15, pastel: 0.06, pink: 0.08, denim: 0.35 },
    'm-smart':      { brightness: 0.58, saturation: 0.16, contrast: 0.30, variety: 0.28, neutral: 0.72, dark: 0.26, light: 0.25, warm: 0.48, cool: 0.22, earth: 0.28, pastel: 0.08, pink: 0.03, denim: 0.12 },
    'm-formal':     { brightness: 0.38, saturation: 0.10, contrast: 0.32, variety: 0.22, neutral: 0.82, dark: 0.55, light: 0.12, warm: 0.30, cool: 0.30, earth: 0.15, pastel: 0.04, pink: 0.02, denim: 0.06 },
    'm-casual':     { brightness: 0.72, saturation: 0.22, contrast: 0.28, variety: 0.35, neutral: 0.55, dark: 0.12, light: 0.35, warm: 0.42, cool: 0.35, earth: 0.15, pastel: 0.30, pink: 0.08, denim: 0.48 },
    'm-sporty':     { brightness: 0.55, saturation: 0.38, contrast: 0.42, variety: 0.45, neutral: 0.35, dark: 0.25, light: 0.20, warm: 0.35, cool: 0.38, earth: 0.10, pastel: 0.10, pink: 0.10, denim: 0.25 },
    'm-urban':      { brightness: 0.30, saturation: 0.12, contrast: 0.44, variety: 0.25, neutral: 0.62, dark: 0.68, light: 0.06, warm: 0.30, cool: 0.25, earth: 0.15, pastel: 0.03, pink: 0.03, denim: 0.15 },
    'm-relaxed':    { brightness: 0.48, saturation: 0.30, contrast: 0.32, variety: 0.32, neutral: 0.25, dark: 0.32, light: 0.15, warm: 0.32, cool: 0.50, earth: 0.10, pastel: 0.10, pink: 0.06, denim: 0.60 },
    'm-vintage':    { brightness: 0.48, saturation: 0.38, contrast: 0.36, variety: 0.50, neutral: 0.35, dark: 0.30, light: 0.12, warm: 0.60, cool: 0.15, earth: 0.50, pastel: 0.08, pink: 0.05, denim: 0.32 }
  };
  /* Pemetaan label pakaian/aksesori MobileNet (Top-5) -> gaya outfit pria. */
  const MEN_CLASS_TO_OUTFIT = {
    'suit': ['m-formal', 'm-smart'], 'trench coat': ['m-smart', 'm-formal'], 'bow tie': ['m-formal', 'm-smart'],
    'military uniform': ['m-formal', 'm-urban'], 'academic gown': ['m-formal', 'm-smart'], 'vestment': ['m-formal', 'm-vintage'],
    'cardigan': ['m-smart', 'm-vintage'], 'scarf': ['m-smart', 'm-vintage'], 'stole': ['m-smart', 'm-vintage'],
    'fur coat': ['m-vintage', 'm-smart'], 'poncho': ['m-vintage', 'm-relaxed'],
    'jean': ['m-casual', 'm-relaxed', 'm-streetwear'], 'sweatshirt': ['m-streetwear', 'm-relaxed', 'm-sporty'],
    'jersey': ['m-sporty', 'm-streetwear'], 'running shoe': ['m-sporty', 'm-casual'], 'sandal': ['m-casual'],
    'clog': ['m-casual', 'm-relaxed'], 'backpack': ['m-streetwear', 'm-casual'], 'sunglasses': ['m-streetwear', 'm-urban'],
    'cowboy boot': ['m-vintage', 'm-relaxed'], 'overskirt': ['m-vintage'], 'apron': ['m-casual', 'm-vintage'],
    'overall': ['m-relaxed', 'm-casual'], 'sarong': ['m-casual', 'm-relaxed'], 'kimono': ['m-vintage', 'm-smart'],
    'miniskirt': [''], 'gown': [''], 'hoopskirt': [''], 'bikini': [''], 'brassiere': [''], 'maillot': ['']
  };
  function menVotesFromLabels(labels) {
    const votes = {};
    (labels || []).slice(0, 5).forEach((p, idx) => {
      const key = String(p.className || '').split(',')[0].trim().toLowerCase();
      const styles = MEN_CLASS_TO_OUTFIT[key];
      if (styles && idx <= 4) styles.forEach((st) => { if (st) votes[st] = +((votes[st] || 0) + p.probability * (1 - idx * 0.15)).toFixed(4); });
    });
    return votes;
  }

  /* Vektor fitur outfit dari gambar (0..1). */
  function extractOutfitFeatures(img) {
    const f = imageFeatures(img);
    return {
      brightness: +clamp(f.avgLum, 0, 1).toFixed(3),
      saturation: +clamp(f.avgSat, 0, 1).toFixed(3),
      contrast: +clamp(f.lumStd / 0.3, 0, 1).toFixed(3),
      variety: +clamp((f.colorCount - 1) / 6, 0, 1).toFixed(3),
      neutral: +clamp(f.neutralRatio, 0, 1).toFixed(3),
      dark: +clamp(f.darkRatio, 0, 1).toFixed(3),
      light: +clamp(f.lightRatio, 0, 1).toFixed(3),
      warm: +clamp(f.warmRatio, 0, 1).toFixed(3),
      cool: +clamp(f.coolRatio, 0, 1).toFixed(3),
      earth: +clamp(f.earthRatio * 1.6, 0, 1).toFixed(3),
      pastel: +clamp(f.pastelRatio * 1.5, 0, 1).toFixed(3),
      pink: +clamp(f.pinkRatio * 2.0, 0, 1).toFixed(3),
      denim: +clamp(f.denimRatio * 2.4, 0, 1).toFixed(3)
    };
  }

  /* Klasifikasi gaya outfit: profil fitur + (opsional) suara label pakaian MobileNet.
     f = fitur outfit; styleVotes = { gaya: skor } dari ai.js */
  function classifyOutfitStyle(f, styleVotes, gender) {
    const isMale = gender === 'male';
    const styles = isMale ? MEN_OUTFIT_STYLES : OUTFIT_STYLES;
    const profiles = isMale ? MEN_OUTFIT_PROFILES : OUTFIT_PROFILES;
    const keys = Object.keys(OUTFIT_FEATURE_WEIGHTS);
    const votes = styleVotes || {};
    let maxVote = 0; Object.keys(votes).forEach((k) => { if (votes[k] > maxVote) maxVote = votes[k]; });
    const hasVotes = maxVote > 0;
    const lambda = hasVotes ? 0.35 : 0;
    const scored = styles.map((style) => {
      const prof = profiles[style];
      let num = 0, den = 0;
      keys.forEach((k) => {
        const w = OUTFIT_FEATURE_WEIGHTS[k], sg = OUTFIT_FEATURE_SIGMA[k] || 0.22;
        const v = clamp(Number(f[k]) || 0, 0, 1);
        num += w * Math.exp(-((v - prof[k]) * (v - prof[k])) / (2 * sg * sg));
        den += w;
      });
      const profileScore = num / den;
      const voteScore = hasVotes ? clamp((votes[style] || 0) / maxVote, 0, 1) : 0;
      return { style, score: +((1 - lambda) * profileScore + lambda * voteScore).toFixed(4), profileScore: +profileScore.toFixed(4), voteScore: +voteScore.toFixed(3) };
    }).sort((a, b) => b.score - a.score);
    const top = scored[0], second = scored[1] || { score: 0 };
    const confidence = +clamp(0.55 + (top.score - second.score) * 2.6 + top.score * 0.13, 0.55, 0.93).toFixed(2);
    return { style: top.style, confidence, candidates: scored.slice(0, 3), usedModelVotes: hasVotes };
  }

  function aiSnapshot(ai) {
    return {
      available: true,
      engine: ai.engine, backend: ai.backend || null, faces: ai.faces, labels: ai.labels,
      faceBox: ai.faceBox || null, landmarks: ai.landmarks || null,
      suggestedStyle: ai.suggestedStyle, suggestedLabel: ai.suggestedLabel || null,
      styleScore: ai.styleScore, styleRank: ai.styleRank || null,
      makeupSignals: ai.makeupSignals, latencyMs: ai.latencyMs
    };
  }

  /* ai (opsional) = hasil AI.analyze(): { available, faces, labels, styleVotes, suggestedStyle, ... }
     gender (opsional, default 'female') = 'male' memakai taksonomi outfit pria (8 gaya) + pemetaan label pria. */
  function analyzeOutfit(img, ai, gender) {
    const isMale = gender === 'male';
    const f = extractOutfitFeatures(img);
    const colors = extractColors(img, 5);
    const votes = !ai || !ai.available ? {} : (isMale ? menVotesFromLabels(ai.labels) : (ai.styleVotes || {}));
    const cls = classifyOutfitStyle(f, votes, isMale ? 'male' : 'female');
    const styleSource = cls.usedModelVotes ? 'profile+mobilenet' : 'profile';
    const topShare = colors[0] ? colors[0].share : 0.5;
    const confidence = +clamp(0.6 + 0.03 * colors.length + (topShare < 0.6 ? 0.06 : 0) + (f.variety >= 0.3 ? 0.03 : 0), 0.6, 0.9).toFixed(2);
    const aiInfo = ai && ai.available ? aiSnapshot(ai) : null;
    return {
      colors, style: cls.style, styleConfidence: cls.confidence, confidence, styleSource,
      features: f, styleCandidates: cls.candidates,
      item: '', gender: isMale ? 'male' : 'female',
      ai: aiInfo, aiUnavailable: ai && !ai.available ? (ai.error || 'Model AI tidak tersedia') : null
    };
  }

  /* ================= Analisis Makeup (17 gaya) =================
     Fitur diukur per area wajah (kotak wajah & landmark dari BlazeFace bila tersedia):
     lipSat/lipLight/lipRed/gloss (bibir), smoke/shimmer (mata), blush (pipi vs dahi),
     warmth (tonhangat–dingin), brow (kontras alis), brightness & contrast (kulit).
     Setiap gaya makeup memiliki "profil" nilai target; gaya dengan skor kemiripan
     tertinggi dipilih, dengan keyakinan berdasarkan selisih skor teratas. */

  const MAKEUP_STYLES = ['natural', 'clean-girl', 'korean', 'douyin', 'igari', 'coquette', 'doll', 'gyaru', 'y2k', 'latte', 'vanilla', 'soft', 'downtown', 'grunge', 'latina', 'baddie', 'dark-feminine'];

  /* Bobot fitur (dibagi bersama semua profil) dan nilai target per gaya makeup. */
  const MAKEUP_FEATURE_WEIGHTS = {
    lipSat: 1.3, lipLight: 1.0, lipRed: 1.2, smoke: 1.5, shimmer: 0.9, gloss: 0.9,
    blush: 1.3, warmth: 0.8, brow: 1.1, brightness: 0.7, contrast: 0.8
  };
  const MAKEUP_FEATURE_SIGMA = { lipSat: 0.24, lipLight: 0.22, lipRed: 0.24, smoke: 0.26, shimmer: 0.26, gloss: 0.26, blush: 0.26, warmth: 0.34, brow: 0.28, brightness: 0.24, contrast: 0.24 };
  const MAKEUP_PROFILES = {
    'natural':       { lipSat: 0.28, lipLight: 0.62, lipRed: 0.26, smoke: 0.03, shimmer: 0.10, gloss: 0.10, blush: 0.10, warmth: 0.48, brow: 0.28, brightness: 0.62, contrast: 0.22 },
    'clean-girl':    { lipSat: 0.40, lipLight: 0.70, lipRed: 0.34, smoke: 0.04, shimmer: 0.14, gloss: 0.40, blush: 0.26, warmth: 0.50, brow: 0.40, brightness: 0.72, contrast: 0.24 },
    'korean':        { lipSat: 0.52, lipLight: 0.68, lipRed: 0.50, smoke: 0.05, shimmer: 0.16, gloss: 0.42, blush: 0.24, warmth: 0.42, brow: 0.28, brightness: 0.72, contrast: 0.24 },
    'douyin':        { lipSat: 0.58, lipLight: 0.58, lipRed: 0.60, smoke: 0.07, shimmer: 0.36, gloss: 0.46, blush: 0.28, warmth: 0.42, brow: 0.30, brightness: 0.72, contrast: 0.30 },
    'igari':         { lipSat: 0.46, lipLight: 0.66, lipRed: 0.46, smoke: 0.04, shimmer: 0.12, gloss: 0.32, blush: 0.70, warmth: 0.48, brow: 0.25, brightness: 0.70, contrast: 0.24 },
    'coquette':      { lipSat: 0.54, lipLight: 0.68, lipRed: 0.52, smoke: 0.06, shimmer: 0.16, gloss: 0.44, blush: 0.56, warmth: 0.44, brow: 0.28, brightness: 0.74, contrast: 0.24 },
    'doll':          { lipSat: 0.54, lipLight: 0.62, lipRed: 0.50, smoke: 0.42, shimmer: 0.30, gloss: 0.44, blush: 0.34, warmth: 0.42, brow: 0.36, brightness: 0.68, contrast: 0.38 },
    'gyaru':         { lipSat: 0.48, lipLight: 0.58, lipRed: 0.42, smoke: 0.64, shimmer: 0.34, gloss: 0.30, blush: 0.32, warmth: 0.62, brow: 0.50, brightness: 0.52, contrast: 0.46 },
    'y2k':           { lipSat: 0.56, lipLight: 0.62, lipRed: 0.50, smoke: 0.34, shimmer: 0.60, gloss: 0.64, blush: 0.24, warmth: 0.46, brow: 0.26, brightness: 0.62, contrast: 0.36 },
    'latte':         { lipSat: 0.36, lipLight: 0.52, lipRed: 0.36, smoke: 0.16, shimmer: 0.10, gloss: 0.14, blush: 0.22, warmth: 0.72, brow: 0.46, brightness: 0.56, contrast: 0.30 },
    'vanilla':       { lipSat: 0.30, lipLight: 0.66, lipRed: 0.34, smoke: 0.08, shimmer: 0.14, gloss: 0.30, blush: 0.28, warmth: 0.62, brow: 0.36, brightness: 0.70, contrast: 0.24 },
    'soft':          { lipSat: 0.46, lipLight: 0.60, lipRed: 0.46, smoke: 0.18, shimmer: 0.16, gloss: 0.20, blush: 0.32, warmth: 0.52, brow: 0.40, brightness: 0.62, contrast: 0.30 },
    'downtown':      { lipSat: 0.36, lipLight: 0.50, lipRed: 0.32, smoke: 0.46, shimmer: 0.14, gloss: 0.12, blush: 0.18, warmth: 0.32, brow: 0.50, brightness: 0.50, contrast: 0.38 },
    'grunge':        { lipSat: 0.30, lipLight: 0.42, lipRed: 0.30, smoke: 0.80, shimmer: 0.10, gloss: 0.06, blush: 0.10, warmth: 0.36, brow: 0.56, brightness: 0.40, contrast: 0.52 },
    'latina':        { lipSat: 0.56, lipLight: 0.50, lipRed: 0.54, smoke: 0.36, shimmer: 0.14, gloss: 0.12, blush: 0.38, warmth: 0.70, brow: 0.74, brightness: 0.56, contrast: 0.42 },
    'baddie':        { lipSat: 0.64, lipLight: 0.48, lipRed: 0.60, smoke: 0.46, shimmer: 0.18, gloss: 0.10, blush: 0.38, warmth: 0.60, brow: 0.72, brightness: 0.58, contrast: 0.46 },
    'dark-feminine': { lipSat: 0.58, lipLight: 0.34, lipRed: 0.52, smoke: 0.68, shimmer: 0.12, gloss: 0.10, blush: 0.20, warmth: 0.42, brow: 0.62, brightness: 0.44, contrast: 0.50 }
  };

  /* Klasifikasi gaya makeup dari vektor fitur (0..1) → { style, confidence, candidates[] }. */
  function classifyMakeupStyle(features) {
    const f = features || {};
    const keys = Object.keys(MAKEUP_FEATURE_WEIGHTS);
    const scored = MAKEUP_STYLES.map((style) => {
      const prof = MAKEUP_PROFILES[style];
      let num = 0, den = 0;
      keys.forEach((k) => {
        const w = MAKEUP_FEATURE_WEIGHTS[k], sg = MAKEUP_FEATURE_SIGMA[k] || 0.24;
        const v = clamp(Number(f[k]) || 0, 0, 1);
        num += w * Math.exp(-((v - prof[k]) * (v - prof[k])) / (2 * sg * sg));
        den += w;
      });
      return { style, score: +(num / den).toFixed(4) };
    }).sort((a, b) => b.score - a.score);
    // Aturan dominasi bibir: bibir merah pekat (lipRed >= 0,85 & saturasi >= 0,62) harus menghasilkan
    // gaya yang memang mengutamakan bibir tegas — gaya "natural/bersih" tidak boleh menang hanya
    // karena area mata/alis tidak terlihat jelas pada foto.
    let ranked = scored;
    if (clamp(Number(f.lipRed) || 0, 0, 1) >= 0.85 && clamp(Number(f.lipSat) || 0, 0, 1) >= 0.62) {
      const boldLip = scored.filter((x) => MAKEUP_PROFILES[x.style].lipRed >= 0.5);
      if (boldLip.length >= 3) ranked = boldLip.concat(scored.filter((x) => boldLip.indexOf(x) === -1));
    }
    const top = ranked[0], second = ranked[1] || { score: 0 };
    const margin = top.score - second.score;
    const confidence = +clamp(0.55 + margin * 3.2 + top.score * 0.12, 0.55, 0.93).toFixed(2);
    return { style: top.style, confidence, candidates: scored.slice(0, 3) };
  }

  /* Akumulasi statistik piksel pada area (koordinat relatif 0..1 terhadap gambar). */
  function regionAcc(d, w, h, x0, x1, y0, y1) {
    const xa = Math.max(0, Math.floor(w * x0)), xb = Math.min(w, Math.ceil(w * x1));
    const ya = Math.max(0, Math.floor(h * y0)), yb = Math.min(h, Math.ceil(h * y1));
    let n = 0, rS = 0, gS = 0, bS = 0, lumS = 0, lumSq = 0, satS = 0, redS = 0, dark = 0, bright = 0, warm = 0, cool = 0;
    for (let y = ya; y < yb; y++) {
      for (let x = xa; x < xb; x++) {
        const i = (y * w + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
        const hsl = rgbToHsl(r, g, b), hh = hsl[0], s = hsl[1];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        n++; rS += r; gS += g; bS += b; lumS += lum; lumSq += lum * lum; satS += s; redS += r - (g + b) / 2;
        if (lum < 78) dark++;
        if (lum > 212) bright++;
        if (s > 0.16 && hh >= 8 && hh <= 58) warm++;
        if (s > 0.14 && hh >= 175 && hh <= 310) cool++;
      }
    }
    n = n || 1;
    const avgLum = lumS / n;
    return {
      n, lum: avgLum / 255, std: Math.sqrt(Math.max(0, lumSq / n - avgLum * avgLum)) / 255,
      sat: satS / n, redness: redS / n, darkFrac: dark / n, brightFrac: bright / n, warmFrac: warm / n, coolFrac: cool / n
    };
  }

  /* Ambil warna bibir dari piksel paling "merah" pada area mulut. */
  function lipFromRegion(d, w, h, x0, x1, y0, y1) {
    const xa = Math.max(0, Math.floor(w * x0)), xb = Math.min(w, Math.ceil(w * x1));
    const ya = Math.max(0, Math.floor(h * y0)), yb = Math.min(h, Math.ceil(h * y1));
    let n = 0, glossy = 0; const reds = [];
    for (let y = ya; y < yb; y++) {
      for (let x = xa; x < xb; x++) {
        const i = (y * w + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const redness = r - (g + b) / 2;
        n++;
        if (lum > 218) glossy++;
        if (redness > 22) reds.push({ r, g, b, redness, lum });
      }
    }
    n = n || 1;
    if (reds.length < Math.max(2, n * 0.015)) return { hex: null, sat: 0, light: 0.62, red: 0, gloss: clamp(glossy / n * 1.6, 0, 1), present: false };
    reds.sort((a, b) => b.redness - a.redness);
    const top = reds.slice(0, Math.max(1, Math.floor(reds.length * 0.30)));
    const ar = top.reduce((a, p) => a + p.r, 0) / top.length;
    const ag = top.reduce((a, p) => a + p.g, 0) / top.length;
    const ab = top.reduce((a, p) => a + p.b, 0) / top.length;
    const hsl = rgbToHsl(ar, ag, ab);
    const redStrength = (ar - (ag + ab) / 2);
    return {
      hex: rgbToHex(ar, ag, ab), sat: hsl[1], light: hsl[2],
      red: clamp((redStrength - 14) / 118, 0, 1),
      gloss: clamp(glossy / n * 1.6, 0, 1), present: true
    };
  }

  /* Hitung vektor fitur makeup dari gambar + kotak wajah/landmark (BlazeFace). */
  function extractMakeupFeatures(img, ai) {
    const d = img.data, w = img.width, h = img.height;
    const box = ai && ai.available && ai.faceBox ? ai.faceBox : null;
    const lm = ai && ai.available && ai.landmarks ? ai.landmarks : null;
    let R;
    if (box) {
      const fw = box.x1 - box.x0, fh = box.y1 - box.y0;
      const B = (ax, bx, ay, by) => [box.x0 + ax * fw, box.x0 + bx * fw, box.y0 + ay * fh, box.y0 + by * fh];
      R = {
        face: B(0.08, 0.92, 0.06, 0.96), forehead: B(0.30, 0.70, 0.08, 0.24), brows: B(0.14, 0.86, 0.26, 0.38),
        eyes: B(0.08, 0.92, 0.36, 0.50)
      };
      R.lips = lm && lm[3] ? [lm[3].x - 0.17 * fw, lm[3].x + 0.17 * fw, lm[3].y - 0.065 * fh, lm[3].y + 0.07 * fh] : B(0.30, 0.70, 0.66, 0.84);
      R.cheekL = B(0.10, 0.34, 0.52, 0.68); R.cheekR = B(0.66, 0.90, 0.52, 0.68);
    } else {
      R = {
        face: [0.20, 0.80, 0.08, 0.92], forehead: [0.34, 0.66, 0.10, 0.24], brows: [0.24, 0.76, 0.26, 0.36],
        eyes: [0.22, 0.78, 0.34, 0.48], lips: [0.34, 0.66, 0.62, 0.84], cheekL: [0.14, 0.32, 0.52, 0.68], cheekR: [0.68, 0.86, 0.52, 0.68]
      };
    }
    const face = regionAcc(d, w, h, R.face[0], R.face[1], R.face[2], R.face[3]);
    const fore = regionAcc(d, w, h, R.forehead[0], R.forehead[1], R.forehead[2], R.forehead[3]);
    const brows = regionAcc(d, w, h, R.brows[0], R.brows[1], R.brows[2], R.brows[3]);
    const eyes = regionAcc(d, w, h, R.eyes[0], R.eyes[1], R.eyes[2], R.eyes[3]);
    const cheekL = regionAcc(d, w, h, R.cheekL[0], R.cheekL[1], R.cheekL[2], R.cheekL[3]);
    const cheekR = regionAcc(d, w, h, R.cheekR[0], R.cheekR[1], R.cheekR[2], R.cheekR[3]);
    const lip = lipFromRegion(d, w, h, R.lips[0], R.lips[1], R.lips[2], R.lips[3]);

    const cheekRed = (cheekL.redness + cheekR.redness) / 2;
    const cheekBright = (cheekL.brightFrac + cheekR.brightFrac) / 2;
    const eyeDarkExcess = clamp((eyes.darkFrac - fore.darkFrac) / 0.34, 0, 1);
    const eyeLumDrop = clamp(((fore.lum - eyes.lum) / Math.max(0.15, fore.lum)) * 2.1, 0, 1);
    const smoke = clamp(0.5 * eyeDarkExcess + 0.5 * eyeLumDrop, 0, 1);
    const eyeVariation = clamp(((eyes.std - fore.std) - 0.03) / 0.16, 0, 1);
    const eyeHighlight = clamp(((eyes.brightFrac + cheekBright * 0.3) - fore.brightFrac * 0.8) * 2.6, 0, 1);
    const shimmer = clamp(0.6 * eyeVariation + 0.4 * eyeHighlight, 0, 1);
    const blush = clamp(((cheekRed - fore.redness) - 1.5) / 26, 0, 1);
    const warmth = clamp(0.5 + (face.warmFrac - face.coolFrac) * 1.15, 0, 1);
    const brow = clamp(((fore.lum - brows.lum) / Math.max(0.12, fore.lum)) * 1.35, 0, 1);
    const brightness = clamp(face.lum, 0, 1);
    const contrast = clamp(face.std / 0.3, 0, 1);

    return {
      lipSat: +clamp(lip.present ? lip.sat : 0.22, 0, 1).toFixed(3),
      lipLight: +clamp(lip.present ? lip.light : 0.62, 0, 1).toFixed(3),
      lipRed: +clamp(lip.present ? lip.red : 0.18, 0, 1).toFixed(3),
      gloss: +lip.gloss.toFixed(3),
      smoke: +smoke.toFixed(3),
      shimmer: +shimmer.toFixed(3),
      blush: +blush.toFixed(3),
      warmth: +warmth.toFixed(3),
      brow: +brow.toFixed(3),
      brightness: +brightness.toFixed(3),
      contrast: +contrast.toFixed(3),
      lipHex: lip.hex
    };
  }

  function analyzeMakeup(img, ai) {
    const f = extractMakeupFeatures(img, ai);
    const cls = classifyMakeupStyle(f);

    // Warna dominan makeup = lipstik + warna dominan foto
    const colors = [];
    if (f.lipHex) {
      const meta = hexMeta(f.lipHex);
      colors.push({ hex: meta.hex, name: meta.name, palette: meta.palette, role: 'lip', share: 1 });
    } else {
      colors.push({ hex: '#cf8f83', name: 'Nude rosy', palette: 'warm', role: 'lip', share: 1 });
    }
    const general = extractColors(img, 4);
    for (const c of general) {
      if (colors.length >= 4) break;
      if (colors.some((x) => x.hex === c.hex)) continue;
      colors.push({ hex: c.hex, name: c.name, palette: c.palette, role: 'umum', share: c.share });
    }
    const faceDetected = ai && ai.available ? ai.faces > 0 : null;
    let confidence = cls.confidence;
    if (faceDetected === false) confidence = Math.min(confidence, 0.62); // tanpa wajah terdeteksi, keyakinan diturunkan
    if (!f.lipHex) confidence = Math.min(confidence, 0.72);
    const lipMeta = colors[0];
    const aiInfo = ai && ai.available ? aiSnapshot(ai) : null;
    const features = {
      lipSat: f.lipSat, lipLight: f.lipLight, lipRed: f.lipRed, gloss: f.gloss, smoke: f.smoke, shimmer: f.shimmer,
      blush: f.blush, warmth: f.warmth, brow: f.brow, brightness: f.brightness, contrast: f.contrast, lipHex: f.lipHex
    };
    return {
      colors, style: cls.style, styleConfidence: cls.confidence, confidence,
      lipColor: { hex: lipMeta.hex, name: lipMeta.name, palette: lipMeta.palette },
      features, styleCandidates: cls.candidates,
      faceDetected, ai: aiInfo, aiUnavailable: ai && !ai.available ? (ai.error || 'Model AI tidak tersedia') : null
    };
  }

  /* ================= Deteksi otomatis profil rambut (gender + panjang) =================
     Pengguna tidak perlu memilih Wanita/Pria atau panjang rambut sebelum unggah foto.
     Profil diperkirakan dari:
       1. Label MobileNet (kelas pakaian/aksesori yang berciri pria atau wanita).
       2. Kekuatan riasan pada area wajah/bibir (makeup kuat → wanita, wajah tanpa makeup → pria).
       3. Warna pink/pastel pada foto.
       4. Posisi/panjang rambut di sekitar kotak wajah BlazeFace (pendek / sedang / panjang).
     Hasil deteksi selalu dapat dikoreksi manual di halaman "Koreksi Hasil Analisis AI". */

  /* Label MobileNet α0.25 sangat datar (top-1 hanya ~10–23%), sehingga label hanya dipakai
     sebagai sinyal pendukung yang lemah. Kelas rambut/produk rambut (wig, hair slide, hair spray,
     hand blower, shower cap) sengaja TIDAK dipakai karena muncul pada pria maupun wanita. */
  const MALE_LABEL_HINTS = {
    'suit': 0.5, 'bow tie': 0.7, 'jersey': 0.4, 'sweatshirt': 0.4, 'cowboy boot': 0.45, 'cowboy hat': 0.4,
    'trench coat': 0.3, 'military uniform': 0.5, 'bulletproof vest': 0.5, 'swimming trunks': 0.8,
    'gasmask': 0.4, 'oxygen mask': 0.4, 'ski mask': 0.4, 'knee pad': 0.3, 'neck brace': 0.3, 'crutch': 0.25,
    'academic gown': 0.3, 'mortarboard': 0.3, 'groom': 0.3, 'sunglass': 0.2, 'sunglasses': 0.2
  };
  const FEMALE_LABEL_HINTS = {
    'gown': 0.8, 'miniskirt': 0.85, 'bikini': 0.85, 'brassiere': 0.55, 'maillot': 0.7, 'lipstick': 0.7,
    'face powder': 0.55, 'purse': 0.55, 'bonnet': 0.4, 'hoopskirt': 0.8, 'overskirt': 0.75, 'feather boa': 0.7,
    'stole': 0.4, 'perfume': 0.35, 'kimono': 0.3, 'sarong': 0.3
  };

  function estimateHairLength(img, ai) {
    const box = ai && ai.available && ai.faceBox ? ai.faceBox : null;
    if (!box || !img || !img.data) {
      return { hairLength: '', confidence: 0, source: 'tidak terdeteksi', ext: 0 };
    }
    const d = img.data, w = img.width, h = img.height;
    const fx = (v) => Math.max(0, Math.min(w - 1, Math.round(v * w)));
    const fy = (v) => Math.max(0, Math.min(h - 1, Math.round(v * h)));
    const x0 = fx(box.x0), x1 = fx(box.x1), y0 = fy(box.y0), y1 = fy(box.y1);
    const fw = Math.max(4, x1 - x0), fh = Math.max(4, y1 - y0);
    // Warna latar dari sudut gambar
    const corners = [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]];
    let br = 0, bg = 0, bb = 0;
    corners.forEach(([cx, cy]) => { const i = (cy * w + cx) * 4; br += d[i]; bg += d[i + 1]; bb += d[i + 2]; });
    br /= 4; bg /= 4; bb /= 4;
    const bgLum = 0.2126 * br + 0.7152 * bg + 0.0722 * bb;
    const hairLike = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return false;
      const i = (y * w + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const distBg = Math.abs(r - br) + Math.abs(g - bg) + Math.abs(b - bb);
      const skinLike = r > g + 12 && g > b + 4 && r > 105 && lum > 90 && lum < 238 && distBg > 26;
      if (skinLike) return false;
      if (distBg < 36) return false;
      const hsl = rgbToHsl(r, g, b);
      const dark = lum < 86;
      const brown = hsl[0] >= 8 && hsl[0] <= 48 && hsl[1] > 0.22 && lum < 170 && lum > 40;
      const lighterThanBg = lum < bgLum - 38 && distBg > 45;
      return dark || brown || lighterThanBg;
    };
    const xL0 = Math.max(0, x0 - Math.round(fw * 0.38)), xL1 = Math.max(0, x0 - Math.round(fw * 0.04));
    const xR0 = Math.min(w - 1, x1 + Math.round(fw * 0.04)), xR1 = Math.min(w - 1, x1 + Math.round(fw * 0.38));
    const minScanY = Math.max(0, y0 - Math.round(fh * 0.25));
    const maxScanY = Math.min(h - 1, y1 + Math.round(fh * 2.2));
    let lowest = minScanY;
    for (let y = minScanY; y <= maxScanY; y++) {
      let n = 0, hit = 0;
      for (let x = xL0; x <= xL1; x++) { n++; if (hairLike(x, y)) hit++; }
      for (let x = xR0; x <= xR1; x++) { n++; if (hairLike(x, y)) hit++; }
      if (n && hit / n >= 0.32) lowest = y;
    }
    const ext = (lowest - y0) / fh;

    /* Sinyal kedua: apakah ada rambut yang menggantung di samping wajah/leher (warna mirip rambut
       di atas dahi). Rambut yang menempel di sisi wajah hingga dagu/leher → sedang/panjang;
       pria berambut pendek (sisi tipis) tidak memiliki rambut di samping dagu. */
    const refPix = [];
    for (let y = Math.max(0, y0 - Math.round(fh * 0.45)); y < Math.max(1, y0 - Math.round(fh * 0.05)); y++) {
      for (let x = x0 + Math.round(fw * 0.15); x < x1 - Math.round(fw * 0.15); x++) {
        const i = (y * w + x) * 4, r = d[i], g = d[i + 1], b = d[i + 2];
        if (0.2126 * r + 0.7152 * g + 0.0722 * b < 150) refPix.push([r, g, b]);
      }
    }
    let ref = [40, 32, 28];
    if (refPix.length > 5) {
      ref = [0, 1, 2].map((c) => { const arr = refPix.map((p) => p[c]).sort((a, z) => a - z); return arr[Math.floor(arr.length / 2)]; });
    }
    const isHairRef = (x, y) => {
      if (x < 0 || y < 0 || x >= w || y >= h) return false;
      const i = (y * w + x) * 4;
      return Math.abs(d[i] - ref[0]) + Math.abs(d[i + 1] - ref[1]) + Math.abs(d[i + 2] - ref[2]) < 110;
    };
    const sideFrac = (t) => {
      const yy = Math.max(0, Math.min(h - 1, Math.round(y1 + fh * t)));
      const bands = [
        [x0 - Math.round(fw * 0.35), x0 + Math.round(fw * 0.05)],
        [x1 - Math.round(fw * 0.05), x1 + Math.round(fw * 0.35)]
      ];
      let n = 0, hit = 0;
      bands.forEach(([xa, xb]) => { for (let x = xa; x < xb; x++) { if (x < 0 || x >= w) continue; n++; if (isHairRef(x, yy)) hit++; } });
      return n ? hit / n : 0;
    };
    const jawT = [-0.1, 0, 0.1];
    const sideAtJaw = Math.max.apply(null, jawT.map(sideFrac));
    let hairLength, confidence, method;
    if (sideAtJaw >= 0.30) {
      let tLast = -0.1;
      for (let t = -0.1; t <= 0.81; t += 0.1) { if (sideFrac(t) >= 0.30) tLast = +t.toFixed(2); }
      if (tLast > 0.55) { hairLength = 'long'; confidence = clamp(0.62 + (tLast - 0.55) * 0.6, 0.62, 0.92); }
      else if (tLast > 0.25) { hairLength = 'medium'; confidence = 0.68; }
      else { hairLength = 'short'; confidence = clamp(0.62 + (0.30 - Math.max(0, tLast)) * 0.8, 0.62, 0.9); }
      method = 'sisi wajah';
    } else {
      // Tidak ada rambut menggantung di sisi dagu: bisa rambut pendek atau rambut diikat ke atas.
      // Ambang condong ke panjang agar rambut panjang tidak salah diubah menjadi pendek.
      if (ext >= 1.72) { hairLength = 'long'; confidence = clamp(0.58 + (ext - 1.72) * 0.5, 0.58, 0.86); }
      else if (ext >= 1.40) { hairLength = 'medium'; confidence = 0.62; }
      else { hairLength = 'short'; confidence = clamp(0.62 + (1.40 - Math.max(0, ext)) * 0.5, 0.62, 0.9); }
      method = 'ekstensi';
    }
    return { hairLength, confidence: +confidence.toFixed(2), source: 'piksel+BlazeFace', ext: +ext.toFixed(2), sideJaw: +sideAtJaw.toFixed(2), method };
  }

  /* ================= Deteksi penutup rambut (hijab / kerudung / topi) =================
     Foto dengan penutup rambut tidak valid untuk analisis & rekomendasi gaya rambut karena
     rambut asli tertutup kain. Heuristik piksel di sekitar kotak wajah BlazeFace:
       1. Warna kulit acuan diambil adaptif dari area tengah wajah.
       2. "Piksel rambut" = gelap (hitam/cokelat tua) atau rona hangat cokelat/merah kecokelatan
          dengan saturasi cukup — kain hijab berwarna putih/krem/pastel/merah muda/marun biasanya
          TIDAK termasuk (kecuali kain hitam polos yang menyerupai rambut hitam).
       3. "Piksel kain" = bukan kulit dan bukan rambut. Warna kain acuan = klaster dominan di
          mahkota (di atas dahi). Bila porsi kain di mahkota, sisi wajah, dan bawah dagu cukup
          besar dengan warna yang sama, foto dianggap memakai penutup rambut.
     Tanpa kotak wajah (mis. foto flat lay outfit) deteksi tidak dijalankan. */
  function headCoverHairLike(r, g, b) {
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), ch = mx - mn;
    const sat = mx ? ch / mx : 0;
    let hue = 0;
    if (ch) {
      if (mx === r) hue = ((g - b) / ch) % 6;
      else if (mx === g) hue = (b - r) / ch + 2;
      else hue = (r - g) / ch + 4;
      hue *= 60; if (hue < 0) hue += 360;
    }
    if (lum < 92 && (sat < 0.42 || (hue >= 5 && hue <= 52 && sat < 0.78))) return true; // hitam / cokelat tua
    if (sat >= 0.22 && hue >= 8 && hue <= 50 && lum >= 30 && lum < 205) return true; // cokelat / pirang / auburn
    return false;
  }
function detectHeadCover(img, ai) {
    const box = ai && ai.available && ai.faceBox ? ai.faceBox : null;
    if (!box || !img || !img.data) {
      return { covered: false, confidence: 0, reason: 'tidak ada wajah terdeteksi', signals: [], metrics: null };
    }
    const d = img.data, w = img.width, h = img.height;
    const fx = (v) => Math.max(0, Math.min(w - 1, Math.round(v * w)));
    const fy = (v) => Math.max(0, Math.min(h - 1, Math.round(v * h)));
    const x0 = fx(box.x0), x1 = fx(box.x1), y0 = fy(box.y0), y1 = fy(box.y1);
    const fw = Math.max(4, x1 - x0), fh = Math.max(4, y1 - y0);
    const dist = (p, q) => Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) + Math.abs(p[2] - q[2]);
    const med = (arr) => { const a = arr.slice().sort((x, z) => x - z); return a.length ? a[Math.floor(a.length / 2)] : 0; };
    const isSkinYC = (r, g, b) => {
      const y = 0.299 * r + 0.587 * g + 0.114 * b;
      const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      return y > 34 && cb >= 72 && cb <= 134 && cr >= 130 && cr <= 192 && r >= g && (r - b) >= 14 && (cr - cb) >= 16;
    };
    const isWarm = (r, g, b) => { const y = 0.299 * r + 0.587 * g + 0.114 * b; return y > 38 && r > g && g >= b - 4 && (r - b) >= 12 && (r - b) <= 130; };
    const collect = (rx0, ry0, rx1, ry1) => {
      const xa = Math.max(0, Math.round(rx0)), xb = Math.min(w, Math.round(rx1));
      const ya = Math.max(0, Math.round(ry0)), yb = Math.min(h, Math.round(ry1));
      const px = [];
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) { const i = (y * w + x) * 4; px.push([d[i], d[i + 1], d[i + 2]]); }
      return px;
    };
    const facePx = collect(x0 + fw * 0.28, y0 + fh * 0.36, x1 - fw * 0.28, y1 - fh * 0.16);
    let cand = facePx.filter((p) => isSkinYC(p[0], p[1], p[2]));
    if (cand.length < facePx.length * 0.08) cand = facePx.filter((p) => isWarm(p[0], p[1], p[2]));
    const skinRef = cand.length >= facePx.length * 0.08 ? [0, 1, 2].map((k) => med(cand.map((p) => p[k]))) : null;
    const isSk = (p) => !!skinRef && dist(p, skinRef) < 64;
    const isCloth = (p) => !isSk(p) && !headCoverHairLike(p[0], p[1], p[2]);

    const crownPx = collect(x0 + fw * 0.16, y0 - fh * 0.55, x1 - fw * 0.16, y0 - fh * 0.05);
    const crownCloth = crownPx.filter(isCloth);
    const bins = {};
    crownCloth.forEach((p) => {
      const k = Math.floor(p[0] / 32) + ',' + Math.floor(p[1] / 32) + ',' + Math.floor(p[2] / 32);
      (bins[k] || (bins[k] = [])).push(p);
    });
    let topBin = null, topN = 0;
    Object.keys(bins).forEach((k) => { if (bins[k].length > topN) { topN = bins[k].length; topBin = bins[k]; } });
    const fabric = topBin ? [0, 1, 2].map((k) => med(topBin.map((p) => p[k]))) : [0, 0, 0];
    const keep = (px) => {
      if (!px.length) return 0;
      let k = 0;
      for (let i = 0; i < px.length; i++) if (isCloth(px[i]) && dist(px[i], fabric) < 95) k++;
      return k / px.length;
    };
    const sideL = collect(x0 - fw * 0.22, y0 + fh * 0.25, x0 - fw * 0.03, y1 + fh * 0.05);
    const sideR = collect(x1 + fw * 0.03, y0 + fh * 0.25, x1 + fw * 0.22, y1 + fh * 0.05);
    const chin = collect(x0 + fw * 0.20, y1 + fh * 0.04, x1 - fw * 0.20, y1 + fh * 0.38);
    const face = collect(x0 + fw * 0.28, y0 + fh * 0.36, x1 - fw * 0.28, y1 - fh * 0.16);
    const crownKeep = crownCloth.length / (crownPx.length || 1);
    const sideLKeep = keep(sideL), sideRKeep = keep(sideR), sideMax = Math.max(sideLKeep, sideRKeep);
    const chinKeep = keep(chin), faceKeep = keep(face);

    // Debug/siapkan metrik tekstur kain gelap: gradien luminans pada area non-kulit gelap.
    const gradAt = (x, y) => {
      const i = (y * w + x) * 4, iL = (y * w + Math.max(0, x - 1)) * 4, iR = (y * w + Math.min(w - 1, x + 1)) * 4;
      const iU = (Math.max(0, y - 1) * w + x) * 4, iD = (Math.min(h - 1, y + 1) * w + x) * 4;
      const lum = (k) => 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2];
      const gx = lum(iR) - lum(iL), gy = lum(iD) - lum(iU);
      return Math.sqrt(gx * gx + gy * gy) / 2;
    };
    // Metrik kain gelap: dominasi warna gelap seragam di mahkota, kedua sisi wajah, dan bawah dagu.
    const isDark = (p) => (0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2]) < 115;
    const dBins = {};
    [...crownPx, ...sideL, ...sideR, ...chin].forEach((p) => {
      if (isSk(p) || !isDark(p)) return;
      const k = Math.floor(p[0] / 24) + ',' + Math.floor(p[1] / 24) + ',' + Math.floor(p[2] / 24);
      (dBins[k] || (dBins[k] = [])).push(p);
    });
    let dTop = null, dN = 0;
    Object.keys(dBins).forEach((k) => { if (dBins[k].length > dN) { dN = dBins[k].length; dTop = dBins[k]; } });
    const darkFab = dTop ? [0, 1, 2].map((k) => med(dTop.map((p) => p[k]))) : null;
    const darkKeep = (px) => {
      if (!px.length || !darkFab) return 0;
      let k = 0;
      for (let i = 0; i < px.length; i++) if (!isSk(px[i]) && dist(px[i], darkFab) < 80) k++;
      return k / px.length;
    };
    const darkCrownShare = darkFab ? darkKeep(crownPx) : 0;
    const darkSideL = darkKeep(sideL), darkSideR = darkKeep(sideR);
    const darkChinShare = darkKeep(chin);
    const faceSkinShare = face.length ? face.filter((p) => isSk(p)).length / face.length : 0;
    // Gabungan kain berwarna (mis. topi/kerudung putih di mahkota) + kain gelap (hijab hitam di sisi/dagu).
    const unionKeep = (px) => {
      if (!px.length) return 0;
      let k = 0;
      for (let i = 0; i < px.length; i++) {
        const p = px[i];
        if (isSk(p)) continue;
        if ((isCloth(p) && dist(p, fabric) < 95) || (darkFab && dist(p, darkFab) < 80)) k++;
      }
      return k / px.length;
    };
    const uCrown = unionKeep(crownPx), uSideL = unionKeep(sideL), uSideR = unionKeep(sideR), uChin = unionKeep(chin);
    const darkBox = (rx0, ry0, rx1, ry1) => {
      const xa = Math.max(1, Math.round(rx0)), xb = Math.min(w - 1, Math.round(rx1));
      const ya = Math.max(1, Math.round(ry0)), yb = Math.min(h - 1, Math.round(ry1));
      let n = 0, sum = 0, strong = 0;
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) {
        const i = (y * w + x) * 4; const p = [d[i], d[i + 1], d[i + 2]];
        if (isSk(p) || !(0.299 * p[0] + 0.587 * p[1] + 0.114 * p[2] < 115)) continue;
        const g = gradAt(x, y); n++; sum += g; if (g > 16) strong++;
      }
      return { avg: n ? sum / n : 0, strong: n ? strong / n : 0, n: n };
    };
    const texCrown = darkBox(x0 + fw * 0.16, y0 - fh * 0.55, x1 - fw * 0.16, y0 - fh * 0.05);
    const texSideL = darkBox(x0 - fw * 0.22, y0 + fh * 0.25, x0 - fw * 0.03, y1 + fh * 0.05);
    const texSideR = darkBox(x1 + fw * 0.03, y0 + fh * 0.25, x1 + fw * 0.22, y1 + fh * 0.05);
    const texChin = darkBox(x0 + fw * 0.20, y1 + fh * 0.04, x1 - fw * 0.20, y1 + fh * 0.38);
    const sideTex = (texSideL.avg + texSideR.avg) / 2;
    const neckSkin = chin.length ? chin.filter((p) => isSk(p)).length / chin.length : 0;
    // Kulit leher longgar (termasuk bayangan): area sempit tepat di bawah dagu, warna kulit YCbCr.
    const neckBox = collect(x0 + fw * 0.34, y1 + fh * 0.02, x1 - fw * 0.34, y1 + fh * 0.26);
    // Kain cokelat gelap bisa lolos isSkinYC; jangan hitung piksel yang mirip warna kain gelap sebagai kulit leher.
    const neckSkinLoose = neckBox.length ? neckBox.filter((p) => (isSk(p) || (isSkinYC(p[0], p[1], p[2]) && (!darkFab || dist(p, darkFab) > 90)))).length / neckBox.length : 0;

    const crownOk = crownKeep >= 0.35;
    const sideOk = sideMax >= 0.25;
    const chinOk = chinKeep >= 0.20 || sideMax >= 0.35;
    // Kain gelap/hitam: harus menutup KEDUA sisi wajah, mahkota, dagu, wajah tetap terlihat,
    // dan kulit leher di bawah dagu nyaris tidak terlihat (hijab menutup leher).
    const darkOk = darkCrownShare >= 0.50 && darkSideL >= 0.40 && darkSideR >= 0.40 && darkChinShare >= 0.30 && faceSkinShare >= 0.20 && neckSkin <= 0.10 && neckSkinLoose <= 0.18;
    const unionOk = uCrown >= 0.40 && uSideL >= 0.30 && uSideR >= 0.30 && uChin >= 0.25 && faceSkinShare >= 0.20 && neckSkin <= 0.12 && neckSkinLoose <= 0.20;
    const coloredCovered = !!(crownOk && sideOk && chinOk);
    const covered = !!(coloredCovered || darkOk || unionOk);
    const signals = [];
    if (covered) {
      if (coloredCovered) {
        signals.push('kain penutup di mahkota (' + Math.round(crownKeep * 100) + '%)');
        signals.push('kain di sisi wajah (' + Math.round(sideMax * 100) + '%)');
        if (chinKeep >= 0.20) signals.push('kain di bawah dagu (' + Math.round(chinKeep * 100) + '%)');
      } else if (darkOk) {
        signals.push('kain penutup gelap di mahkota (' + Math.round(darkCrownShare * 100) + '%)');
        signals.push('kain gelap di kedua sisi wajah (' + Math.round(Math.min(darkSideL, darkSideR) * 100) + '%)');
        signals.push('kain gelap di bawah dagu/leher (' + Math.round(darkChinShare * 100) + '%)');
      } else {
        signals.push('kain penutup di sekitar wajah (' + Math.round(uCrown * 100) + '%)');
        signals.push('kain di kedua sisi wajah (' + Math.round(Math.min(uSideL, uSideR) * 100) + '%)');
        signals.push('kain menutup dagu/leher (' + Math.round(uChin * 100) + '%)');
      }
    }
    const strength = coloredCovered
      ? (clamp(crownKeep / 0.7, 0, 1) + clamp(sideMax / 0.6, 0, 1) + clamp(chinKeep / 0.5, 0, 1)) / 3
      : (darkOk
        ? (clamp(darkCrownShare / 0.8, 0, 1) + clamp(Math.min(darkSideL, darkSideR) / 0.7, 0, 1) + clamp(darkChinShare / 0.6, 0, 1)) / 3
        : (clamp(uCrown / 0.8, 0, 1) + clamp(Math.min(uSideL, uSideR) / 0.7, 0, 1) + clamp(uChin / 0.6, 0, 1)) / 3);
    const confidence = covered ? +clamp(0.55 + 0.42 * strength, 0, 0.97).toFixed(2) : 0;
    return {
      covered,
      confidence,
      reason: covered ? (coloredCovered ? 'terdeteksi kain penutup rambut (hijab/kerudung/topi) di sekitar wajah' : 'terdeteksi kain penutup rambut gelap (hijab/kerudung/topi) menutup kepala & leher') : 'tidak terdeteksi penutup rambut',
      signals,
      metrics: {
        fabric, crownKeep: +crownKeep.toFixed(2), sideLKeep: +sideLKeep.toFixed(2), sideRKeep: +sideRKeep.toFixed(2),
        chinKeep: +chinKeep.toFixed(2), faceKeep: +faceKeep.toFixed(2), crownPx: crownPx.length,
        edgeCrown: +texCrown.avg.toFixed(1), edgeSide: +sideTex.toFixed(1), edgeChin: +texChin.avg.toFixed(1),
        strongCrown: +texCrown.strong.toFixed(2), strongSide: +(texSideL.strong + texSideR.strong) / 2, strongChin: +texChin.strong.toFixed(2),
        neckSkin: +neckSkin.toFixed(2), neckSkinLoose: +neckSkinLoose.toFixed(2), faceSkinShare: +faceSkinShare.toFixed(2),
        darkCrownShare: +darkCrownShare.toFixed(2), darkSideL: +darkSideL.toFixed(2), darkSideR: +darkSideR.toFixed(2), darkChinShare: +darkChinShare.toFixed(2),
        uCrown: +uCrown.toFixed(2), uSideL: +uSideL.toFixed(2), uSideR: +uSideR.toFixed(2), uChin: +uChin.toFixed(2)
      }
    };
  }

  /* Deteksi kepadatan rambut pria: botak / tipis / normal, dari cakupan rambut di mahkota & sisi atas kepala. */
  function detectHairDensity(img, ai) {
    const box = ai && ai.available && ai.faceBox ? ai.faceBox : null;
    if (!box || !img || !img.data) return { hairDensity: '', confidence: 0, source: 'tidak terdeteksi', coverage: 0 };
    const d = img.data, w = img.width, h = img.height;
    const fx = (v) => Math.max(0, Math.min(w - 1, Math.round(v * w)));
    const fy = (v) => Math.max(0, Math.min(h - 1, Math.round(v * h)));
    const x0 = fx(box.x0), x1 = fx(box.x1), y0 = fy(box.y0), y1 = fy(box.y1);
    const fw = Math.max(4, x1 - x0), fh = Math.max(4, y1 - y0);
    const corners = [[2, 2], [w - 3, 2], [2, h - 3], [w - 3, h - 3]];
    let br = 0, bgc = 0, bb = 0;
    corners.forEach(([cx, cy]) => { const k = (cy * w + cx) * 4; br += d[k]; bgc += d[k + 1]; bb += d[k + 2]; });
    br /= 4; bgc /= 4; bb /= 4;
    const isSkinS = (r, g, b) => {
      const y = 0.299 * r + 0.587 * g + 0.114 * b;
      const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
      const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
      return y > 40 && cb >= 72 && cb <= 134 && cr >= 130 && cr <= 192 && r >= g && (r - b) >= 14 && (cr - cb) >= 16;
    };
    const hairAt = (x, y) => {
      const k = (y * w + x) * 4, r = d[k], g = d[k + 1], b = d[k + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      const distBg = Math.abs(r - br) + Math.abs(g - bgc) + Math.abs(b - bb);
      if (distBg < 42) return false;
      if (isSkinS(r, g, b)) return false;
      // rambut gelap/cokelat/berwarna (bukan kulit, bukan latar)
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b), sat = mx ? (mx - mn) / mx : 0;
      let hue = 0; const ch = mx - mn;
      if (ch) { if (mx === r) hue = ((g - b) / ch) % 6; else if (mx === g) hue = (b - r) / ch + 2; else hue = (r - g) / ch + 4; hue *= 60; if (hue < 0) hue += 360; }
      if (lum < 95) return true;
      if (sat > 0.18 && lum < 225 && (hue < 60 || hue > 330 || lum < 150)) return true;
      return false;
    };
    const sample = (rx0, ry0, rx1, ry1) => {
      const xa = Math.max(0, Math.round(rx0)), xb = Math.min(w, Math.round(rx1));
      const ya = Math.max(0, Math.round(ry0)), yb = Math.min(h, Math.round(ry1));
      let n = 0, hair = 0;
      for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) { n++; if (hairAt(x, y)) hair++; }
      return { n, hair };
    };
    const regions = [
      sample(x0 + fw * 0.10, y0 - fh * 0.36, x1 - fw * 0.10, y0 + fh * 0.02),
      sample(x0 - fw * 0.20, y0 - fh * 0.06, x0 + fw * 0.04, y0 + fh * 0.46),
      sample(x1 - fw * 0.04, y0 - fh * 0.06, x1 + fw * 0.20, y0 + fh * 0.46)
    ];
    // Mahkota (rambut atas) paling menentukan; sisi hanya bobot kecil karena banyak gaya pria memakai fade.
    const covParts = regions.map((r) => (r.n ? r.hair / r.n : 0));
    const cov = 0.80 * covParts[0] + 0.10 * covParts[1] + 0.10 * covParts[2];
    let hairDensity = 'normal', confidence = 0.6;
    if (cov < 0.16) { hairDensity = 'bald'; confidence = clamp(0.62 + (0.16 - cov) * 2.0, 0.55, 0.95); }
    else if (cov < 0.42) { hairDensity = 'thin'; confidence = clamp(0.60 + (0.42 - cov) * 0.9, 0.55, 0.92); }
    else { confidence = clamp(0.62 + (cov - 0.42) * 0.6, 0.55, 0.94); }
    return { hairDensity: hairDensity, confidence: +confidence.toFixed(2), source: 'piksel' + (ai && ai.faces ? '+BlazeFace' : ''), coverage: +cov.toFixed(2) };
  }
  function detectHairProfile(img, ai) {
    const aiOk = !!(ai && ai.available);
    const faces = aiOk ? (ai.faces || 0) : 0;
    let male = 0, female = 0;
    const signals = [];
    const labels = (ai && Array.isArray(ai.labels)) ? ai.labels : [];
    labels.slice(0, 8).forEach((l, idx) => {
      const key = String((l && l.className) || '').split(',')[0].trim().toLowerCase();
      const w = Math.max(0, Number(l && l.probability) || 0) * (1 - idx * 0.08);
      if (!w) return;
      if (MALE_LABEL_HINTS[key]) { male += w * MALE_LABEL_HINTS[key]; signals.push('label pria: ' + key); }
      if (FEMALE_LABEL_HINTS[key]) { female += w * FEMALE_LABEL_HINTS[key]; signals.push('label wanita: ' + key); }
    });
    let feats = null, o = null;
    try { feats = img && img.data ? extractMakeupFeatures(img, aiOk ? ai : null) : null; } catch (e) { feats = null; }
    try { o = img && img.data ? extractOutfitFeatures(img) : null; } catch (e) { o = null; }
    let mk = 0;
    if (feats) {
      // Kekuatan riasan yang tahan noise: rona hangat foto (warm) + kemerahan bibir, kilap bibir,
      // shimmer mata, dan smokey eye. Blush & warmth area wajah tidak dipakai karena bias warna kulit.
      const warm = o ? o.warm : 0;
      mk = clamp(
        0.55 * clamp((warm - 0.20) / 0.40, 0, 1) +
        0.35 * clamp((feats.lipRed - 0.42) / 0.30, 0, 1) +
        0.25 * clamp(feats.gloss / 0.40, 0, 1) +
        0.35 * clamp(feats.shimmer / 0.25, 0, 1) +
        0.30 * clamp(feats.smoke / 0.25, 0, 1), 0, 1);
      if (mk > 0.38) { female += clamp(0.25 + (mk - 0.38) * 0.7, 0, 0.75) * (faces > 0 ? 1 : 0.6); signals.push('riasan kuat'); }
      else if (faces > 0) { male += clamp(0.28 - mk * 0.5, 0.18, 0.4); signals.push('wajah tanpa riasan'); }
    }
    if (o && o.pink > 0.2) { female += (o.pink - 0.14) * 0.28; signals.push('nuansa pink/pastel'); }
    const diff = female - male;
    let gender, genderConfidence, genderSource;
    if (Math.abs(diff) < 0.025) {
      gender = 'female'; genderConfidence = 0.5; genderSource = 'default';
    } else if (diff > 0) {
      gender = 'female'; genderConfidence = clamp(0.58 + Math.min(0.36, diff * 0.9), 0.55, 0.94); genderSource = labels.length ? 'mobilenet+heuristik' : 'heuristik';
    } else {
      gender = 'male'; genderConfidence = clamp(0.58 + Math.min(0.36, -diff * 1.1), 0.55, 0.94); genderSource = labels.length ? 'mobilenet+heuristik' : 'heuristik';
    }
    const len = estimateHairLength(img, ai);
    const headCover = detectHeadCover(img, ai);
    const dens = detectHairDensity(img, ai);
    return {
      gender,
      genderConfidence: +genderConfidence.toFixed(2),
      genderSource,
      hairLength: len.hairLength,
      hairLengthConfidence: len.confidence,
      hairLengthSource: len.source,
      hairExt: len.ext,
      hairDensity: dens.hairDensity,
      hairDensityConfidence: dens.confidence,
      hairDensitySource: dens.source,
      scores: { male: +male.toFixed(3), female: +female.toFixed(3), makeup: +mk.toFixed(3) },
      signals: signals.slice(0, 6),
      faces,
      headCover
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
    // Kecocokan makeup hanya untuk hairstyle yang punya tag makeup (gaya wanita).
    // Hairstyle pria (makeupStyles kosong) tidak dinilai/dicocokkan dengan makeup sama sekali.
    if (useMakeup && Array.isArray(h.makeupStyles) && h.makeupStyles.length > 0) {
      const styleHit = analysis.makeup.style && h.makeupStyles.includes(analysis.makeup.style) ? 1 : 0.2;
      let lipHit = 0.5;
      if (analysis.makeup.lipColor) lipHit = h.palettes.includes(analysis.makeup.lipColor.palette) ? 1 : 0.3;
      out.makeup = { score: 0.6 * styleHit + 0.4 * lipHit, styleHit, lipHit };
    } else {
      out.makeup = null;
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
      'clean-girl': 'Gaya clean girl yang bersih dan minimalis pada outfit Anda selaras dengan {name}.',
      'old-money': 'Kesan old money yang anggun pada outfit Anda cocok dengan {name} yang rapi dan berkelas.',
      stockholm: 'Gaya Stockholm yang monokrom dan effortless pada outfit Anda melengkapi {name}.',
      'city-girl': 'Gaya city girl yang siap beraktivitas pada outfit Anda cocok dengan {name} yang praktis namun stylish.',
      'soft-casual': 'Gaya soft casual yang santai pada outfit Anda berpadu nyaman dengan {name}.',
      'rich-girl': 'Nuansa rich girl yang manis dan terawat pada outfit Anda semakin sempurna dengan {name}.',
      preppy: 'Gaya preppy yang rapi dan terstruktur pada outfit Anda cocok dengan {name} yang tertata.',
      'romantic-minimal': 'Kesan romantic minimal pada outfit Anda berpadu lembut dengan {name}.',
      coquette: 'Gaya coquette yang manis dan feminin pada outfit Anda semakin manis dengan {name}.',
      'cottage-girl': 'Nuansa cottage girl yang natural dan romantis pada outfit Anda cocok dengan {name} yang mengalir lembut.',
      'dreamy-dress': 'Gaya dreamy dress yang lembut dan berwarna pada outfit Anda terangkat oleh {name}.',
      vintage: 'Sentuhan vintage pada outfit Anda berpadu manis dengan gaya {name}.',
      y2k: 'Gaya Y2K yang berani dan trendi pada outfit Anda cocok dengan karakter {name} yang stylish.',
      streetwear: 'Nuansa streetwear pada outfit Anda cocok dengan karakter {name} yang modern dan ekspresif.',
      'urban-edge': 'Gaya urban edge yang tegas pada outfit Anda seimbang dengan {name} yang berkarakter.',
      'sporty-luxe': 'Gaya sporty luxe yang praktis pada outfit Anda cocok dengan {name} yang dinamis.',
      baggy: 'Siluet baggy yang santai pada outfit Anda berpadu trendi dengan {name}.',
      'casual-cool': 'Gaya casual cool pada outfit Anda membuat {name} terasa santai namun tetap keren.',
      gothic: 'Nuansa gothic yang gelap dan dramatis pada outfit Anda cocok dengan {name} yang misterius.',
      baddie: 'Gaya baddie yang percaya diri pada outfit Anda seimbang dengan {name} yang tegas.',
      cowgirl: 'Nuansa cowgirl yang earthy pada outfit Anda berpadu natural dengan {name}.',
      'm-streetwear': 'Outfit streetwear pria Anda yang berani dan bertekstur cocok dengan karakter {name} yang modern dan ekspresif.',
      'm-smart': 'Outfit smart casual Anda yang rapi namun santai seimbang dengan {name} yang tertata.',
      'm-formal': 'Outfit formal Anda yang bersih dan berkelas selaras dengan {name} yang tegas dan profesional.',
      'm-casual': 'Outfit casual minimal Anda yang santai dan bersih membuat {name} tampak effortless.',
      'm-sporty': 'Nuansa sporty aktif pada outfit Anda cocok dengan {name} yang praktis dan dinamis.',
      'm-urban': 'Outfit urban yang gelap dan tegas sepadan dengan karakter {name} yang berani.',
      'm-relaxed': 'Siluet santai dan baggy pada outfit Anda berpadu nyaman dengan {name}.',
      'm-vintage': 'Sentuhan retro pada outfit Anda cocok dengan gaya {name} yang klasik.'
    },
    makeup: {
      natural: 'Makeup natural Anda cocok dengan {name} yang tidak berlebihan.',
      'clean-girl': 'Makeup clean girl yang segar dan dewy Anda melengkapi kesan bersih dari {name}.',
      korean: 'Makeup Korean-style Anda yang lembut dengan bibir gradasi cocok dengan {name} yang manis dan rapi.',
      douyin: 'Makeup Douyin Anda yang memikat dengan aegyo-sal dan bibir merona terangkat oleh {name}.',
      igari: 'Blush igari yang khas di pipi Anda berpadu manis dengan {name}.',
      coquette: 'Makeup coquette yang lembut dan rosy Anda semakin manis dengan {name}.',
      doll: 'Makeup doll dengan mata besar dan bulu mata lentik Anda cocok dengan {name} yang playful.',
      gyaru: 'Makeup gyaru yang berani dengan mata dramatis Anda seimbang dengan {name} yang stylish.',
      y2k: 'Makeup Y2K yang glossy dan berkilau Anda bersinar bersama {name} yang trendy.',
      latte: 'Makeup latte bernuansa cokelat hangat Anda selaras dengan {name} yang lembut.',
      vanilla: 'Makeup vanilla yang bersih dan bernuansa nude lembut Anda cocok dengan {name}.',
      soft: 'Makeup soft Anda yang hangat dan natural terangkat oleh {name}.',
      downtown: 'Makeup downtown yang cool-toned dan effortless Anda memberi karakter pada {name}.',
      grunge: 'Makeup grunge yang edgy dengan smoky eye Anda cocok dengan {name} yang berkarakter.',
      latina: 'Makeup latina dengan alis tegas dan lipstik penuh Anda seimbang dengan {name}.',
      baddie: 'Makeup baddie yang glamor dan tegas Anda semakin kuat dengan {name}.',
      'dark-feminine': 'Makeup dark feminine yang sultry dan misterius Anda berpadu sempurna dengan {name}.'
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
    const allActive = catalog.hairstyles.filter((h) => h.active !== false);
    // ATURAN GENDER KETAT: pria hanya menerima hairstyle pria, wanita hanya menerima hairstyle wanita.
    // Bila prefs.gender kosong, default 'female' (tidak pernah mencampur pria & wanita).
    const genderPref = (prefs && prefs.gender) || 'female';
    // Aturan kepadatan rambut pria: botak / tipis hanya boleh mendapat gaya yang realistis untuk kondisi tsb.
    const densityPref = (genderPref === 'male' && (prefs.hairDensity === 'bald' || prefs.hairDensity === 'thin' || prefs.hairDensity === 'normal')) ? prefs.hairDensity : '';
    const active = allActive.filter((h) => (h.gender || 'female') === genderPref && (!densityPref || !Array.isArray(h.hairDensity) || h.hairDensity.includes(densityPref)));
    const labels = catalog.labels;
    // ATURAN PANJANG RAMBUT KETAT: bila pengguna memilih panjang rambut (Short/Medium/Long),
    // hanya hairstyle yang tag panjangnya memuat pilihan tersebut yang boleh direkomendasikan
    // (termasuk saat mode "Alternatif Terdekat"). Preferensi kosong = tanpa batasan panjang.
    const lengthFilterActive = !!(prefs.hairLength && labels.hairLength && labels.hairLength[prefs.hairLength]);

    const all = active.map((h) => {
      const fs = factorScores(h, { analysisType, analysis, prefs });
      let total = 0, usedWeight = 0;
      FACTOR_KEYS.forEach((k) => {
        const w = Number(weights[k]) || 0;
        if (fs[k]) { total += (w / 100) * fs[k].score; usedWeight += w; }
      });
      const score = usedWeight > 0 ? clamp(total / (usedWeight / 100), 0, 1) : 0;
      // Bonus potongan outfit (opsional): bila pengguna memilih/mengonfirmasi potongan yang cocok
      // dengan gaya (mis. Cargo Pants + Space Buns), skor naik +8 poin.
      const chosenItem = (analysisType !== 'makeup' && analysis.outfit && analysis.outfit.item) ? analysis.outfit.item : '';
      const itemHit = !!(chosenItem && Array.isArray(h.outfitItems) && h.outfitItems.includes(chosenItem));
      const lengthMatch = !lengthFilterActive || (Array.isArray(h.hairLengths) && h.hairLengths.includes(prefs.hairLength));
      const eligible = lengthMatch && !(fs.hairType.score === 0 || fs.hairLength.score === 0);
      let densBonus = 0;
      if ((densityPref === 'bald' || densityPref === 'thin') && Array.isArray(h.hairDensity) && h.hairDensity.includes(densityPref)) {
        densBonus = (h.id === 'clean-shave' && densityPref === 'bald') ? 0.18 : (h.id === 'textured-crop' && densityPref === 'thin') ? 0.10 : 0.06;
      }
      return { h, fs, score: Math.round(clamp(score + (itemHit ? 0.08 : 0) + densBonus, 0, 1) * 100), eligible, itemHit, lengthMatch, reasons: [] };
    }).sort((a, b) => b.score - a.score || a.h.name.localeCompare(b.h.name));

    // Kandidat yang boleh tampil: hanya yang cocok panjangnya (bila panjang dipilih).
    const pool = lengthFilterActive ? all.filter((x) => x.lengthMatch) : all;
    const eligible = pool.filter((x) => x.eligible);
    const topEligible = eligible.length ? eligible[0].score : 0;
    const closestMode = eligible.length < 3 || topEligible < threshold;
    const picked = closestMode ? pool.slice(0, 3) : eligible.slice(0, 3);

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

      // Kondisi rambut botak/tipis: alasan utama mengapa gaya ini realistis
      if (densityPref === 'bald') {
        cand.push({ factor: 'hairDensity', w: 2, text: (h.id === 'clean-shave' ? 'Untuk kepala botak, Clean Shave adalah pilihan paling realistis dan bersih.' : 'Untuk kepala botak/rambut sangat tipis, ' + h.name + ' tetap realistis karena hanya membutuhkan rambut sangat pendek atau tanpa gaya tambahan.') });
      } else if (densityPref === 'thin') {
        cand.push({ factor: 'hairDensity', w: 2, text: h.name + ' realistis untuk rambut tipis karena potongannya pendek dan tidak menuntut volume rambut tebal.' });
      }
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
        if (item.itemHit && labels.outfitItem && labels.outfitItem[analysis.outfit.item]) {
          cand.push({ factor: 'outfit', w: wOf('outfit') * 0.5, text: replace('Potongan ' + labels.outfitItem[analysis.outfit.item] + ' pada outfit Anda cocok dengan siluet {name}.') });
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
      if (labels.gender && labels.gender[genderPref]) parts.push('untuk ' + labels.gender[genderPref]);
      if (prefs.hairType && labels.hairType[prefs.hairType]) parts.push(labels.hairType[prefs.hairType] + ' hair');
      if (prefs.hairLength && labels.hairLength[prefs.hairLength]) parts.push('panjang ' + labels.hairLength[prefs.hairLength].toLowerCase());
      if (prefs.occasion && labels.occasion[prefs.occasion]) parts.push('acara ' + labels.occasion[prefs.occasion]);
      const condText = parts.length ? parts.join(', ') : 'preferensi Anda';
      const lengthNote = lengthFilterActive
        ? ` Rekomendasi dibatasi hanya untuk rambut ${labels.hairLength[prefs.hairLength].toLowerCase()} (panjang lain tidak ditampilkan).`
        : '';
      if (densityPref) {
        const dn = densityPref === 'bald' ? 'botak' : 'tipis';
        note = `Untuk kondisi rambut ${dn}, sistem hanya menampilkan gaya yang realistis (${pool.length} gaya) dan tidak menyarankan gaya yang membutuhkan rambut tebal/panjang.`;
      } else if (active.length < 3) {
        note = `Katalog aktif saat ini hanya memiliki ${active.length} gaya, sehingga rekomendasi ditampilkan seadanya.${lengthNote}`;
      } else if (pool.length === 0) {
        note = `Belum ada hairstyle di katalog untuk panjang rambut ${labels.hairLength[prefs.hairLength].toLowerCase()}. Coba ubah preferensi panjang rambut Anda.`;
      } else if (pool.length < 3) {
        note = `Hanya ada ${pool.length} gaya di katalog untuk rambut ${labels.hairLength[prefs.hairLength].toLowerCase()}, sehingga rekomendasi ditampilkan seadanya.${lengthNote}`;
      } else if (eligible.length < 3) {
        note = `Belum ada cukup gaya di katalog yang sepenuhnya cocok dengan ${condText}. Berikut alternatif terdekat yang paling mendekati preferensi Anda.${lengthNote}`;
      } else {
        note = `Belum ada gaya yang mencapai tingkat kecocokan ideal (≥ ${threshold}%) untuk ${condText}. Berikut alternatif terdekat yang paling mendekati.${lengthNote}`;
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
    extractMakeupFeatures, classifyMakeupStyle, MAKEUP_STYLES, MAKEUP_PROFILES, MAKEUP_FEATURE_WEIGHTS,
    detectHairProfile, detectHeadCover, detectHairDensity, estimateHairLength, MALE_LABEL_HINTS, FEMALE_LABEL_HINTS,
    extractOutfitFeatures, classifyOutfitStyle, OUTFIT_STYLES, OUTFIT_PROFILES, OUTFIT_FEATURE_WEIGHTS,
    MEN_OUTFIT_STYLES, MEN_OUTFIT_PROFILES, MEN_CLASS_TO_OUTFIT, menVotesFromLabels,
    recommend, cloneConfig, HOOKS, ADJ_TYPE, ADJ_LEN
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Engine;
  global.Engine = Engine;
})(typeof window !== 'undefined' ? window : globalThis);
