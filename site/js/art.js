/* =========================================================
   Dyson AI StyleMatch — Ilustrasi SVG (20 hairstyle & produk)
   Semua gambar dibuat secara vektor di runtime sehingga
   website tidak membutuhkan aset eksternal.
   ========================================================= */
(function (global) {
  'use strict';

  const uri = (svg) => 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  const cache = {};

  /* Cermin horizontal untuk menggambar sisi kiri & kanan sekaligus */
  const M = (s) => s + '<g transform="translate(400,0) scale(-1,1)">' + s + '</g>';

  const BG = {
    warm: ['#ffe9d9', '#ffd2bd', '#ffb98f'],
    cool: ['#e4edff', '#d3e0ff', '#9db9ff'],
    neutral: ['#f1f3f7', '#e2e8f1', '#a9b8cf'],
    bold: ['#ffe1ee', '#e8dcff', '#c3a6ff'],
    earthy: ['#f3ead9', '#e8d6bb', '#d3ad7c'],
    rose: ['#ffe6e6', '#ffd9df', '#ffb3c1'],
    mint: ['#e0f5ee', '#d2efe6', '#9fd9c4']
  };
  const SHOULDER = { warm: '#5b3a3a', cool: '#1d2f55', neutral: '#22314d', bold: '#3a2450', earthy: '#3f3a2c', rose: '#5a2d3d', mint: '#254a45' };

  /* Data path rambut: "back" & "front" berupa data path (digambar dua sisi dengan M) atau markup SVG penuh.
     hair/skin opsional untuk variasi warna kulit & rambut. */
  const STYLES = {
    'bob-cut': {
      bg: 'cool', hair: ['#6b4226', '#3a2314'],
      back: 'M200 72 C 134 72 110 126 112 180 C 113 212 126 240 150 250 L 152 200 C 154 150 170 108 200 108 Z',
      front: 'M200 66 C 140 66 112 114 120 172 C 126 150 140 138 200 138 C 260 138 274 150 280 172 C 288 114 260 66 200 66 Z'
    },
    'pixie-cut': {
      bg: 'mint', hair: ['#2c1d16', '#130c08'], skin: ['#f4cba8', '#e7b28c'],
      back: 'M200 82 C 150 82 128 124 132 170 C 134 190 142 204 152 208 L 152 160 C 154 124 172 100 200 100 Z',
      front: 'M200 68 C 146 68 120 112 124 160 L 138 138 L 146 156 L 160 128 L 172 146 L 190 122 L 204 144 L 222 120 L 236 146 L 252 128 L 264 158 L 270 138 C 280 114 254 68 200 68 Z'
    },
    'lob': {
      bg: 'rose', hair: ['#8a5a2b', '#5a3416'],
      back: 'M200 72 C 134 72 108 128 110 184 L 106 270 C 106 292 140 296 146 274 L 150 200 C 152 150 170 108 200 108 Z',
      front: 'M200 66 C 142 66 114 114 122 170 C 132 134 152 112 188 108 C 228 104 254 122 278 170 C 286 114 258 66 200 66 Z',
      faceFraming: true
    },
    'layered-hair': {
      bg: 'bold', hair: ['#7a4a28', '#452713'],
      back: 'M200 70 C 122 70 88 130 96 194 C 102 242 70 262 80 302 C 90 338 138 342 152 314 C 160 298 142 286 146 260 C 152 226 128 208 134 176 C 140 140 168 108 200 108 Z',
      front: 'M200 60 C 136 60 108 108 118 160 C 132 122 160 100 200 100 C 242 100 270 122 282 160 C 292 108 264 60 200 60 Z'
    },
    'straight-hair': {
      bg: 'cool', hair: ['#221712', '#0f0a08'],
      back: 'M200 72 C 136 72 114 126 116 178 L 112 340 C 114 358 146 360 150 340 L 152 200 C 154 150 170 108 200 108 Z',
      front: 'M200 66 C 146 66 118 112 122 168 C 130 128 154 106 196 104 C 232 102 262 122 280 168 C 284 112 254 66 200 66 Z',
      shine: 'M150 140 C 148 190 146 250 146 320'
    },
    'wavy-hair': {
      bg: 'warm', hair: ['#8f5f33', '#5b3517'],
      back: 'M200 74 C 128 74 106 136 112 186 C 118 226 88 250 98 292 C 108 330 142 340 154 314 C 164 292 142 280 144 252 C 146 224 158 214 154 182 C 148 138 170 104 200 104 Z',
      front: 'M200 68 C 142 68 114 116 122 166 C 134 132 158 114 200 114 C 242 114 266 132 278 166 C 286 116 258 68 200 68 Z'
    },
    'curly-hair': {
      bg: 'earthy', hair: ['#3a2418', '#1e120c'], skin: ['#e8b892', '#d69c74'],
      backExtra:
        '<circle cx="200" cy="86" r="44" fill="url(#hair)"/>' +
        M('<circle cx="130" cy="122" r="34" fill="url(#hair)"/><circle cx="108" cy="168" r="34" fill="url(#hair)"/><circle cx="102" cy="216" r="36" fill="url(#hair)"/><circle cx="116" cy="262" r="34" fill="url(#hair)"/><circle cx="138" cy="300" r="30" fill="url(#hair)"/><circle cx="132" cy="338" r="22" fill="url(#hair)"/>'),
      back: '',
      front: '<circle cx="200" cy="100" r="26" fill="url(#hair)"/>' +
        M('<circle cx="160" cy="112" r="22" fill="url(#hair)"/><circle cx="134" cy="144" r="22" fill="url(#hair)"/><circle cx="116" cy="184" r="18" fill="url(#hair)"/>')
    },
    'afro': {
      bg: 'rose', hair: ['#2b1a12', '#120a07'], skin: ['#b97a52', '#9a5f3c'],
      backExtra:
        '<circle cx="200" cy="150" r="88" fill="url(#hair)"/>' +
        M('<circle cx="126" cy="118" r="32" fill="url(#hair)"/><circle cx="108" cy="164" r="32" fill="url(#hair)"/><circle cx="110" cy="212" r="30" fill="url(#hair)"/><circle cx="134" cy="252" r="28" fill="url(#hair)"/><circle cx="160" cy="82" r="30" fill="url(#hair)"/>') +
        '<circle cx="200" cy="72" r="34" fill="url(#hair)"/>' +
        '<path d="M150 120 q 16 -14 32 0 M236 150 q 14 -16 28 -4 M124 196 q 14 -14 30 -4 M244 230 q 16 -10 26 4 M168 262 q 16 -12 32 0" fill="none" stroke="#6a4a38" stroke-width="4" opacity=".38" stroke-linecap="round"/>',
      back: '',
      front: '<ellipse cx="200" cy="112" rx="46" ry="20" fill="url(#hair)"/>' + M('<circle cx="158" cy="120" r="16" fill="url(#hair)"/>')
    },
    'ponytail': {
      bg: 'mint', hair: ['#5a3a26', '#2b1a11'],
      backExtra: '<path d="M220 96 C 270 104 298 150 294 208 C 290 260 268 300 278 346 C 282 364 258 372 250 350 C 240 322 262 286 258 246 C 252 196 238 150 212 120 Z" fill="url(#hair)"/>',
      back: '',
      front: 'M200 70 C 148 70 122 114 126 164 C 134 130 156 112 200 112 C 244 112 266 130 274 164 C 278 114 252 70 200 70 Z',
      shineTop: 'M138 150 C 158 114 242 114 262 150'
    },
    'high-ponytail': {
      bg: 'cool', hair: ['#3b2618', '#1c110b'], skin: ['#f3c9a8', '#e7b590'],
      backExtra: '<path d="M226 82 C 292 72 340 118 334 186 C 330 236 300 262 304 310 C 306 336 286 352 270 340 C 256 330 274 302 270 274 C 264 236 288 214 284 178 C 280 140 258 118 228 112 Z" fill="url(#hair)"/>',
      back: '',
      front: 'M200 72 C 150 72 124 114 128 164 C 136 132 158 114 200 114 C 242 114 264 132 272 164 C 276 114 250 72 200 72 Z',
      shineTop: 'M138 150 C 158 114 242 114 262 150'
    },
    'low-ponytail': {
      bg: 'neutral', hair: ['#6e4526', '#3a2313'],
      backExtra: '<path d="M212 240 C 246 252 264 300 262 344 C 260 372 238 382 226 364 C 216 348 232 318 228 290 C 224 266 214 254 204 248 Z" fill="url(#hair)"/><ellipse cx="216" cy="248" rx="17" ry="9" fill="#2f3b57" opacity=".55"/>',
      back: '',
      front: 'M200 70 C 142 70 116 116 122 168 C 136 130 164 108 200 108 C 236 108 264 130 278 168 C 284 116 258 70 200 70 Z',
      centerPart: true, shineTop: 'M138 152 C 158 116 242 116 262 152'
    },
    'bun': {
      bg: 'neutral', hair: ['#4a2e1d', '#24150d'],
      backExtra: '<circle cx="200" cy="272" r="36" fill="url(#hair)"/><path d="M180 266 Q 200 246 220 266" fill="none" stroke="#7a4e33" stroke-width="4" opacity=".55" stroke-linecap="round"/>',
      back: 'M200 74 C 132 74 112 134 118 186 C 122 210 134 226 150 230 L 152 190 C 150 142 170 106 200 106 Z',
      front: 'M200 66 C 146 66 118 112 122 168 C 130 128 154 106 196 104 C 232 102 262 122 280 168 C 284 112 254 66 200 66 Z'
    },
    'messy-bun': {
      bg: 'warm', hair: ['#7a4e2c', '#422713'],
      backExtra:
        '<circle cx="200" cy="56" r="30" fill="url(#hair)"/><path d="M178 50 Q 200 18 222 50" fill="none" stroke="url(#hair)" stroke-width="12" stroke-linecap="round"/><path d="M186 44 Q 200 26 214 44" fill="none" stroke="#7a4e33" stroke-width="3" opacity=".5" stroke-linecap="round"/>',
      back: 'M200 78 C 136 78 116 136 122 186 C 126 210 138 224 150 228 L 152 190 C 150 144 170 110 200 110 Z',
      front: 'M200 76 C 144 76 118 122 124 170 C 138 134 162 116 200 116 C 238 116 262 134 276 170 C 282 122 256 76 200 76 Z',
      looseStrands: true
    },
    'top-knot': {
      bg: 'bold', hair: ['#2f1e15', '#150d09'],
      backExtra: '<ellipse cx="200" cy="82" rx="30" ry="14" fill="url(#hair)"/><circle cx="200" cy="52" r="31" fill="url(#hair)"/><path d="M182 50 Q 200 28 218 50" fill="none" stroke="#7a4e33" stroke-width="3.5" opacity=".5" stroke-linecap="round"/>',
      back: 'M200 76 C 138 76 116 134 122 186 C 126 208 136 222 150 226 L 152 190 C 150 144 170 110 200 110 Z',
      front: 'M200 74 C 150 74 124 114 128 162 C 136 132 158 114 200 114 C 242 114 264 132 272 162 C 276 114 250 74 200 74 Z',
      shineTop: 'M138 148 C 158 112 242 112 262 148'
    },
    'french-braid': {
      bg: 'neutral', hair: ['#8a5a2b', '#55321a'],
      backExtra: (function () {
        const seg = [[246, 110, -35, 19, 14], [261, 132, -30, 19, 14], [272, 157, -24, 19, 13], [280, 184, -18, 19, 13], [286, 212, -12, 18, 12], [290, 240, -8, 18, 12], [293, 268, -5, 17, 11], [296, 296, -3, 16, 10], [299, 322, 0, 15, 9], [301, 346, 0, 12, 7]];
        return '<g fill="url(#hair)">' + seg.map((s) => `<ellipse cx="${s[0]}" cy="${s[1]}" rx="${s[3]}" ry="${s[4]}" transform="rotate(${s[2]} ${s[0]} ${s[1]})"/>`).join('') + '</g>';
      })(),
      back: 'M200 74 C 136 74 114 132 120 184 C 124 210 136 226 150 230 L 152 190 C 150 142 170 106 200 106 Z',
      front: 'M200 70 C 142 70 116 116 122 168 C 136 130 164 108 200 108 C 236 108 264 130 278 168 C 284 116 258 70 200 70 Z',
      centerPart: true
    },
    'fishtail-braid': {
      bg: 'earthy', hair: ['#a06a3a', '#6a4220'], skin: ['#f7d3b3', '#eec0a0'],
      backExtra: (function () {
        const seg = [[243, 112, -32, 15, 12], [254, 132, 26, 15, 12], [265, 154, -24, 15, 12], [274, 178, 22, 14, 11], [282, 203, -18, 14, 11], [288, 228, 16, 14, 11], [292, 254, -12, 13, 10], [296, 280, 10, 13, 10], [299, 305, -8, 12, 9], [301, 328, 6, 11, 8], [302, 348, 0, 10, 7]];
        return '<g fill="url(#hair)">' + seg.map((s) => `<ellipse cx="${s[0]}" cy="${s[1]}" rx="${s[3]}" ry="${s[4]}" transform="rotate(${s[2]} ${s[0]} ${s[1]})"/>`).join('') + '</g><g fill="none" stroke="#d9a877" stroke-width="2" opacity=".45" stroke-linecap="round"><path d="M246 122 L 254 142 M266 158 L 272 180 M280 208 L 286 232 M290 256 L 294 280"/></g>';
      })(),
      back: 'M200 74 C 136 74 114 132 120 184 C 124 210 136 226 150 230 L 152 190 C 150 142 170 106 200 106 Z',
      front: 'M200 68 C 140 68 112 116 120 168 C 134 130 162 108 190 106 C 226 102 262 122 280 168 C 288 114 258 68 200 68 Z'
    },
    'braided-pigtails': {
      bg: 'warm', hair: ['#5b3a22', '#2e1c10'],
      backExtra: (function () {
        const seg = [[152, 306, 18, 15, 15], [148, 326, -16, 15, 14], [150, 346, 16, 14, 13], [148, 364, -14, 14, 12], [150, 380, 12, 13, 11], [150, 394, -8, 12, 9], [150, 404, 4, 10, 7]];
        const one = seg.map((s) => `<ellipse cx="${s[0]}" cy="${s[1]}" rx="${s[3]}" ry="${s[4]}" transform="rotate(${s[2]} ${s[0]} ${s[1]})"/>`).join('');
        return '<g fill="url(#hair)">' + M(one) + '</g>' + M('<circle cx="158" cy="282" r="8" fill="#e26d7f"/>');
      })(),
      back: 'M200 76 C 140 76 118 134 124 186 C 128 214 140 230 154 234 L 152 190 C 150 144 170 108 200 108 Z',
      front: 'M200 70 C 142 70 116 116 122 168 C 136 130 164 108 200 108 C 236 108 264 130 278 168 C 284 116 258 70 200 70 Z',
      centerPart: true
    },
    'half-up-half-down': {
      bg: 'rose', hair: ['#93643a', '#5c3819'],
      backExtra: '<ellipse cx="200" cy="88" rx="32" ry="22" fill="url(#hair)"/><path d="M214 94 C 252 98 264 128 282 152" fill="none" stroke="url(#hair)" stroke-width="16" stroke-linecap="round"/>' + M('<path d="M214 94 C 252 98 264 128 282 152" fill="none" stroke="url(#hair)" stroke-width="16" stroke-linecap="round"/>'),
      back: 'M200 74 C 128 74 108 136 114 186 C 120 224 92 246 102 286 C 112 322 144 330 154 306 C 162 286 142 276 144 250 C 146 222 158 212 154 182 C 148 138 170 104 200 104 Z',
      front: 'M200 68 C 142 68 114 116 122 166 C 134 132 158 114 200 114 C 242 114 266 132 278 166 C 286 116 258 68 200 68 Z'
    },
    'space-buns': {
      bg: 'bold', hair: ['#3a2519', '#1d120c'],
      backExtra:
        '<circle cx="148" cy="66" r="30" fill="url(#hair)"/><circle cx="252" cy="66" r="30" fill="url(#hair)"/>' +
        '<path d="M136 62 Q 148 40 162 60 M224 62 Q 250 40 264 62" fill="none" stroke="#7a4e33" stroke-width="3.5" opacity=".5" stroke-linecap="round"/>' +
        '<path d="M160 84 C 140 76 128 84 124 100 M240 84 C 260 76 272 84 276 100" fill="none" stroke="url(#hair)" stroke-width="13" stroke-linecap="round"/>',
      back: 'M200 78 C 140 78 118 136 124 186 C 128 222 102 244 112 282 C 120 312 150 316 158 296 C 164 280 146 270 148 250 C 150 224 160 214 156 184 C 150 142 170 110 200 110 Z',
      front: 'M200 72 C 146 72 120 116 124 166 C 138 132 162 112 200 112 C 238 112 262 132 276 166 C 280 116 254 72 200 72 Z',
      centerPart: true
    },
    'bangs': {
      bg: 'warm', hair: ['#2a1a12', '#120b08'],
      back: 'M200 72 C 136 72 114 126 116 178 L 112 340 C 114 358 146 360 150 340 L 152 200 C 154 150 170 108 200 108 Z',
      front: 'M200 66 C 140 66 112 114 120 176 C 126 152 140 140 200 140 C 260 140 274 152 280 176 C 288 114 260 66 200 66 Z',
      shine: 'M150 190 C 148 230 146 280 146 328', fringeLines: true
    }
  };

  /* Nilai back/front berupa data path ("M200 ...") atau markup SVG (untuk curly/afro). */
  const hairShape = (v) => {
    if (!v) return '';
    const t = v.trim();
    return t.charAt(0) === '<' ? t : `<path d="${t}" fill="url(#hair)"/>`;
  };

  function portrait(kind) {
    const S = STYLES[kind] || STYLES['wavy-hair'];
    const bg = BG[S.bg] || BG.neutral;
    const shoulder = SHOULDER[S.bg] || SHOULDER.neutral;
    const hair = S.hair || ['#5a3a26', '#2b1a11'];
    const skin = S.skin || ['#f6cfae', '#ecb992'];
    const skinShade = S.skin ? S.skin[1] : '#e3ab84';

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="400" height="400">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/>
    </linearGradient>
    <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${hair[0]}"/><stop offset="1" stop-color="${hair[1]}"/>
    </linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${skin[0]}"/><stop offset="1" stop-color="${skin[1]}"/>
    </linearGradient>
  </defs>
  <rect width="400" height="400" fill="url(#bg)"/>
  <circle cx="318" cy="76" r="58" fill="${bg[2]}" opacity=".38"/>
  <circle cx="74" cy="322" r="84" fill="${bg[2]}" opacity=".24"/>
  <circle cx="200" cy="176" r="118" fill="#ffffff" opacity=".28"/>
  <!-- bahu -->
  <path d="M48 400 C 62 326 128 296 200 296 C 272 296 338 326 352 400 Z" fill="${shoulder}"/>
  <path d="M170 300 Q 200 330 230 300 L 224 348 Q 200 360 176 348 Z" fill="${shoulder}" opacity=".55"/>
  <!-- rambut belakang -->
  ${M(hairShape(S.back))}
  ${S.backExtra || ''}
  <!-- leher -->
  <rect x="178" y="214" width="44" height="64" rx="20" fill="${skinShade}"/>
  <!-- telinga -->
  <ellipse cx="147" cy="176" rx="8" ry="13" fill="${skin[1]}"/><ellipse cx="253" cy="176" rx="8" ry="13" fill="${skin[1]}"/>
  <!-- wajah -->
  <ellipse cx="200" cy="170" rx="53" ry="63" fill="url(#skin)"/>
  <!-- alis & mata -->
  <path d="M168 156 Q 180 150 191 155" fill="none" stroke="#3a2518" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M209 155 Q 220 150 232 156" fill="none" stroke="#3a2518" stroke-width="3.2" stroke-linecap="round"/>
  <ellipse cx="180" cy="169" rx="5.4" ry="4" fill="#2a1a12"/><ellipse cx="220" cy="169" rx="5.4" ry="4" fill="#2a1a12"/>
  <circle cx="181.8" cy="167.6" r="1.3" fill="#fff"/><circle cx="221.8" cy="167.6" r="1.3" fill="#fff"/>
  <path d="M171 163 L 189 165" stroke="#2a1a12" stroke-width="1.6" opacity=".5"/><path d="M229 163 L 211 165" stroke="#2a1a12" stroke-width="1.6" opacity=".5"/>
  <!-- hidung -->
  <path d="M200 178 Q 195 190 201 192" fill="none" stroke="#c98f6c" stroke-width="2.4" stroke-linecap="round"/>
  <!-- pipi -->
  <ellipse cx="167" cy="190" rx="10" ry="6" fill="#f29b8f" opacity=".3"/><ellipse cx="233" cy="190" rx="10" ry="6" fill="#f29b8f" opacity=".3"/>
  <!-- bibir -->
  <path d="M187 205 Q 193 199 200 203 Q 207 199 213 205 Q 200 216 187 205 Z" fill="#c9605f"/>
  <path d="M190 205 Q 200 208 210 205" fill="none" stroke="#9c3f45" stroke-width="1.2" opacity=".6"/>
  <!-- helai rambut di sekitar wajah -->
  ${S.faceFraming ? M('<path d="M150 146 C 138 178 142 210 130 244" fill="none" stroke="url(#hair)" stroke-width="8" stroke-linecap="round"/>') : ''}
  ${S.looseStrands ? M('<path d="M149 196 C 138 226 146 256 134 286" fill="none" stroke="' + hair[1] + '" stroke-width="6" stroke-linecap="round"/><path d="M155 214 C 148 236 152 250 146 266" fill="none" stroke="' + hair[1] + '" stroke-width="4" stroke-linecap="round" opacity=".8"/>') : ''}
  <!-- rambut depan -->
  ${M(hairShape(S.front))}
  ${S.centerPart ? `<path d="M200 68 L 200 108" stroke="${skin[1]}" stroke-width="3" stroke-linecap="round" opacity=".85"/>` : ''}
  ${S.shine ? `<path d="${S.shine}" fill="none" stroke="#ffffff" stroke-width="5" opacity=".22" stroke-linecap="round"/>` : ''}
  ${S.shineTop ? `<path d="${S.shineTop}" fill="none" stroke="#ffffff" stroke-width="5" opacity=".2" stroke-linecap="round"/>` : ''}
  ${S.fringeLines ? '<path d="M170 138 L 172 112 M188 140 L 189 108 M200 140 L 200 106 M212 140 L 211 108 M230 138 L 228 112" fill="none" stroke="#ffffff" stroke-width="2" opacity=".14" stroke-linecap="round"/>' : ''}
</svg>`;
  }

  /* ---------------- Produk Dyson (200x200) ---------------- */
  function deviceArt(id) {
    const wrap = (inner, defs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><defs>${defs}
      <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3efe9"/><stop offset=".5" stop-color="#c9c3ba"/><stop offset="1" stop-color="#8e8880"/></linearGradient>
      <linearGradient id="handle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3c3f52"/><stop offset=".5" stop-color="#6b6f88"/><stop offset="1" stop-color="#2c2e3d"/></linearGradient>
    </defs>${inner}</svg>`;

    if (id === 'dyson-airwrap') {
      return wrap(`
        <circle cx="100" cy="100" r="86" fill="#fdeee4"/>
        <path d="M52 54 C 30 96 44 142 84 160" fill="none" stroke="#e7b48f" stroke-width="6" stroke-linecap="round" opacity=".7"/>
        <path d="M148 54 C 170 96 156 142 116 160" fill="none" stroke="#e7b48f" stroke-width="6" stroke-linecap="round" opacity=".7"/>
        <rect x="76" y="20" width="48" height="96" rx="22" fill="url(#copper)"/>
        <rect x="76" y="20" width="14" height="96" rx="7" fill="#ffffff" opacity=".22"/>
        <ellipse cx="100" cy="22" rx="24" ry="8" fill="#e9c3a6"/>
        <rect x="86" y="112" width="28" height="72" rx="14" fill="url(#handle)"/>
        <circle cx="100" cy="146" r="5" fill="#d8dbe8"/><rect x="96" y="160" width="8" height="3" rx="1.5" fill="#9aa0b8"/>
      `, '<linearGradient id="copper" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b97a54"/><stop offset=".45" stop-color="#f0cdb4"/><stop offset="1" stop-color="#9a5f3f"/></linearGradient>');
    }
    if (id === 'dyson-supersonic') {
      return wrap(`
        <circle cx="100" cy="100" r="86" fill="#efeaff"/>
        <rect x="88" y="78" width="24" height="90" rx="12" fill="url(#handle)"/>
        <circle cx="100" cy="140" r="6" fill="#b9b2ff"/><rect x="95" y="152" width="10" height="3" rx="1.5" fill="#9a94c9"/>
        <rect x="36" y="38" width="128" height="48" rx="24" fill="url(#purple)"/>
        <circle cx="100" cy="62" r="11" fill="#efeaff"/><circle cx="100" cy="62" r="6" fill="#8e7bd8"/>
        <rect x="48" y="46" width="104" height="9" rx="4.5" fill="#fff" opacity=".3"/>
      `, '<linearGradient id="purple" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b3a2f2"/><stop offset=".5" stop-color="#7a66cf"/><stop offset="1" stop-color="#4a3d8f"/></linearGradient>');
    }
    if (id === 'dyson-corrale') {
      return wrap(`
        <circle cx="100" cy="100" r="86" fill="#e6efff"/>
        <g transform="rotate(-11 46 88)"><rect x="40" y="76" width="132" height="26" rx="13" fill="url(#metal)"/><rect x="66" y="98" width="96" height="6" rx="3" fill="#2b2f45"/><rect x="44" y="80" width="70" height="6" rx="3" fill="#fff" opacity=".5"/></g>
        <g transform="rotate(11 46 112)"><rect x="40" y="98" width="132" height="26" rx="13" fill="url(#metal)"/><rect x="66" y="96" width="96" height="6" rx="3" fill="#2b2f45"/></g>
        <circle cx="46" cy="100" r="13" fill="#3b425c"/><circle cx="46" cy="100" r="5" fill="#9aa6c9"/>
        <circle cx="160" cy="130" r="4" fill="#4a7fd6"/>
      `, '');
    }
    // dyson-airstrait
    return wrap(`
      <circle cx="100" cy="100" r="86" fill="#e2f5f0"/>
      <g transform="rotate(-9 100 92)"><rect x="88" y="24" width="24" height="74" rx="12" fill="url(#teal)"/><rect x="93" y="34" width="14" height="40" rx="5" fill="#ffffff" opacity=".35"/></g>
      <g transform="rotate(9 100 92)"><rect x="88" y="24" width="24" height="74" rx="12" fill="url(#teal2)"/></g>
      <rect x="86" y="86" width="28" height="22" rx="10" fill="#2f5b55"/>
      <rect x="86" y="104" width="28" height="68" rx="14" fill="url(#handle)"/>
      <circle cx="100" cy="136" r="5.5" fill="#9fe3d6"/><rect x="95" y="148" width="10" height="3" rx="1.5" fill="#9aa0b8"/>
    `, '<linearGradient id="teal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#57b3a4"/><stop offset="1" stop-color="#2f7f73"/></linearGradient><linearGradient id="teal2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3d9a8b"/><stop offset="1" stop-color="#237066"/></linearGradient>');
  }

  const LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40">
    <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d8bfd"/><stop offset="1" stop-color="#8f6bff"/></linearGradient></defs>
    <rect width="40" height="40" rx="12" fill="url(#lg)"/>
    <path d="M10.5 22 C 14 12.5 26 12.5 29.5 22" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <circle cx="20" cy="27" r="2.6" fill="#fff"/>
  </svg>`;

  /* Foto referensi per hairstyle (file lokal di assets/hairstyles/).
     Bila foto tidak tersedia, website otomatis memakai ilustrasi SVG di atas. */
  const PHOTO_IDS = new Set([
    'bob-cut', 'pixie-cut', 'lob', 'layered-hair', 'straight-hair', 'wavy-hair', 'curly-hair', 'afro',
    'ponytail', 'high-ponytail', 'low-ponytail', 'bun', 'messy-bun', 'top-knot', 'french-braid',
    'fishtail-braid', 'braided-pigtails', 'half-up-half-down', 'space-buns', 'bangs'
  ]);

  const Art = {
    /* Gambar utama hairstyle: foto referensi (JPG) bila ada, jika tidak ilustrasi SVG. */
    hairURI(kind) {
      if (PHOTO_IDS.has(kind)) return 'assets/hairstyles/' + kind + '.jpg';
      return Art.portraitURI(kind);
    },
    hasPhoto(kind) { return PHOTO_IDS.has(kind); },
    portraitURI(kind) {
      const key = 'p:' + kind;
      if (!cache[key]) cache[key] = uri(portrait(kind));
      return cache[key];
    },
    deviceURI(id) {
      const key = 'd:' + id;
      if (!cache[key]) cache[key] = uri(deviceArt(id));
      return cache[key];
    },
    logoSVG() { return LOGO; }
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = Art;
  global.Art = Art;
})(typeof window !== 'undefined' ? window : globalThis);
