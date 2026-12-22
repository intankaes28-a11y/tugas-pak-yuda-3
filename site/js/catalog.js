/* =========================================================
   Dyson AI StyleMatch — Katalog Data
   Berisi produk Dyson, aksesori, 70 hairstyle populer (40 wanita + 30 pria),
   label, serta bobot default.
   ========================================================= */
(function (global) {
  'use strict';

  const DEVICES = [
    {
      id: 'dyson-airwrap',
      gender: 'female',
      name: 'Dyson Airwrap',
      tagline: 'Multi-styler',
      color: '#c07a4e',
      description: 'Menata rambut basah hingga kering dengan teknologi udara Coanda: curling, waving, smoothing, dan volumizing tanpa panas berlebih.',
      functions: [
        'Membentuk curl dan wave dengan udara, bukan pelat panas',
        'Menghaluskan sekaligus mengeringkan rambut lebih cepat',
        'Memberi volume di akar dan ujung rambut melengkung'
      ],
      productUrl: 'https://www.dyson.co.id/'
    },
    {
      id: 'dyson-supersonic',
      gender: 'female',
      name: 'Dyson Supersonic',
      tagline: 'Hair dryer',
      color: '#7d6bd6',
      description: 'Pengering rambut dengan kontrol panas cerdas dan aliran udara terkendali untuk hasil cepat tanpa panas yang merusak.',
      functions: [
        'Mengeringkan rambut cepat dengan panas terkendali',
        'Diffuser menyebarkan udara untuk menjaga tekstur dan volume rambut',
        'Concentrator nozzle mengarahkan udara untuk styling presisi'
      ],
      productUrl: 'https://www.dyson.co.id/'
    },
    {
      id: 'dyson-corrale',
      gender: 'female',
      name: 'Dyson Corrale',
      tagline: 'Straightener',
      color: '#4a7fd6',
      description: 'Penata rambut dengan pelat fleksibel yang menyesuaikan diri pada helai rambut untuk hasil lurus atau curl yang rapi dengan panas lebih merata.',
      functions: [
        'Meluruskan rambut dengan hasil sleek dan mengilap',
        'Membentuk curl dan ujung melengkung dengan pelat fleksibel',
        'Bekerja tanpa kabel hingga 30 menit'
      ],
      productUrl: 'https://www.dyson.co.id/'
    },
    {
      id: 'dyson-airstrait',
      gender: 'female',
      name: 'Dyson Airstrait',
      tagline: 'Wet-to-dry straightener',
      color: '#3d9a8b',
      description: 'Meluruskan rambut basah hingga kering hanya dengan udara, tanpa pelat panas, untuk hasil lurus alami dan bervolume.',
      functions: [
        'Meluruskan dari kondisi basah tanpa perlu blow-dry terpisah',
        'Menjaga tekstur alami dan kilau rambut',
        'Cocok untuk hasil lurus yang lembut dan tidak kaku'
      ],
      productUrl: 'https://www.dyson.co.id/'
    }
  ];

  const ACCESSORIES = [
    { id: 'barrel-30', name: 'Barrel 30 mm', note: 'Membentuk gelombang lembut dan curl berukuran sedang.', deviceId: 'dyson-airwrap' },
    { id: 'barrel-40', name: 'Barrel 40 mm', note: 'Membentuk gelombang besar ala Hollywood.', deviceId: 'dyson-airwrap' },
    { id: 'round-brush', name: 'Round volumizing brush', note: 'Memberi volume di akar dan ujung rambut melengkung.', deviceId: 'dyson-airwrap' },
    { id: 'smoothing-dryer', name: 'Coanda smoothing dryer', note: 'Mengeringkan sekaligus menghaluskan rambut.', deviceId: 'dyson-airwrap' },
    { id: 'soft-brush', name: 'Soft smoothing brush', note: 'Untuk rambut halus dan hasil blowout natural.', deviceId: 'dyson-airwrap' },
    { id: 'diffuser', name: 'Diffuser', note: 'Menyebarkan udara untuk menjaga tekstur dan volume rambut bergelombang.', deviceId: 'dyson-supersonic' },
    { id: 'concentrator', name: 'Concentrator nozzle', note: 'Mengarahkan udara ke satu titik untuk styling presisi.', deviceId: 'dyson-supersonic' },
    { id: 'wide-tooth-comb', name: 'Sisir bergigi jarang', note: 'Merapikan rambut bergelombang tanpa merusak tekstur.' },
    { id: 'tail-comb', name: 'Sisir ekor', note: 'Membelah rambut dan merapikan garis parting.' },
    { id: 'flat-brush', name: 'Sisir rata', note: 'Membantu meratakan rambut saat styling.' },
    { id: 'bobby-pins', name: 'Bobby pins / jepit rambut', note: 'Mengunci gaya updo, half-up, dan sanggul.' },
    { id: 'hair-tie', name: 'Karet rambut', note: 'Mengikat rambut pada gaya ponytail, bun, atau kepang.' },
    { id: 'hair-donut', name: 'Hair donut / penyangga bun', note: 'Memberi volume pada sanggul atau bun.' }
  ];

  /* ---------- Label pilihan pengguna ---------- */
  const LABELS = {
    analysis: {
      outfit: { title: 'Match My Outfit', tag: 'Outfit', desc: 'Temukan hairstyle yang cocok dengan outfit Anda.' },
      makeup: { title: 'Match My Makeup', tag: 'Makeup', desc: 'Temukan hairstyle yang cocok dengan makeup Anda.' },
      complete: { title: 'Match My Complete Look', tag: 'Complete Look', desc: 'Kombinasikan outfit dan makeup untuk rekomendasi terbaik.' }
    },
    gender: { female: 'Wanita', male: 'Pria' },
    hairType: { straight: 'Straight', wavy: 'Wavy', curly: 'Curly' },
    hairLength: { short: 'Short', medium: 'Medium', long: 'Long' },
    occasion: { daily: 'Daily', work: 'Work', party: 'Party', wedding: 'Wedding', dinner: 'Dinner' },
    stylePreference: { natural: 'Natural', elegant: 'Elegant', glamorous: 'Glamorous', casual: 'Casual' },
    outfitStyle: {
      'clean-girl': 'Clean Girl', 'old-money': 'Old Money', stockholm: 'Stockholm', 'city-girl': 'City Girl',
      'soft-casual': 'Soft Casual', 'rich-girl': 'Rich Girl', preppy: 'Preppy', 'romantic-minimal': 'Romantic Minimal',
      coquette: 'Coquette', 'cottage-girl': 'Cottage Girl', 'dreamy-dress': 'Dreamy Dress', vintage: 'Vintage',
      y2k: 'Y2K', streetwear: 'Streetwear', 'urban-edge': 'Urban Edge', 'sporty-luxe': 'Sporty Luxe',
      baggy: 'Baggy', 'casual-cool': 'Casual Cool', gothic: 'Gothic', baddie: 'Baddie', cowgirl: 'Cowgirl'
    },
    outfitItem: {
      'wide-leg-pants': 'Wide Leg Pants', 'loose-fit-pants': 'Loose Fit Pants', 'flare-pants': 'Flare Pants',
      'bootcut-pants': 'Bootcut Pants', 'low-rise-pants': 'Low Rise Pants', 'high-waist-flare': 'High Waist Flare',
      'bootcut-jeans': 'Bootcut Jeans', 'mini-shorts': 'Shorts (Mini)', 'palazzo-pants': 'Palazzo Pants',
      'wide-leg-jeans': 'Wide Leg Jeans', 'flare-jeans': 'Flare Jeans', 'straight-leg-jeans': 'Straight Leg Jeans',
      'biker-shorts': 'Biker Shorts', 'hot-pants': 'Hot Pants', 'cargo-pants': 'Cargo Pants',
      'pleated-midi-skirt': 'Pleated Midi Skirt', 'mini-skirt': 'Mini Skirt', 'maxi-skirt': 'Maxi Skirt',
      'mini-dress': 'Mini Dress', 'midi-dress': 'Midi Dress', 'maxi-dress': 'Maxi Dress'
    },
    makeupStyle: {
      natural: 'Natural', 'clean-girl': 'Clean Girl', korean: 'Korean', douyin: 'Douyin', igari: 'Igari',
      coquette: 'Coquette', doll: 'Doll', gyaru: 'Gyaru', y2k: 'Y2K', latte: 'Latte', vanilla: 'Vanilla',
      soft: 'Soft', downtown: 'Downtown', grunge: 'Grunge', latina: 'Latina', baddie: 'Baddie',
      'dark-feminine': 'Dark Feminine'
    },
    palette: {
      neutral: 'Netral', warm: 'Hangat', cool: 'Dingin', bold: 'Bold / mencolok', earthy: 'Earthy'
    }
  };

  const FACTOR_LABELS = {
    outfit: 'Outfit', makeup: 'Makeup', hairType: 'Hair Type', hairLength: 'Hair Length',
    occasion: 'Occasion', stylePreference: 'Style Preference'
  };

  /* ---------- Bobot & ambang batas default (dapat diubah di panel admin) ---------- */
  const DEFAULT_CONFIG = {
    threshold: 60,
    weights: {
      outfit: { outfit: 40, makeup: 0, hairType: 15, hairLength: 15, occasion: 15, stylePreference: 15 },
      makeup: { outfit: 0, makeup: 40, hairType: 15, hairLength: 15, occasion: 15, stylePreference: 15 },
      complete: { outfit: 25, makeup: 25, hairType: 10, hairLength: 10, occasion: 15, stylePreference: 15 }
    }
  };

  /* ---------- Katalog 20 Hairstyle ---------- */
  const HAIRSTYLES = [
    {
      id: 'bob-cut',
      gender: 'female',
      name: 'Bob Cut',
      tagline: 'Potongan bob rapi setinggi dagu',
      description: 'Rambut sepanjang dagu dengan garis potongan tegas dan permukaan halus. Tampilan modern, chic, dan mudah dirawat untuk bekerja maupun acara santai.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['neutral', 'cool', 'bold'],
      outfitStyles: ['clean-girl', 'old-money', 'stockholm', 'city-girl', 'rich-girl', 'preppy', 'soft-casual', 'vintage'],
      makeupStyles: ['korean', 'clean-girl', 'doll', 'soft', 'natural', 'y2k'],
      outfitItems: ['wide-leg-pants', 'high-waist-flare', 'mini-skirt', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'daily', 'dinner'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airstrait', accessoryIds: ['flat-brush', 'tail-comb'],
      highlight: 'Garis potongan setinggi dagu mempertegas rahang dan memberi kesan modern.',
      steps: [
        'Semprotkan heat protectant lalu bagi rambut menjadi dua lapisan.',
        'Jepit tiap lapisan dengan Airstrait dari akar ke ujung hingga lurus dan rapi.',
        'Tekuk ujung rambut sedikit ke dalam menggunakan sisir rata saat masih panas.',
        'Beri sedikit serum kilau untuk hasil akhir yang mulus.'
      ],
      tips: [
        'Rapikan kembali bagian ujung dengan panas rendah setiap pagi agar potongan tetap terlihat tegas.',
        'Pilih garis parting dalam atau samping sesuai bentuk wajah untuk hasil terbaik.'
      ]
    },
    {
      id: 'pixie-cut',
      gender: 'female',
      name: 'Pixie Cut',
      tagline: 'Rambut sangat pendek bertekstur dengan karakter kuat',
      description: 'Potongan rambut sangat pendek dengan tekstur dan arah yang jelas. Berani, modern, dan sangat mudah dirawat, sekaligus memperlihatkan fitur wajah.',
      difficulty: 'Mudah', durationMinutes: 6,
      palettes: ['neutral', 'cool', 'bold'],
      outfitStyles: ['urban-edge', 'streetwear', 'gothic', 'baddie', 'stockholm', 'old-money', 'sporty-luxe'],
      makeupStyles: ['grunge', 'downtown', 'dark-feminine', 'natural', 'baddie', 'y2k'],
      outfitItems: ['cargo-pants', 'biker-shorts', 'wide-leg-jeans', 'mini-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush'],
      highlight: 'Rambut pendek bertekstur membuka wajah sepenuhnya sehingga makeup dan aksen outfit lebih terlihat.',
      steps: [
        'Keringkan rambut dengan concentrator nozzle sambil mengangkat akar menggunakan jari atau sikat.',
        'Arahkan rambut ke depan dan ke samping sesuai bentuk yang diinginkan.',
        'Gunakan sedikit pomade atau texture clay untuk memberi definisi pada helai.',
        'Rapikan sisi dan area telinga dengan jari yang diberi sedikit produk.'
      ],
      tips: [
        'Gunakan produk styling secukupnya — mulai dari sedikit lalu tambahkan bila perlu.',
        'Keringkan rambut dari akar ke ujung untuk volume maksimal pada rambut pendek.'
      ]
    },
    {
      id: 'lob',
      gender: 'female',
      name: 'Lob',
      tagline: 'Long bob sebahu yang lembut dan modern',
      description: 'Potongan bob yang melewati dagu hingga sekitar bahu, memberi siluet lembut sekaligus rapi. Mudah ditata lurus maupun dengan ujung melengkung.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['neutral', 'warm', 'cool'],
      outfitStyles: ['clean-girl', 'city-girl', 'rich-girl', 'soft-casual', 'romantic-minimal', 'preppy', 'old-money', 'coquette'],
      makeupStyles: ['korean', 'clean-girl', 'coquette', 'latte', 'soft', 'natural'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'flat-brush'],
      highlight: 'Potongan sebahu memberi bingkai lembut pada wajah dan mudah dipadukan dengan berbagai outfit.',
      steps: [
        'Keringkan rambut hingga 80% lalu semprotkan heat protectant.',
        'Bagi rambut menjadi dua lapisan dan gulung ujungnya ke dalam dengan round volumizing brush.',
        'Tahan 5–8 detik lalu lepaskan; ulangi pada seluruh bagian ujung rambut.',
        'Sisir dengan jari dan beri sedikit serum agar ujung terlihat ringan dan berkilau.'
      ],
      tips: [
        'Untuk wajah bulat, tambahkan sedikit volume di mahkota agar wajah tampak lebih panjang.',
        'Ujung yang melengkung ke dalam memberi kesan rapi untuk kerja, sedangkan ke luar terasa lebih santai.'
      ]
    },
    {
      id: 'layered-hair',
      gender: 'female',
      name: 'Layered Hair',
      tagline: 'Potongan berlayer dengan volume dan gerakan lembut',
      description: 'Rambut dengan beberapa lapisan panjang berbeda yang memberi volume di mahkota dan ujung yang bergerak lembut. Tampilan segar untuk sehari-hari maupun acara.',
      difficulty: 'Sedang', durationMinutes: 20,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['soft-casual', 'city-girl', 'y2k', 'rich-girl', 'romantic-minimal', 'dreamy-dress', 'casual-cool', 'stockholm'],
      makeupStyles: ['baddie', 'soft', 'latte', 'vanilla', 'korean', 'y2k', 'gyaru'],
      outfitItems: ['flare-jeans', 'flare-pants', 'bootcut-pants', 'palazzo-pants', 'mini-skirt', 'midi-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'smoothing-dryer'],
      highlight: 'Lapisan yang tepat mengangkat akar rambut sehingga wajah tampak lebih tirus dan bervolume.',
      steps: [
        'Keringkan rambut hingga 70% kering, lalu angkat akar rambut dengan round volumizing brush.',
        'Tarik tiap bagian lurus ke atas selama beberapa detik untuk membentuk volume di akar.',
        'Gulung bagian ujung pada round brush ke arah dalam, tahan 5 detik, lalu lepaskan.',
        'Semprotkan volume spray di akar dan hairspray ringan di ujung untuk hasil tahan lama.'
      ],
      tips: [
        'Gunakan lapisan rambut yang tidak terlalu tebal agar panas dan udara bekerja merata.',
        'Biarkan setiap gulungan dingin sebelum dibuka untuk volume maksimal.'
      ]
    },
    {
      id: 'straight-hair',
      gender: 'female',
      name: 'Straight Hair',
      tagline: 'Lurus rapi, halus, dan berkilau',
      description: 'Rambut lurus sempurna dengan permukaan halus dan kilau sehat. Tampilan bersih dan profesional yang cocok untuk gaya minimalis maupun formal.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['neutral', 'cool', 'bold'],
      outfitStyles: ['clean-girl', 'old-money', 'stockholm', 'rich-girl', 'city-girl', 'preppy', 'gothic', 'baddie'],
      makeupStyles: ['clean-girl', 'korean', 'douyin', 'natural', 'dark-feminine', 'y2k', 'downtown'],
      outfitItems: ['wide-leg-pants', 'palazzo-pants', 'straight-leg-jeans', 'maxi-skirt', 'bootcut-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium', 'long'],
      occasions: ['work', 'dinner', 'daily'], stylePrefs: ['natural', 'elegant'],
      deviceId: 'dyson-airstrait', accessoryIds: ['tail-comb'],
      highlight: 'Garis lurus yang bersih memberi kesan profesional dan membuat warna outfit lebih menonjol.',
      steps: [
        'Pastikan rambut bersih dan lembap; semprotkan heat protectant.',
        'Bagi rambut menjadi bagian atas dan bawah menggunakan jepit.',
        'Jepit tiap bagian dengan Airstrait dari akar ke ujung, perlahan, hingga kering dan lurus.',
        'Rapikan dengan sisir ekor dan beri sedikit serum anti-frizz untuk kilau ekstra.'
      ],
      tips: [
        'Mulai dari bagian bawah lalu lanjut ke lapisan atas agar hasil lebih rapi dan merata.',
        'Gunakan setting "wet" untuk rambut basah dan "dry" untuk merapikan ulang di hari berikutnya.'
      ]
    },
    {
      id: 'wavy-hair',
      gender: 'female',
      name: 'Wavy Hair',
      tagline: 'Gelombang lembut yang natural dan mudah ditata',
      description: 'Rambut dengan gelombang lembut mulai dari tengah panjang hingga ujung. Memberi kesan ramah, feminin, dan tidak berlebihan sehingga cocok untuk berbagai kesempatan.',
      difficulty: 'Mudah', durationMinutes: 15,
      palettes: ['warm', 'earthy', 'neutral'],
      outfitStyles: ['cottage-girl', 'romantic-minimal', 'dreamy-dress', 'soft-casual', 'coquette', 'vintage', 'cowgirl', 'clean-girl'],
      makeupStyles: ['igari', 'coquette', 'vanilla', 'latte', 'soft', 'clean-girl', 'natural', 'latina'],
      outfitItems: ['flare-pants', 'flare-jeans', 'loose-fit-pants', 'maxi-skirt', 'midi-dress', 'maxi-dress', 'high-waist-flare'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'dinner', 'party'], stylePrefs: ['natural', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'smoothing-dryer'],
      highlight: 'Gelombang lembut memberi dimensi pada rambut tanpa terlihat terlalu "ditata".',
      steps: [
        'Cuci rambut dan keringkan hingga 80% kering menggunakan Coanda smoothing dryer.',
        'Bagi rambut menjadi beberapa bagian, lalu gulung tiap bagian pada barrel 30 mm.',
        'Tahan selama 5–8 detik, lalu lepaskan gulungan dan biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan sedikit hair oil atau sea salt spray untuk hasil lebih bertekstur dan tahan lama.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci bentuk gelombang.',
        'Jangan menyisir gelombang saat masih panas — tunggu hingga dingin agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'ponytail',
      gender: 'female',
      name: 'Ponytail',
      tagline: 'Rambut diikat ke belakang, rapi dan praktis',
      description: 'Semua rambut dikumpulkan ke belakang pada posisi sedang dan diikat rapi. Simpel, bersih, dan cocok untuk aktivitas sehari-hari maupun acara santai.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['neutral', 'cool', 'warm'],
      outfitStyles: ['clean-girl', 'sporty-luxe', 'soft-casual', 'streetwear', 'preppy', 'city-girl', 'baggy', 'casual-cool'],
      makeupStyles: ['clean-girl', 'natural', 'korean', 'y2k', 'soft', 'baddie'],
      outfitItems: ['biker-shorts', 'bootcut-jeans', 'cargo-pants', 'loose-fit-pants', 'mini-shorts'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'hair-tie', 'bobby-pins'],
      highlight: 'Ponytail sedang memberi kesan rapi dan praktis tanpa membuat wajah terlihat terlalu tegang.',
      steps: [
        'Rapikan rambut dengan Corrale pada suhu rendah, terutama bagian permukaan dan sisi.',
        'Sisir semua rambut ke belakang menuju posisi ikatan di tengah belakang kepala.',
        'Ikat dengan karet rambut, lalu ambil sedikit rambut dan lilitkan ke karet untuk menyamarkannya.',
        'Semprotkan hairspray ringan dan rapikan flyaway dengan sisir rata.'
      ],
      tips: [
        'Jangan mengikat terlalu kencang agar akar rambut tidak tegang seharian.',
        'Tarik sedikit rambut di kedua sisi kepala untuk memberi volume lembut pada mahkota.'
      ]
    },
    {
      id: 'high-ponytail',
      gender: 'female',
      name: 'High Ponytail',
      tagline: 'Ponytail tinggi dengan garis rambut mulus',
      description: 'Rambut ditarik rapi ke atas dengan permukaan yang sleek dan mengilap. Tampilan tegas dan modern yang membuat wajah tampak lebih terbuka.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['bold', 'neutral', 'cool'],
      outfitStyles: ['baddie', 'y2k', 'urban-edge', 'sporty-luxe', 'streetwear', 'gothic', 'rich-girl', 'baggy'],
      makeupStyles: ['baddie', 'y2k', 'latina', 'dark-feminine', 'korean', 'gyaru'],
      outfitItems: ['high-waist-flare', 'low-rise-pants', 'mini-shorts', 'hot-pants', 'cargo-pants', 'bootcut-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'dinner', 'work'], stylePrefs: ['glamorous', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'hair-tie', 'bobby-pins'],
      highlight: 'Garis rambut yang mulus ke atas menarik perhatian ke mata dan makeup Anda.',
      steps: [
        'Rapikan rambut dengan Corrale pada suhu rendah hingga halus dan lurus.',
        'Sisir semua rambut ke atas mengikuti garis diagonal menuju ubun-ubun.',
        'Ikat tinggi dengan karet, lalu lilitkan sedikit rambut di sekitar karet untuk menyamarkannya.',
        'Semprotkan hairspray dan ratakan flyaway dengan sisir rata atau sikat lembut.'
      ],
      tips: [
        'Arahkan hairspray ke sisir, bukan langsung ke rambut, untuk merapikan flyaway.',
        'Angkat ponytail sedikit ke depan saat mengikat agar akar rambut tampak lebih bervolume.'
      ]
    },
    {
      id: 'low-ponytail',
      gender: 'female',
      name: 'Low Ponytail',
      tagline: 'Ikatan rendah yang anggun dan santai',
      description: 'Rambut diikat rendah di tengah tengkuk dengan siluet lurus dan lembut. Terlihat elegan untuk acara formal, namun tetap praktis untuk sehari-hari.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['neutral', 'cool', 'earthy'],
      outfitStyles: ['clean-girl', 'old-money', 'romantic-minimal', 'city-girl', 'rich-girl', 'preppy', 'soft-casual', 'cowgirl'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'natural', 'douyin', 'dark-feminine', 'latina'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['work', 'daily', 'dinner', 'wedding'], stylePrefs: ['natural', 'elegant'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'hair-tie', 'bobby-pins'],
      highlight: 'Garis ikatan rendah di tengkuk memberi kesan anggun dan memperlihatkan leher serta bahu.',
      steps: [
        'Rapikan rambut dengan Corrale pada suhu rendah agar permukaan halus dan bebas kusut.',
        'Sisir semua rambut ke belakang dan kumpulkan di tengah tengkuk.',
        'Ikat dengan karet, lalu ambil sehelai rambut dan lilitkan ke karet untuk menyamarkannya.',
        'Semprotkan hairspray tipis dan biarkan beberapa helai di sekitar telinga untuk sentuhan lembut.'
      ],
      tips: [
        'Letakkan ikatan tepat di bawah tulang tengkuk untuk siluet paling elegan.',
        'Untuk tampilan lebih formal, sembunyikan karet sepenuhnya dengan rambut yang dililitkan.'
      ]
    },
    {
      id: 'bun',
      gender: 'female',
      name: 'Bun',
      tagline: 'Sanggul klasik yang rapi dan profesional',
      description: 'Rambut diputar dan disanggul di belakang kepala dengan hasil rapi. Cocok untuk kerja, acara resmi, maupun tampilan sehari-hari yang bersih.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['neutral', 'cool', 'warm'],
      outfitStyles: ['clean-girl', 'old-money', 'preppy', 'rich-girl', 'romantic-minimal', 'stockholm', 'city-girl', 'cottage-girl'],
      makeupStyles: ['clean-girl', 'korean', 'natural', 'dark-feminine', 'soft', 'douyin'],
      outfitItems: ['pleated-midi-skirt', 'palazzo-pants', 'wide-leg-pants', 'midi-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['work', 'daily', 'wedding', 'dinner'], stylePrefs: ['elegant', 'natural'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Sanggul rapi mempertegas garis rahang dan memperlihatkan detail makeup serta aksesori.',
      steps: [
        'Rapikan rambut dengan Corrale pada suhu rendah, terutama bagian depan dan sisi.',
        'Kumpulkan rambut di tengkuk dan ikat menjadi ponytail rendah.',
        'Masukkan hair donut atau putar rambut di sekitarnya, sematkan dengan bobby pins hingga rapat.',
        'Tarik sedikit helai di sekitar telinga untuk sentuhan natural, lalu semprotkan hairspray.'
      ],
      tips: [
        'Untuk rambut bertekstur, semprotkan sedikit styling spray sebelum menggulung agar sanggul tidak licin.',
        'Sematkan bobby pins menyilang membentuk huruf X agar sanggul lebih kuat menahan rambut.'
      ]
    },
    {
      id: 'messy-bun',
      gender: 'female',
      name: 'Messy Bun',
      tagline: 'Sanggul santai yang effortless',
      description: 'Sanggul tinggi atau sedang yang terlihat santai dengan helai rambut bebas di sekitar wajah. Pilihan cepat untuk tampilan kasual yang tetap stylish.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['earthy', 'warm', 'neutral'],
      outfitStyles: ['soft-casual', 'casual-cool', 'baggy', 'sporty-luxe', 'cottage-girl', 'streetwear', 'stockholm', 'city-girl'],
      makeupStyles: ['igari', 'grunge', 'downtown', 'clean-girl', 'soft', 'natural', 'y2k'],
      outfitItems: ['cargo-pants', 'low-rise-pants', 'wide-leg-jeans', 'biker-shorts', 'loose-fit-pants', 'mini-shorts'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['casual', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kesan santai dan tidak berlebihan membuatnya mudah dipadukan dengan outfit apa pun.',
      steps: [
        'Semprotkan sedikit sea salt spray atau dry shampoo untuk tekstur.',
        'Ikat rambut tinggi atau sedang dengan karet, lalu putar dan gulung hingga membentuk sanggul.',
        'Kunci dengan bobby pins dan tarik beberapa helai rambut di sekitar wajah.',
        'Rapikan dengan barrel 30 mm untuk membentuk gelombang ringan pada helai yang dibiarkan lepas.'
      ],
      tips: [
        'Jangan terlalu rapi — biarkan beberapa helai lepas untuk kesan effortless.',
        'Gunakan tekstur spray sebelum mengikat agar sanggul tidak mudah turun.'
      ]
    },
    {
      id: 'top-knot',
      gender: 'female',
      name: 'Top Knot',
      tagline: 'Sanggul tinggi di puncak kepala yang tegas',
      description: 'Rambut diangkat ke atas dan disanggul tepat di puncak kepala. Memberi kesan lebih tinggi, tegas, dan modern—favorit untuk tampilan sporty maupun pesta.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['bold', 'neutral', 'cool'],
      outfitStyles: ['streetwear', 'urban-edge', 'baddie', 'y2k', 'gothic', 'baggy', 'sporty-luxe', 'stockholm'],
      makeupStyles: ['y2k', 'baddie', 'grunge', 'clean-girl', 'korean', 'downtown'],
      outfitItems: ['cargo-pants', 'wide-leg-jeans', 'biker-shorts', 'mini-shorts', 'hot-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'daily', 'work', 'dinner'], stylePrefs: ['glamorous', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'flat-brush'],
      highlight: 'Posisi sanggul di puncak kepala menambah tinggi visual dan membuat wajah tampak lebih tirus.',
      steps: [
        'Sisir semua rambut ke atas menuju puncak kepala.',
        'Ikat kencang dengan karet rambut di posisi setinggi yang diinginkan.',
        'Putar dan lilitkan rambut di sekitar karet hingga membentuk sanggul, lalu kunci dengan bobby pins.',
        'Rapikan flyaway dengan sedikit hairspray atau edge brush.'
      ],
      tips: [
        'Gunakan karet yang kuat atau dua karet sekaligus agar sanggul tidak turun.',
        'Rapikan bagian tepi dengan sedikit gel atau hair wax untuk hasil yang sleek.'
      ]
    },
    {
      id: 'french-braid',
      gender: 'female',
      name: 'French Braid',
      tagline: 'Kepang Prancis yang rapi dari atas hingga ujung',
      description: 'Kepang tiga helai yang disisipkan rapi dari mahkota hingga ujung rambut. Memberi kesan teratur, sporty, sekaligus elegan.',
      difficulty: 'Sulit', durationMinutes: 15,
      palettes: ['neutral', 'earthy', 'warm'],
      outfitStyles: ['cottage-girl', 'romantic-minimal', 'coquette', 'dreamy-dress', 'cowgirl', 'soft-casual', 'clean-girl', 'vintage'],
      makeupStyles: ['igari', 'coquette', 'soft', 'natural', 'clean-girl', 'korean'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'mini-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang yang rapi membuka wajah dan memberi kesan teratur tanpa terlihat kaku.',
      steps: [
        'Sisir rambut hingga bebas kusut; beri sedikit texture spray agar tidak licin.',
        'Ambil tiga bagian rambut di mahkota dan mulailah menjalin kepang tiga helai.',
        'Sisipkan helai rambut baru dari sisi kiri dan kanan secara bergantian hingga mencapai tengkuk.',
        'Lanjutkan kepang biasa hingga ujung, ikat dengan karet, lalu tarik perlahan tiap ruas agar tampak lebih bervolume.'
      ],
      tips: [
        'Jaga ketegangan jalinan tetap merata agar kepang tidak miring.',
        'Setelah selesai, tarik tipis sisi-sisi kepang ("pancake") untuk hasil yang lebih tebal dan romantis.'
      ]
    },
    {
      id: 'fishtail-braid',
      gender: 'female',
      name: 'Fishtail Braid',
      tagline: 'Kepang anyaman halus bergaya bohemian',
      description: 'Kepang dua helai yang disilangkan bergantian sehingga membentuk pola anyaman rapat menyerupai ekor ikan. Terlihat detail dan artisan, sempurna untuk gaya santai maupun festival.',
      difficulty: 'Sulit', durationMinutes: 18,
      palettes: ['earthy', 'warm', 'neutral'],
      outfitStyles: ['cottage-girl', 'romantic-minimal', 'dreamy-dress', 'coquette', 'vintage', 'cowgirl', 'rich-girl'],
      makeupStyles: ['coquette', 'vanilla', 'igari', 'soft', 'natural', 'latte'],
      outfitItems: ['flare-pants', 'maxi-dress', 'midi-dress', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'wedding'], stylePrefs: ['natural', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Anyaman rapat fishtail memberi detail elegan yang membuat penampilan tampak lebih istimewa.',
      steps: [
        'Sisir rambut lalu ikat ke samping rendah menggunakan karet tipis.',
        'Bagi rambut yang terikat menjadi dua bagian sama besar.',
        'Ambil helai tipis dari tepi luar bagian kiri, silangkan ke bagian kanan; ulangi bergantian dari sisi kanan.',
        'Lanjutkan hingga ujung, ikat dengan karet, lalu tarik perlahan sisi kepang agar terlihat lebih bervolume.'
      ],
      tips: [
        'Gunakan karet bening atau karet tipis agar tidak terlihat menonjol di ujung kepang.',
        'Semakin tipis helai yang disilangkan, semakin rapat dan detail pola fishtail yang dihasilkan.'
      ]
    },
    {
      id: 'braided-pigtails',
      gender: 'female',
      name: 'Braided Pigtails',
      tagline: 'Dua kepang manis di sisi kiri dan kanan',
      description: 'Rambut dibagi dua lalu dikepang di kedua sisi hingga ujung. Tampilan playful dan rapi yang cocok untuk gaya kasual, sekolah, hingga festival.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['warm', 'neutral', 'bold', 'earthy'],
      outfitStyles: ['coquette', 'cottage-girl', 'dreamy-dress', 'y2k', 'preppy', 'casual-cool', 'rich-girl'],
      makeupStyles: ['coquette', 'doll', 'y2k', 'igari', 'soft', 'korean', 'gyaru'],
      outfitItems: ['mini-skirt', 'mini-shorts', 'pleated-midi-skirt', 'mini-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['natural', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Dua kepang simetris memberi kesan playful dan merapikan rambut panjang sepanjang hari.',
      steps: [
        'Sisir rambut dan bagi menjadi dua bagian sama besar dari tengah.',
        'Kepang tiga helai pada masing-masing sisi hingga mencapai ujung, lalu ikat dengan karet kecil.',
        'Tarik perlahan setiap ruas kepang agar terlihat lebih tebal dan lembut.',
        'Semprotkan hairspray ringan dan rapikan helai yang lepas di sekitar wajah.'
      ],
      tips: [
        'Ikat kepang dalam keadaan sedikit lembap agar hasilnya lebih rapi dan tahan lama.',
        'Tambahkan pita kecil atau scrunchie di ujung kepang untuk aksen yang manis.'
      ]
    },
    {
      id: 'half-up-half-down',
      gender: 'female',
      name: 'Half-Up Half-Down',
      tagline: 'Separuh rambut diikat, sisanya bergelombang lembut',
      description: 'Bagian atas rambut diikat ke belakang sementara sisanya dibiarkan tergerai dengan gelombang lembut. Manis, praktis, dan cocok untuk banyak kesempatan.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'neutral', 'earthy', 'bold'],
      outfitStyles: ['coquette', 'romantic-minimal', 'dreamy-dress', 'rich-girl', 'cottage-girl', 'city-girl', 'soft-casual', 'preppy'],
      makeupStyles: ['coquette', 'korean', 'douyin', 'soft', 'doll', 'vanilla', 'clean-girl', 'latina'],
      outfitItems: ['low-rise-pants', 'mini-dress', 'midi-dress', 'palazzo-pants', 'bootcut-jeans', 'pleated-midi-skirt', 'high-waist-flare'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'dinner', 'party', 'wedding'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'hair-tie'],
      highlight: 'Separuh rambut yang diikat memberi kesan rapi sekaligus tetap terlihat lembut dan feminin.',
      steps: [
        'Bentuk gelombang lembut pada seluruh rambut menggunakan barrel 30 mm.',
        'Ambil bagian rambut dari pelipis kiri dan kanan, lalu pertemukan di belakang kepala.',
        'Ikat atau puntir bagian tersebut dan kunci dengan bobby pins.',
        'Tarik sedikit helai di sekitar wajah untuk sentuhan lembut, semprotkan hairspray ringan.'
      ],
      tips: [
        'Buat gelombang terlebih dahulu sebelum mengikat agar bagian yang diikat tidak kehilangan bentuk.',
        'Pilih ikatan sedikit longgar agar volume bagian atas kepala tetap terjaga.'
      ]
    },
    {
      id: 'space-buns',
      gender: 'female',
      name: 'Space Buns',
      tagline: 'Dua sanggul bulat di atas kepala yang playful',
      description: 'Rambut dibagi dua dan disanggul bulat di kiri-kanan atas kepala. Gaya muda dan berani yang cocok untuk festival, pesta, atau tampilan sehari-hari yang fun.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['bold', 'warm', 'cool'],
      outfitStyles: ['y2k', 'baddie', 'urban-edge', 'preppy', 'coquette', 'sporty-luxe', 'streetwear', 'gothic'],
      makeupStyles: ['y2k', 'doll', 'gyaru', 'baddie', 'igari', 'coquette'],
      outfitItems: ['low-rise-pants', 'mini-shorts', 'mini-skirt', 'hot-pants', 'biker-shorts', 'cargo-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'daily', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-corrale', accessoryIds: ['hair-tie', 'bobby-pins', 'flat-brush'],
      highlight: 'Dua sanggul di atas kepala memberi siluet playful yang langsung mencuri perhatian.',
      steps: [
        'Belah rambut menjadi dua bagian sama besar dari tengah.',
        'Ikat masing-masing bagian tinggi di kiri dan kanan atas kepala.',
        'Putar dan lilitkan tiap bagian menjadi sanggul bulat, lalu kunci dengan bobby pins.',
        'Rapikan helai yang lepas di sekitar wajah dengan Corrale pada suhu rendah.'
      ],
      tips: [
        'Posisikan sanggul sejajar satu sama lain agar siluet terlihat seimbang.',
        'Untuk rambut yang lebih pendek, gulung rambut lebih rapat sebelum disematkan.'
      ]
    },
    {
      id: 'bangs',
      gender: 'female',
      name: 'Bangs',
      tagline: 'Poni depan yang membingkai wajah',
      description: 'Rambut dengan poni di dahi yang membingkai wajah dan memberi kesan lebih muda. Cocok dipadukan dengan rambut lurus, bergelombang, maupun saat diikat.',
      difficulty: 'Mudah', durationMinutes: 6,
      palettes: ['warm', 'neutral', 'cool', 'bold'],
      outfitStyles: ['y2k', 'coquette', 'city-girl', 'clean-girl', 'gothic', 'baddie', 'streetwear', 'soft-casual'],
      makeupStyles: ['douyin', 'korean', 'doll', 'y2k', 'soft', 'dark-feminine', 'grunge'],
      outfitItems: ['straight-leg-jeans', 'flare-jeans', 'bootcut-jeans', 'mini-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium', 'long'],
      occasions: ['daily', 'work', 'party', 'dinner'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airstrait', accessoryIds: ['round-brush', 'tail-comb', 'flat-brush'],
      highlight: 'Poni yang rapi membingkai mata dan membuat makeup Anda lebih menonjol.',
      steps: [
        'Basahi sedikit bagian poni menggunakan air atau hair mist.',
        'Sisir poni ke bawah hingga lurus dan rata.',
        'Jepit poni dengan Airstrait atau round brush sambil sedikit melengkung ke dalam.',
        'Semprotkan hairspray tipis dari jarak jauh agar poni tidak mudah terbelah.'
      ],
      tips: [
        'Potong poni secara berkala agar tidak menutupi mata dan tetap ringan.',
        'Gunakan sedikit dry shampoo pada poni berminyak agar kembali bervolume.'
      ]
    },
    {
      id: 'soft-curtain-bangs',
      gender: 'female',
      name: 'Soft Curtain Bangs',
      tagline: 'Poni tirai lembut dengan gelombang panjang ala 2026',
      description: 'Rambut panjang bergelombang dengan poni tirai yang membelah dahi di tengah dan melengkung lembut ke kedua sisi. Memberi kesan feminin, muda, dan sedang tren.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'cool', 'bold'],
      outfitStyles: ['clean-girl', 'soft-casual', 'city-girl', 'romantic-minimal', 'coquette', 'y2k', 'rich-girl', 'cottage-girl'],
      makeupStyles: ['korean', 'soft', 'igari', 'latte', 'coquette', 'natural', 'y2k'],
      outfitItems: ['wide-leg-pants', 'flare-jeans', 'straight-leg-jeans', 'midi-dress', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party', 'dinner'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Poni tirai pada Soft Curtain Bangs membuka dahi dengan lembut dan memberi kesan feminin yang kekinian.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'long-layered-waves',
      gender: 'female',
      name: 'Long Layered Waves',
      tagline: 'Gelombang panjang berlapis yang bervolume dan mengalir',
      description: 'Rambut panjang dengan lapisan-lapisan halus dan gelombang longgar yang mengalir dari tengah hingga ujung. Memberi gerakan alami dan volume yang membuat rambut tampak hidup.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'cool', 'neutral', 'bold'],
      outfitStyles: ['clean-girl', 'soft-casual', 'romantic-minimal', 'city-girl', 'rich-girl', 'dreamy-dress', 'cottage-girl', 'old-money'],
      makeupStyles: ['korean', 'soft', 'latte', 'natural', 'igari', 'vanilla', 'clean-girl'],
      outfitItems: ['flare-jeans', 'wide-leg-pants', 'midi-dress', 'maxi-dress', 'maxi-skirt', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party', 'wedding', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Lapisan pada Long Layered Waves memberi volume dan gerakan alami pada rambut panjang Anda.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'glass-hair-straight',
      gender: 'female',
      name: 'Glass Hair Straight',
      tagline: 'Rambut lurus panjang berkilau cermin dengan belahan tengah',
      description: 'Rambut panjang lurus sempurna dengan kilau seperti kaca dan belahan tengah simetris. Tampilan bersih, mewah, dan menjadi kanvas sempurna untuk riasan apa pun.',
      difficulty: 'Sulit', durationMinutes: 16,
      palettes: ['cool', 'neutral', 'bold', 'warm'],
      outfitStyles: ['old-money', 'clean-girl', 'stockholm', 'rich-girl', 'city-girl', 'preppy', 'gothic', 'baddie'],
      makeupStyles: ['clean-girl', 'korean', 'latte', 'downtown', 'natural', 'dark-feminine', 'baddie'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'palazzo-pants', 'maxi-skirt', 'midi-dress', 'bootcut-pants'],
      hairTypes: ['straight'], hairLengths: ['medium', 'long'],
      occasions: ['work', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airstrait', accessoryIds: ['tail-comb', 'flat-brush', 'round-brush'],
      highlight: 'Kilau cermin pada Glass Hair Straight memberi kesan bersih, mahal, dan sangat rapi.',
      steps: [
        'Keramas dan keringkan rambut, lalu semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan jepit bagian atas.',
        'Luruskan rambut per bagian menggunakan Dyson Airstrait dengan gerakan perlahan dari akar ke ujung.',
        'Rapikan dengan sisir rata dan kunci dengan sedikit hair serum atau hairspray.'
      ],
      tips: [
        'Gunakan panas sedang dan jangan mengulang di bagian yang sama berkali-kali.',
        'Akhiri dengan udara dingin agar hasil lurus bertahan lebih lama.'
      ]
    },
    {
      id: 'korean-low-ponytail',
      gender: 'female',
      name: 'Korean Low Ponytail',
      tagline: 'Ponytail rendah lembut dengan helai rambut membingkai wajah',
      description: 'Rambut panjang diikat rendah di belakang leher dengan ikatan yang dibungkus rambut, disertai helai tipis di depan wajah. Lembut, rapi, dan bergaya Korea.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['warm', 'neutral', 'cool'],
      outfitStyles: ['clean-girl', 'soft-casual', 'city-girl', 'preppy', 'rich-girl', 'stockholm', 'old-money', 'romantic-minimal'],
      makeupStyles: ['korean', 'soft', 'clean-girl', 'natural', 'douyin', 'latte'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'midi-dress', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['tail-comb', 'hair-tie', 'flat-brush'],
      highlight: 'Ponytail rendah pada Korean Low Ponytail memberi kesan lembut dan rapi khas gaya Korea.',
      steps: [
        'Sisir rambut hingga rata dan tentukan posisi ikatan (tinggi, sedang, atau rendah).',
        'Ikat rambut dengan karet rambut, lalu ambil sehelai rambut dan lilitkan untuk menyembunyikan karet.',
        'Beri volume di akar dengan mengangkat sedikit rambut di depan ikatan.',
        'Styling ujung ponytail dengan Dyson Corrale untuk hasil melengkung atau bergelombang.'
      ],
      tips: [
        'Jangan mengikat terlalu kencang agar akar rambut tidak tegang.',
        'Semprotkan hairspray pada sisir sebelum merapikan flyaway.'
      ]
    },
    {
      id: 'messy-luxury-bun',
      gender: 'female',
      name: 'Messy Luxury Bun',
      tagline: 'Sanggul tinggi berantakan yang mewah dengan helai rambut melengkung',
      description: 'Rambut panjang dikumpulkan ke atas kepala menjadi sanggul bertekstur yang sengaja dibiarkan berantakan, dengan helai tipis melengkung di sekitar wajah. Elegan namun effortless.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'rich-girl', 'romantic-minimal', 'dreamy-dress', 'vintage', 'cottage-girl', 'clean-girl', 'old-money'],
      makeupStyles: ['korean', 'coquette', 'soft', 'igari', 'latte', 'doll', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'pleated-midi-skirt', 'mini-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Sanggul tinggi bertekstur pada Messy Luxury Bun memberi kesan mewah yang tetap effortless.',
      steps: [
        'Keringkan rambut dan beri sedikit tekstur dengan hair mist atau dry shampoo.',
        'Kumpulkan rambut ke posisi sanggul yang diinginkan, lalu ikat dengan karet rambut.',
        'Gulung atau putar rambut hingga membentuk sanggul, sematkan dengan bobby pins.',
        'Tarik beberapa helai rambut di sekitar wajah dan semprotkan hairspray agar tahan lama.'
      ],
      tips: [
        'Gunakan hair donut untuk sanggul yang lebih bervolume.',
        'Sematkan bobby pins menyilang agar sanggul tidak cepat lepas.'
      ]
    },
    {
      id: 'half-up-claw-clip',
      gender: 'female',
      name: 'Half-Up Claw Clip',
      tagline: 'Rambut panjang setengah diikat dengan jepit capit di belakang',
      description: 'Rambut panjang bergelombang yang bagian atasnya digulung dan dikunci dengan jepit capit besar di belakang kepala, sementara sisa rambut dibiarkan mengalir. Cepat, praktis, dan sedang tren.',
      difficulty: 'Mudah', durationMinutes: 9,
      palettes: ['neutral', 'warm', 'cool'],
      outfitStyles: ['clean-girl', 'old-money', 'city-girl', 'rich-girl', 'preppy', 'soft-casual', 'stockholm', 'romantic-minimal'],
      makeupStyles: ['clean-girl', 'korean', 'latte', 'soft', 'natural', 'downtown'],
      outfitItems: ['wide-leg-pants', 'straight-leg-jeans', 'midi-dress', 'pleated-midi-skirt', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['casual', 'elegant', 'natural'],
      deviceId: 'dyson-corrale', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Jepit capit pada Half-Up Claw Clip membuat gaya setengah rapi ini praktis namun tetap terlihat tren.',
      steps: [
        'Keringkan dan styling rambut hingga 80% kering.',
        'Putar atau lipat bagian rambut di sisi wajah, lalu sematkan dengan jepit rambut atau headband.',
        'Biarkan beberapa helai rambut di depan untuk kesan lembut dan bingkai wajah.',
        'Semprotkan hairspray ringan agar jepitan tidak bergeser.'
      ],
      tips: [
        'Pilih jepit atau headband yang warnanya senada dengan aksesori outfit.',
        'Sematkan jepit dengan arah berlawanan agar lebih kuat.'
      ]
    },
    {
      id: 'butterfly-haircut',
      gender: 'female',
      name: 'Butterfly Haircut',
      tagline: 'Potongan kupu-kupu berlapis dengan poni tirai dan volume',
      description: 'Rambut panjang dengan lapisan pendek di sekitar dagu dan lapisan panjang di bawahnya yang membuka seperti sayap kupu-kupu. Memberi volume, gerakan, dan kesan kekinian.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'bold', 'cool'],
      outfitStyles: ['clean-girl', 'soft-casual', 'y2k', 'city-girl', 'romantic-minimal', 'dreamy-dress', 'rich-girl', 'stockholm'],
      makeupStyles: ['korean', 'soft', 'latte', 'y2k', 'igari', 'natural', 'clean-girl'],
      outfitItems: ['flare-jeans', 'wide-leg-pants', 'midi-dress', 'maxi-skirt', 'pleated-midi-skirt', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'work', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Lapisan bertingkat pada Butterfly Haircut memberi volume dan gerakan seperti sayap kupu-kupu.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'face-framing-layers',
      gender: 'female',
      name: 'Face Framing Layers',
      tagline: 'Lapisan depan yang membingkai wajah dengan lembut',
      description: 'Rambut panjang dengan lapisan di sekitar wajah yang melengkung mengikuti garis rahang dan pipi. Memberi kesan wajah lebih tirus, lembut, dan proporsional.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'neutral', 'cool'],
      outfitStyles: ['clean-girl', 'old-money', 'city-girl', 'romantic-minimal', 'rich-girl', 'preppy', 'soft-casual', 'stockholm'],
      makeupStyles: ['korean', 'latte', 'soft', 'clean-girl', 'natural', 'downtown', 'vanilla'],
      outfitItems: ['wide-leg-pants', 'straight-leg-jeans', 'midi-dress', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'wedding', 'dinner'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'barrel-40', 'flat-brush'],
      highlight: 'Lapisan di sekitar wajah pada Face Framing Layers memberi siluet wajah yang lebih lembut dan proporsional.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'loose-curls',
      gender: 'female',
      name: 'Loose Curls',
      tagline: 'Keriting longgar bervolume yang lembut dan feminin',
      description: 'Rambut panjang dengan keriting longgar berukuran besar yang jatuh lembut di sekitar bahu. Memberi kesan romantis, feminin, dan mewah tanpa terlihat kaku.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'bold', 'earthy'],
      outfitStyles: ['coquette', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'rich-girl', 'vintage', 'baddie', 'soft-casual'],
      makeupStyles: ['doll', 'coquette', 'korean', 'soft', 'igari', 'latte', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-jeans', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'smoothing-dryer'],
      highlight: 'Keriting longgar pada Loose Curls memberi kesan romantis dan feminin yang lembut.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'silk-ribbon-ponytail',
      gender: 'female',
      name: 'Silk Ribbon Ponytail',
      tagline: 'Ponytail bergelombang dengan pita sutra yang diikatkan anggun',
      description: 'Rambut panjang bergelombang diikat ponytail rendah lalu dihiasi pita sutra panjang berwarna krem yang diikatkan di pangkalnya. Manis, coquette, dan romantis.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['warm', 'neutral', 'bold'],
      outfitStyles: ['coquette', 'romantic-minimal', 'clean-girl', 'rich-girl', 'dreamy-dress', 'cottage-girl', 'vintage', 'soft-casual'],
      makeupStyles: ['coquette', 'doll', 'korean', 'soft', 'igari', 'vanilla', 'natural'],
      outfitItems: ['midi-dress', 'maxi-dress', 'pleated-midi-skirt', 'mini-dress', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-corrale', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Pita sutra pada Silk Ribbon Ponytail menambah sentuhan romantis dan coquette yang anggun.',
      steps: [
        'Sisir rambut hingga rata dan tentukan posisi ikatan (tinggi, sedang, atau rendah).',
        'Ikat rambut dengan karet rambut, lalu ambil sehelai rambut dan lilitkan untuk menyembunyikan karet.',
        'Beri volume di akar dengan mengangkat sedikit rambut di depan ikatan.',
        'Styling ujung ponytail dengan Dyson Corrale untuk hasil melengkung atau bergelombang.'
      ],
      tips: [
        'Jangan mengikat terlalu kencang agar akar rambut tidak tegang.',
        'Semprotkan hairspray pada sisir sebelum merapikan flyaway.'
      ]
    },
    {
      id: 'natural-black-glossy-hair',
      gender: 'female',
      name: 'Natural Black Glossy Hair',
      tagline: 'Rambut hitam alami berkilau dengan gelombang lembut',
      description: 'Rambut hitam alami yang sehat, lebat, dan berkilau dengan belahan tengah serta gelombang lembut di bagian bawah. Tampak natural, muda, dan mahal.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['cool', 'neutral', 'bold', 'warm'],
      outfitStyles: ['clean-girl', 'old-money', 'city-girl', 'stockholm', 'rich-girl', 'preppy', 'romantic-minimal', 'gothic'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'natural', 'downtown', 'dark-feminine', 'latte'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'maxi-skirt', 'midi-dress', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airstrait', accessoryIds: ['tail-comb', 'flat-brush', 'round-brush'],
      highlight: 'Kilau sehat pada Natural Black Glossy Hair membuat rambut hitam alami tampak mahal dan terawat.',
      steps: [
        'Keramas dan keringkan rambut, lalu semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan jepit bagian atas.',
        'Luruskan rambut per bagian menggunakan Dyson Airstrait dengan gerakan perlahan dari akar ke ujung.',
        'Rapikan dengan sisir rata dan kunci dengan sedikit hair serum atau hairspray.'
      ],
      tips: [
        'Gunakan panas sedang dan jangan mengulang di bagian yang sama berkali-kali.',
        'Akhiri dengan udara dingin agar hasil lurus bertahan lebih lama.'
      ]
    },
    {
      id: 'minimal-rich-girl-hairstyle',
      gender: 'female',
      name: 'Minimal Rich-Girl Hairstyle',
      tagline: 'Sanggul rendah minimalis dengan helai rambut membingkai wajah',
      description: 'Rambut dikumpulkan menjadi sanggul rendah yang rapi namun longgar, dengan beberapa helai rambut tipis melengkung di sekitar wajah. Simple, elegan, dan berkelas.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['neutral', 'warm', 'cool', 'bold'],
      outfitStyles: ['old-money', 'rich-girl', 'clean-girl', 'preppy', 'stockholm', 'romantic-minimal', 'city-girl', 'coquette'],
      makeupStyles: ['clean-girl', 'latte', 'korean', 'vanilla', 'soft', 'natural', 'downtown'],
      outfitItems: ['wide-leg-pants', 'pleated-midi-skirt', 'midi-dress', 'straight-leg-jeans', 'bootcut-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['work', 'dinner', 'wedding', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-corrale', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Sanggul rendah minimalis pada Minimal Rich-Girl Hairstyle memberi kesan tenang, rapi, dan berkelas.',
      steps: [
        'Keringkan rambut dan beri sedikit tekstur dengan hair mist atau dry shampoo.',
        'Kumpulkan rambut ke posisi sanggul yang diinginkan, lalu ikat dengan karet rambut.',
        'Gulung atau putar rambut hingga membentuk sanggul, sematkan dengan bobby pins.',
        'Tarik beberapa helai rambut di sekitar wajah dan semprotkan hairspray agar tahan lama.'
      ],
      tips: [
        'Gunakan hair donut untuk sanggul yang lebih bervolume.',
        'Sematkan bobby pins menyilang agar sanggul tidak cepat lepas.'
      ]
    },
    {
      id: 'soft-curls',
      gender: 'female',
      name: 'Soft Curls',
      tagline: 'Keriting lembut bervolume dengan belahan tengah',
      description: 'Rambut panjang bergelombang dengan keriting lembut berukuran besar dan belahan tengah. Memberi kesan hangat, feminin, dan mudah dipadukan dengan berbagai outfit.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'rich-girl', 'baddie', 'soft-casual', 'vintage'],
      makeupStyles: ['doll', 'coquette', 'korean', 'soft', 'igari', 'latte', 'baddie'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-jeans', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['glamorous', 'natural', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Keriting lembut pada Soft Curls memberi kesan feminin yang hangat dan mudah dipadukan.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'braided-style',
      gender: 'female',
      name: 'Braided Style',
      tagline: 'Rambut bergelombang dengan kepang samping yang diikat setengah',
      description: 'Rambut panjang bergelombang dengan bagian samping dikepang dan dipertemukan di belakang kepala sebagai gaya setengah, sementara sisa rambut dibiarkan mengalir. Romantis dan penuh detail.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['cottage-girl', 'dreamy-dress', 'romantic-minimal', 'coquette', 'vintage', 'cowgirl', 'soft-casual', 'clean-girl'],
      makeupStyles: ['igari', 'latte', 'soft', 'korean', 'coquette', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'dinner', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang setengah pada Braided Style memberi detail romantis tanpa menutupi gelombang rambut.',
      steps: [
        'Sisir rambut hingga bebas simpul dan semprotkan sedikit hair mist agar mudah dikepang.',
        'Buat kepang sesuai gaya (kepang samping, kepang Prancis, atau kepang mahkota) dengan ketegangan merata.',
        'Tarik perlahan setiap ruas kepang untuk memberi kesan lebih tebal dan bervolume.',
        'Kunci ujung kepang dengan karet rambut lalu semprotkan hairspray tipis.'
      ],
      tips: [
        'Kepang pada rambut hari kedua lebih mudah diatur dan tahan lama.',
        'Gunakan jepit rambut kecil untuk menyembunyikan ujung kepang.'
      ]
    },
    {
      id: 'beach-waves',
      gender: 'female',
      name: 'Beach Waves',
      tagline: 'Gelombang pantai yang santai dan bertekstur',
      description: 'Rambut panjang dengan gelombang acak bergaya pantai yang bertekstur dan bervolume. Memberi kesan santai, muda, dan natural untuk aktivitas sehari-hari.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['earthy', 'warm', 'neutral', 'bold'],
      outfitStyles: ['cottage-girl', 'soft-casual', 'cowgirl', 'vintage', 'clean-girl', 'dreamy-dress', 'city-girl', 'romantic-minimal'],
      makeupStyles: ['igari', 'latte', 'natural', 'soft', 'gyaru', 'korean', 'grunge'],
      outfitItems: ['flare-jeans', 'maxi-dress', 'wide-leg-pants', 'maxi-skirt', 'flare-pants', 'mini-skirt'],
      hairTypes: ['wavy', 'straight'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['natural', 'casual', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'wide-tooth-comb', 'round-brush'],
      highlight: 'Gelombang acak pada Beach Waves memberi kesan santai dan natural khas liburan pantai.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'side-braid',
      gender: 'female',
      name: 'Side Braid',
      tagline: 'Kepang samping tebal yang dijatuhkan di depan bahu',
      description: 'Rambut panjang dikepang menyamping dari satu sisi kepala dan dijatuhkan di depan salah satu bahu. Lembut, feminin, dan cocok untuk acara santai maupun formal.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['dreamy-dress', 'cottage-girl', 'romantic-minimal', 'coquette', 'cowgirl', 'vintage', 'soft-casual', 'clean-girl'],
      makeupStyles: ['igari', 'latte', 'soft', 'korean', 'natural', 'coquette', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'wedding', 'party', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang samping pada Side Braid memberi kesan lembut yang feminin dan romantis.',
      steps: [
        'Sisir rambut hingga bebas simpul dan semprotkan sedikit hair mist agar mudah dikepang.',
        'Buat kepang sesuai gaya (kepang samping, kepang Prancis, atau kepang mahkota) dengan ketegangan merata.',
        'Tarik perlahan setiap ruas kepang untuk memberi kesan lebih tebal dan bervolume.',
        'Kunci ujung kepang dengan karet rambut lalu semprotkan hairspray tipis.'
      ],
      tips: [
        'Kepang pada rambut hari kedua lebih mudah diatur dan tahan lama.',
        'Gunakan jepit rambut kecil untuk menyembunyikan ujung kepang.'
      ]
    },
    {
      id: 'volume-open-hair',
      gender: 'female',
      name: 'Volume Open Hair',
      tagline: 'Rambut panjang tergerai dengan volume blow-out mewah',
      description: 'Rambut panjang tergerai dengan akar bervolume dan gelombang besar hasil blow-out, disapu ke samping untuk kesan penuh dan mewah. Cocok untuk tampilan percaya diri.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['bold', 'warm', 'cool', 'neutral'],
      outfitStyles: ['old-money', 'rich-girl', 'baddie', 'city-girl', 'romantic-minimal', 'clean-girl', 'preppy', 'gothic'],
      makeupStyles: ['latina', 'baddie', 'vanilla', 'korean', 'downtown', 'soft', 'latte'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-pants', 'wide-leg-pants', 'maxi-skirt'],
      hairTypes: ['wavy', 'straight'], hairLengths: ['long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Volume blow-out pada Volume Open Hair membuat rambut tergerai tampak penuh dan mewah.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'natural-straight',
      gender: 'female',
      name: 'Natural Straight',
      tagline: 'Bob lurus alami sebatas dagu yang bersih dan natural',
      description: 'Rambut lurus alami sebatas dagu dengan belahan tengah dan ujung yang melengkung lembut mengikuti bentuk wajah. Sederhana, bersih, dan mudah dirawat.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['neutral', 'warm', 'cool', 'earthy'],
      outfitStyles: ['clean-girl', 'soft-casual', 'city-girl', 'old-money', 'rich-girl', 'preppy', 'stockholm', 'romantic-minimal'],
      makeupStyles: ['clean-girl', 'natural', 'korean', 'latte', 'soft', 'downtown'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'midi-dress', 'pleated-midi-skirt', 'mini-dress'],
      hairTypes: ['straight'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airstrait', accessoryIds: ['flat-brush', 'tail-comb', 'round-brush'],
      highlight: 'Garis lurus alami pada Natural Straight memberi kesan bersih, segar, dan mudah dirawat.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airstrait dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'claw-clip',
      gender: 'female',
      name: 'Claw Clip',
      tagline: 'Rambut pendek yang dipilin ke atas dan dikunci jepit capit',
      description: 'Rambut pendek sebatas dagu yang dipilin ke atas belakang lalu dikunci dengan jepit capit besar. Cepat, praktis, dan memberi kesan rapi yang sedang tren.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['neutral', 'warm', 'bold'],
      outfitStyles: ['clean-girl', 'old-money', 'rich-girl', 'preppy', 'city-girl', 'soft-casual', 'stockholm', 'romantic-minimal'],
      makeupStyles: ['clean-girl', 'korean', 'latte', 'natural', 'soft', 'downtown'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'midi-dress', 'mini-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['casual', 'elegant', 'natural'],
      deviceId: 'dyson-corrale', accessoryIds: ['tail-comb', 'bobby-pins', 'hair-tie'],
      highlight: 'Jepit capit pada Claw Clip membuat rambut pendek langsung tampak rapi dalam hitungan detik.',
      steps: [
        'Keringkan dan styling rambut hingga 80% kering.',
        'Putar atau lipat bagian rambut di sisi wajah, lalu sematkan dengan jepit rambut atau headband.',
        'Biarkan beberapa helai rambut di depan untuk kesan lembut dan bingkai wajah.',
        'Semprotkan hairspray ringan agar jepitan tidak bergeser.'
      ],
      tips: [
        'Pilih jepit atau headband yang warnanya senada dengan aksesori outfit.',
        'Sematkan jepit dengan arah berlawanan agar lebih kuat.'
      ]
    },
    {
      id: 'short-side-braid',
      gender: 'female',
      name: 'Short Side Braid',
      tagline: 'Kepang samping pendek yang rapi pada rambut sebahu',
      description: 'Rambut sebahu dikepang menyamping dari garis rambut hingga ujung, menyisakan helai lembut di sekitar wajah. Rapi, manis, dan cocok untuk aktivitas sehari-hari.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['earthy', 'warm', 'neutral'],
      outfitStyles: ['cottage-girl', 'clean-girl', 'romantic-minimal', 'coquette', 'cowgirl', 'soft-casual', 'vintage', 'preppy'],
      makeupStyles: ['korean', 'soft', 'igari', 'latte', 'natural', 'coquette', 'clean-girl'],
      outfitItems: ['straight-leg-jeans', 'midi-dress', 'pleated-midi-skirt', 'mini-dress', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party', 'wedding'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang samping pada Short Side Braid membuat rambut sebahu tampak rapi namun tetap manis.',
      steps: [
        'Sisir rambut hingga bebas simpul dan semprotkan sedikit hair mist agar mudah dikepang.',
        'Buat kepang sesuai gaya (kepang samping, kepang Prancis, atau kepang mahkota) dengan ketegangan merata.',
        'Tarik perlahan setiap ruas kepang untuk memberi kesan lebih tebal dan bervolume.',
        'Kunci ujung kepang dengan karet rambut lalu semprotkan hairspray tipis.'
      ],
      tips: [
        'Kepang pada rambut hari kedua lebih mudah diatur dan tahan lama.',
        'Gunakan jepit rambut kecil untuk menyembunyikan ujung kepang.'
      ]
    },
    {
      id: 'soft-waves',
      gender: 'female',
      name: 'Soft Waves',
      tagline: 'Gelombang lembut pada rambut pendek sebahu',
      description: 'Rambut sebahu dengan gelombang lembut berukuran sedang yang jatuh alami di sekitar wajah. Memberi kesan lembut, feminin, dan mudah dipadukan.',
      difficulty: 'Sedang', durationMinutes: 13,
      palettes: ['warm', 'neutral', 'cool'],
      outfitStyles: ['clean-girl', 'soft-casual', 'coquette', 'rich-girl', 'romantic-minimal', 'city-girl', 'cottage-girl', 'y2k'],
      makeupStyles: ['korean', 'soft', 'igari', 'latte', 'coquette', 'natural', 'clean-girl'],
      outfitItems: ['straight-leg-jeans', 'pleated-midi-skirt', 'mini-dress', 'wide-leg-pants', 'midi-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party', 'dinner'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'smoothing-dryer'],
      highlight: 'Gelombang lembut pada Soft Waves memberi kesan feminin yang alami pada rambut sebahu.',
      steps: [
        'Keramas lalu keringkan rambut hingga 80% kering dan semprotkan heat protectant.',
        'Bagi rambut menjadi beberapa bagian dan gulung dengan Dyson Airwrap menggunakan barrel 30-40 mm.',
        'Tahan setiap gulungan 5-8 detik, lepaskan, lalu biarkan gelombang dingin sebelum disisir jari.',
        'Semprotkan hairspray ringan atau sea salt spray untuk hasil lebih bertekstur.'
      ],
      tips: [
        'Gunakan panas rendah dan akhiri dengan udara dingin untuk mengunci gelombang.',
        'Jangan menyisir gelombang saat masih panas agar tidak cepat lurus kembali.'
      ]
    },
    {
      id: 'wet-look-bob',
      gender: 'female',
      name: 'Wet Look Bob',
      tagline: 'Bob lurus dengan efek basah yang sleek dan berkilau',
      description: 'Rambut pendek lurus sebatas dagu ditata dengan gaya efek basah yang sleek, disisipkan ke belakang telinga, dan berkilau. Berani, modern, dan sangat editorial.',
      difficulty: 'Sedang', durationMinutes: 10,
      palettes: ['cool', 'bold', 'neutral', 'warm'],
      outfitStyles: ['urban-edge', 'gothic', 'baddie', 'old-money', 'stockholm', 'y2k', 'clean-girl', 'city-girl'],
      makeupStyles: ['downtown', 'dark-feminine', 'grunge', 'baddie', 'latina', 'clean-girl', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'mini-skirt', 'wide-leg-pants', 'mini-dress', 'low-rise-pants'],
      hairTypes: ['straight'], hairLengths: ['short', 'medium'],
      occasions: ['party', 'work', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airstrait', accessoryIds: ['flat-brush', 'tail-comb', 'round-brush'],
      highlight: 'Efek basah pada Wet Look Bob memberi kesan sleek, berani, dan editorial.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airstrait dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'buzz-cut',
      gender: 'male',
      name: 'Buzz Cut',
      tagline: 'Potongan pendek seragam dengan mesin cukur, bersih dan maskulin',
      description: 'Rambut dipotong sangat pendek merata mengikuti bentuk kepala dengan garis rahang yang tegas. Simpel, bersih, dan cocok untuk pria yang menginginkan tampilan maskulin tanpa repot.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['cool', 'neutral', 'bold', 'earthy'],
      outfitStyles: ['urban-edge', 'streetwear', 'old-money', 'gothic', 'sporty-luxe', 'baggy', 'casual-cool'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['casual', 'natural', 'elegant'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Buzz Cut memberi tampilan bersih, tegas, dan maskulin yang langsung menonjolkan garis rahang.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'crew-cut',
      gender: 'male',
      name: 'Crew Cut',
      tagline: 'Potongan pendek bertingkat dengan bagian atas sedikit lebih panjang',
      description: 'Bagian samping dan belakang dicukur pendek meruncing ke atas, sementara bagian atas dibiarkan sedikit lebih panjang dan rapi. Rapi, sporty, dan cocok untuk kerja maupun santai.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['cool', 'neutral', 'bold'],
      outfitStyles: ['old-money', 'streetwear', 'urban-edge', 'casual-cool', 'preppy', 'sporty-luxe', 'stockholm'],
      makeupStyles: ['natural', 'downtown', 'soft', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'wide-leg-pants', 'loose-fit-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Crew Cut yang rapi di samping dan sedikit volume di atas memberi kesan sporty dan terawat.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'caesar-cut',
      gender: 'male',
      name: 'Caesar Cut',
      tagline: 'Potongan pendek dengan poni lurus pendek di dahi',
      description: 'Rambut pendek seragam dengan poni lurus pendek dan rapi di dahi, bagian samping dicukur tipis. Klasik, maskulin, dan mudah dirawat.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['cool', 'neutral', 'earthy'],
      outfitStyles: ['old-money', 'streetwear', 'casual-cool', 'preppy', 'stockholm', 'urban-edge', 'sporty-luxe'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'wide-leg-pants', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Poni pendek lurus pada Caesar Cut memberi kesan klasik dan rapi di dahi.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'high-fade',
      gender: 'male',
      name: 'High Fade',
      tagline: 'Fade tinggi dengan bagian atas bertekstur',
      description: 'Bagian samping dan belakang dicukur sangat pendek hingga ke atas telinga, menyisakan bagian atas yang lebih panjang dan bertekstur. Tegas, modern, dan penuh karakter.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['cool', 'bold', 'neutral'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'sporty-luxe', 'casual-cool', 'baggy'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'wide-leg-pants', 'loose-fit-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'High Fade memberi kontras tegas antara samping yang bersih dan bagian atas yang bertekstur.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'low-fade',
      gender: 'male',
      name: 'Low Fade',
      tagline: 'Fade rendah yang halus di sekitar telinga',
      description: 'Bagian samping dan belakang dicukur bertingkat mulai dari bawah telinga, memberi transisi halus ke bagian atas yang lebih bervolume. Rapi, modern, dan cocok untuk berbagai bentuk wajah.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['cool', 'neutral', 'bold'],
      outfitStyles: ['streetwear', 'urban-edge', 'old-money', 'casual-cool', 'y2k', 'sporty-luxe', 'baggy'],
      makeupStyles: ['natural', 'downtown', 'soft', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'wide-leg-pants', 'loose-fit-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['casual', 'elegant', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'round-brush', 'flat-brush'],
      highlight: 'Low Fade memberi transisi halus dan rapi antara samping dan bagian atas rambut.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'textured-crop',
      gender: 'male',
      name: 'Textured Crop',
      tagline: 'Crop bertekstur dengan bagian atas acak dan samping tipis',
      description: 'Rambut pendek dengan bagian atas bertekstur acak dan poni tipis yang jatuh di dahi, sementara samping dicukur rapi. Muda, trendi, dan penuh gerakan.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['cool', 'bold', 'warm', 'neutral'],
      outfitStyles: ['streetwear', 'casual-cool', 'y2k', 'urban-edge', 'sporty-luxe', 'baggy', 'stockholm'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'wide-leg-pants', 'loose-fit-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'natural', 'glamorous'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Tekstur acak pada Textured Crop membuat potongan pendek tampak lebih hidup dan trendi.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'quiff',
      gender: 'male',
      name: 'Quiff',
      tagline: 'Bagian depan diangkat ke atas dengan volume dan tekstur',
      description: 'Rambut pendek hingga sedang dengan bagian depan disisir ke atas dan ke belakang membentuk pusaran volume, sementara samping lebih pendek. Percaya diri dan klasik modern.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['bold', 'warm', 'neutral', 'cool'],
      outfitStyles: ['old-money', 'streetwear', 'casual-cool', 'sporty-luxe', 'urban-edge', 'stockholm', 'preppy'],
      makeupStyles: ['natural', 'downtown', 'soft', 'latte', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'cargo-pants', 'loose-fit-pants', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party', 'dinner'], stylePrefs: ['elegant', 'casual', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'smoothing-dryer', 'flat-brush'],
      highlight: 'Volume depan pada Quiff memberi kesan percaya diri dan wajah tampak lebih tegas.',
      steps: [
        'Keringkan rambut sambil mengangkat akar bagian depan ke atas menggunakan Dyson Airwrap dan round brush.',
        'Beri produk styling (matte clay atau pomade) pada rambut lembap, lalu sisir bagian depan ke atas dan ke belakang.',
        'Rapikan bagian samping dengan sisir datar agar kontras dengan volume atas.',
        'Kunci dengan hairspray ringan agar volume bertahan seharian.'
      ],
      tips: [
        'Gunakan blow dryer dengan arah berlawanan akar untuk volume ekstra.',
        'Pilih produk matte untuk kesan natural atau pomade berkilau untuk acara formal.'
      ]
    },
    {
      id: 'pompadour',
      gender: 'male',
      name: 'Pompadour',
      tagline: 'Rambut atas disisir tinggi ke belakang dengan volume besar',
      description: 'Rambut bagian atas disisir ke belakang dan diangkat tinggi membentuk volume penuh, dengan samping yang lebih pendek dan rapi. Elegan, berkelas, dan berani.',
      difficulty: 'Sulit', durationMinutes: 18,
      palettes: ['bold', 'warm', 'neutral', 'cool'],
      outfitStyles: ['old-money', 'vintage', 'stockholm', 'preppy', 'urban-edge', 'streetwear', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'latte', 'soft'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'loose-fit-pants', 'cargo-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['party', 'dinner', 'wedding', 'work'], stylePrefs: ['glamorous', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'smoothing-dryer', 'flat-brush'],
      highlight: 'Volume tinggi pada Pompadour memberi kesan berkelas dan berani untuk acara istimewa.',
      steps: [
        'Keringkan rambut sambil mengangkat akar bagian depan ke atas menggunakan Dyson Airwrap dan round brush.',
        'Beri produk styling (matte clay atau pomade) pada rambut lembap, lalu sisir bagian depan ke atas dan ke belakang.',
        'Rapikan bagian samping dengan sisir datar agar kontras dengan volume atas.',
        'Kunci dengan hairspray ringan agar volume bertahan seharian.'
      ],
      tips: [
        'Gunakan blow dryer dengan arah berlawanan akar untuk volume ekstra.',
        'Pilih produk matte untuk kesan natural atau pomade berkilau untuk acara formal.'
      ]
    },
    {
      id: 'side-part',
      gender: 'male',
      name: 'Side Part',
      tagline: 'Belahan samping rapi dengan rambut disisir ke samping',
      description: 'Rambut pendek hingga sedang dengan belahan samping tegas dan rambut disisir rapi ke samping. Klasik, profesional, dan cocok untuk suasana formal maupun kerja.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['neutral', 'cool', 'warm', 'earthy'],
      outfitStyles: ['old-money', 'preppy', 'stockholm', 'casual-cool', 'streetwear', 'urban-edge', 'vintage'],
      makeupStyles: ['natural', 'downtown', 'soft', 'latte'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'loose-fit-pants', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'tail-comb', 'smoothing-dryer'],
      highlight: 'Belahan samping pada Side Part memberi kesan rapi, profesional, dan berkelas.',
      steps: [
        'Keringkan rambut hingga 80% kering, lalu tentukan belahan atau arah sapuan.',
        'Sisir rambut ke samping atau ke belakang menggunakan sisir ekor.',
        'Ratakan dengan Dyson Corrale dan flat brush sambil mengikuti arah sapuan.',
        'Aplikasikan pomade berkilau atau matte clay, lalu rapikan dengan sisir dan kunci dengan hairspray.'
      ],
      tips: [
        'Gunakan sisir bergigi rapat untuk hasil sapuan yang rapi.',
        'Untuk kesan basah gunakan pomade; untuk kesan natural gunakan matte clay.'
      ]
    },
    {
      id: 'faux-hawk',
      gender: 'male',
      name: 'Faux Hawk',
      tagline: 'Bagian tengah diangkat membentuk mohawk palsu',
      description: 'Rambut pendek dengan bagian tengah diangkat dan ditata berdiri ke atas membentuk mohawk palsu, sementara samping lebih pendek. Berani, energik, dan modern.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['bold', 'cool', 'neutral'],
      outfitStyles: ['urban-edge', 'streetwear', 'y2k', 'sporty-luxe', 'gothic', 'baggy', 'casual-cool'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['party', 'daily', 'work'], stylePrefs: ['glamorous', 'casual', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Bagian tengah yang berdiri pada Faux Hawk memberi siluet berani dan energik.',
      steps: [
        'Keringkan rambut dengan Dyson Supersonic sambil mengangkat akar ke atas.',
        'Aplikasikan wax atau clay kuat pada rambut kering, lalu tarik helai rambut ke atas membentuk runcing.',
        'Rapikan bagian samping dan belakang dengan sisir atau clipper.',
        'Kunci dengan strong-hold hairspray.'
      ],
      tips: [
        'Gunakan sedikit produk dan ratakan di telapak tangan sebelum diaplikasikan.',
        'Untuk hasil lebih tahan lama, gunakan hairspray setelah membentuk runcing.'
      ]
    },
    {
      id: 'curly-top-fade',
      gender: 'male',
      name: 'Curly Top Fade',
      tagline: 'Rambut keriting di atas dengan fade rapi di samping',
      description: 'Bagian atas rambut keriting dibiarkan bervolume dan terdefinisi, sementara samping dan belakang dicukur fade bertingkat. Hidup, modern, dan sangat khas.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['bold', 'warm', 'neutral', 'cool'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'casual-cool', 'sporty-luxe', 'baggy', 'vintage'],
      makeupStyles: ['natural', 'downtown', 'y2k', 'soft', 'grunge'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['curly', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['diffuser', 'wide-tooth-comb', 'concentrator'],
      highlight: 'Volume keriting di atas dengan samping fade pada Curly Top Fade membuat tampilan hidup dan modern.',
      steps: [
        'Keramas lalu keringkan rambut dengan Dyson Supersonic dan diffuser sambil menundukkan kepala.',
        'Aplikasikan curl cream atau leave-in conditioner pada rambut basah, ratakan dengan sisir bergigi jarang.',
        'Rapikan bagian samping mengikuti bentuk fade dengan clipper atau trimmer.',
        'Kunci dengan hair oil ringan atau hairspray agar curl tetap terdefinisi.'
      ],
      tips: [
        'Jangan menyisir rambut keriting saat kering agar tidak mengembang.',
        'Gunakan produk bebas sulfat agar curl tetap lembap dan kenyal.'
      ]
    },
    {
      id: 'broccoli-cut',
      gender: 'male',
      name: 'Broccoli Cut',
      tagline: 'Rambut keriting bervolume dengan samping fade, gaya Gen Z',
      description: 'Rambut keriting tebal di bagian atas yang menggantung seperti brokoli, dengan samping dan belakang dicukur fade. Trendi, muda, dan sedang digemari.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['bold', 'cool', 'warm'],
      outfitStyles: ['streetwear', 'y2k', 'baggy', 'sporty-luxe', 'casual-cool', 'urban-edge'],
      makeupStyles: ['natural', 'downtown', 'y2k', 'grunge', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['curly', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['diffuser', 'wide-tooth-comb', 'concentrator'],
      highlight: 'Keriting tebal di atas pada Broccoli Cut memberi siluet trendi yang langsung dikenali.',
      steps: [
        'Keramas lalu keringkan rambut dengan Dyson Supersonic dan diffuser sambil menundukkan kepala.',
        'Aplikasikan curl cream atau leave-in conditioner pada rambut basah, ratakan dengan sisir bergigi jarang.',
        'Rapikan bagian samping mengikuti bentuk fade dengan clipper atau trimmer.',
        'Kunci dengan hair oil ringan atau hairspray agar curl tetap terdefinisi.'
      ],
      tips: [
        'Jangan menyisir rambut keriting saat kering agar tidak mengembang.',
        'Gunakan produk bebas sulfat agar curl tetap lembap dan kenyal.'
      ]
    },
    {
      id: 'shag',
      gender: 'male',
      name: 'Shag',
      tagline: 'Rambut sedang berlapis acak dengan tekstur dan poni tipis',
      description: 'Rambut berlapis dengan potongan acak, tekstur berantakan, dan poni tipis yang jatuh di dahi. Santai, vintage, dan penuh karakter.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['earthy', 'warm', 'cool', 'bold'],
      outfitStyles: ['vintage', 'streetwear', 'casual-cool', 'urban-edge', 'stockholm', 'gothic', 'y2k'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'soft', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'loose-fit-pants', 'cargo-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'wide-tooth-comb', 'round-brush'],
      highlight: 'Lapisan acak pada Shag memberi tekstur santai dan karakter yang kuat.',
      steps: [
        'Keramas, keringkan hingga 80% kering, lalu semprotkan heat protectant.',
        'Bentuk lapisan dan arah rambut menggunakan Dyson Airwrap dengan barrel atau round brush.',
        'Aplikasikan sea salt spray atau hair clay untuk tekstur dan definisi.',
        'Rapikan ujung rambut dengan gunting tipis bila perlu, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Potong lapisan setiap 6-8 minggu agar bentuk tetap terjaga.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lepek.'
      ]
    },
    {
      id: 'wolf-cut',
      gender: 'male',
      name: 'Wolf Cut',
      tagline: 'Potongan serigala berlapis dengan volume atas dan ekor tipis',
      description: 'Rambut dengan volume tinggi di mahkota, lapisan pendek di sekitar wajah, dan bagian belakang yang lebih panjang tipis. Berani, trendi, dan unisex.',
      difficulty: 'Sulit', durationMinutes: 18,
      palettes: ['bold', 'cool', 'earthy', 'warm'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'vintage', 'baggy', 'casual-cool', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party'], stylePrefs: ['glamorous', 'casual', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'wide-tooth-comb'],
      highlight: 'Volume atas dan ekor tipis pada Wolf Cut memberi siluet berani yang sedang tren.',
      steps: [
        'Keramas, keringkan hingga 80% kering, lalu semprotkan heat protectant.',
        'Bentuk lapisan dan arah rambut menggunakan Dyson Airwrap dengan barrel atau round brush.',
        'Aplikasikan sea salt spray atau hair clay untuk tekstur dan definisi.',
        'Rapikan ujung rambut dengan gunting tipis bila perlu, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Potong lapisan setiap 6-8 minggu agar bentuk tetap terjaga.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lepek.'
      ]
    },
    {
      id: 'middle-part',
      gender: 'male',
      name: 'Middle Part',
      tagline: 'Rambut sedang berbelahan tengah yang jatuh lembut di kedua sisi',
      description: 'Rambut sedang dengan belahan tengah simetris dan helai depan yang jatuh lembut membingkai wajah. Bersih, muda, dan bergaya K-pop.',
      difficulty: 'Mudah', durationMinutes: 13,
      palettes: ['warm', 'neutral', 'cool', 'bold'],
      outfitStyles: ['old-money', 'streetwear', 'casual-cool', 'preppy', 'stockholm', 'vintage', 'y2k'],
      makeupStyles: ['natural', 'downtown', 'soft', 'korean', 'latte'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'loose-fit-pants', 'cargo-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'flat-brush', 'smoothing-dryer'],
      highlight: 'Belahan tengah pada Middle Part membingkai wajah dengan lembut dan memberi kesan muda.',
      steps: [
        'Keramas, keringkan hingga 80% kering, lalu semprotkan heat protectant.',
        'Bentuk lapisan dan arah rambut menggunakan Dyson Airwrap dengan barrel atau round brush.',
        'Aplikasikan sea salt spray atau hair clay untuk tekstur dan definisi.',
        'Rapikan ujung rambut dengan gunting tipis bila perlu, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Potong lapisan setiap 6-8 minggu agar bentuk tetap terjaga.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lepek.'
      ]
    },
    {
      id: 'man-bun',
      gender: 'male',
      name: 'Man Bun',
      tagline: 'Rambut panjang diikat menjadi sanggul di belakang kepala',
      description: 'Rambut panjang pria dikumpulkan ke belakang dan diikat menjadi sanggul di bagian atas belakang kepala, dengan beberapa helai longgar di sekitar wajah. Santai, artistik, dan maskulin.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['earthy', 'warm', 'neutral', 'cool'],
      outfitStyles: ['vintage', 'streetwear', 'urban-edge', 'stockholm', 'casual-cool', 'sporty-luxe', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['long'],
      occasions: ['daily', 'party', 'work', 'wedding'], stylePrefs: ['casual', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'wide-tooth-comb'],
      highlight: 'Sanggul pada Man Bun memberi kesan santai, artistik, dan tetap maskulin.',
      steps: [
        'Keringkan rambut dan beri sedikit tekstur dengan hair mist atau dry shampoo.',
        'Kumpulkan rambut ke posisi sanggul yang diinginkan, lalu ikat dengan karet rambut.',
        'Gulung atau putar rambut hingga membentuk sanggul, sematkan dengan bobby pins.',
        'Tarik beberapa helai rambut di sekitar wajah dan semprotkan hairspray agar tahan lama.'
      ],
      tips: [
        'Gunakan hair donut untuk sanggul yang lebih bervolume.',
        'Sematkan bobby pins menyilang agar sanggul tidak cepat lepas.'
      ]
    },
    {
      id: 'mullet',
      gender: 'male',
      name: 'Mullet',
      tagline: 'Bagian depan dan samping pendek dengan bagian belakang panjang',
      description: 'Rambut dengan bagian depan dan samping lebih pendek, sementara bagian belakang dibiarkan panjang menjuntai di leher. Retro, berani, dan penuh karakter.',
      difficulty: 'Sulit', durationMinutes: 18,
      palettes: ['bold', 'earthy', 'warm', 'cool'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'vintage', 'baggy', 'casual-cool', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party'], stylePrefs: ['glamorous', 'casual', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'wide-tooth-comb'],
      highlight: 'Kontras panjang-pendek pada Mullet memberi kesan retro yang berani dan penuh karakter.',
      steps: [
        'Keramas, keringkan hingga 80% kering, lalu semprotkan heat protectant.',
        'Bentuk lapisan dan arah rambut menggunakan Dyson Airwrap dengan barrel atau round brush.',
        'Aplikasikan sea salt spray atau hair clay untuk tekstur dan definisi.',
        'Rapikan ujung rambut dengan gunting tipis bila perlu, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Potong lapisan setiap 6-8 minggu agar bentuk tetap terjaga.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lepek.'
      ]
    },
    {
      id: 'undercut',
      gender: 'male',
      name: 'Undercut',
      tagline: 'Samping dan belakang dicukur tipis dengan bagian atas panjang disisir ke samping',
      description: 'Bagian samping dan belakang dicukur sangat pendek, sementara bagian atas dibiarkan panjang dan ditata disisir ke samping atau ke belakang. Tegas, modern, dan elegan.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['bold', 'cool', 'neutral'],
      outfitStyles: ['urban-edge', 'gothic', 'streetwear', 'old-money', 'stockholm', 'y2k', 'casual-cool'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short', 'medium'],
      occasions: ['party', 'work', 'daily', 'dinner'], stylePrefs: ['glamorous', 'casual', 'elegant'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'tail-comb', 'smoothing-dryer'],
      highlight: 'Kontras tegas pada Undercut membuat tampilan modern dan elegan sekaligus berani.',
      steps: [
        'Keringkan rambut hingga 80% kering, lalu tentukan belahan atau arah sapuan.',
        'Sisir rambut ke samping atau ke belakang menggunakan sisir ekor.',
        'Ratakan dengan Dyson Corrale dan flat brush sambil mengikuti arah sapuan.',
        'Aplikasikan pomade berkilau atau matte clay, lalu rapikan dengan sisir dan kunci dengan hairspray.'
      ],
      tips: [
        'Gunakan sisir bergigi rapat untuk hasil sapuan yang rapi.',
        'Untuk kesan basah gunakan pomade; untuk kesan natural gunakan matte clay.'
      ]
    },
    {
      id: 'taper-fade',
      gender: 'male',
      name: 'Taper Fade',
      tagline: 'Fade bertahap halus di bagian samping dan belakang',
      description: 'Bagian samping dan belakang dicukur bertahap halus memudar ke kulit, dengan bagian atas sedikit lebih panjang dan bertekstur. Rapi, bersih, dan cocok untuk berbagai acara.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['cool', 'neutral', 'bold'],
      outfitStyles: ['streetwear', 'casual-cool', 'old-money', 'urban-edge', 'sporty-luxe', 'preppy', 'stockholm'],
      makeupStyles: ['natural', 'downtown', 'soft', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['casual', 'elegant', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Taper Fade memberi kesan bersih dan rapi dengan transisi yang halus di samping.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'french-crop',
      gender: 'male',
      name: 'French Crop',
      tagline: 'Crop pendek dengan poni lurus di dahi dan samping fade',
      description: 'Rambut pendek dengan poni lurus yang dipotong rapi di dahi dan bagian samping dicukur fade. Sederhana, muda, dan cocok untuk pria dengan dahi lebar.',
      difficulty: 'Mudah', durationMinutes: 12,
      palettes: ['cool', 'bold', 'neutral'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'casual-cool', 'baggy', 'sporty-luxe', 'stockholm'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'natural', 'glamorous'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Poni lurus pada French Crop memberi kesan muda dan rapi di dahi.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'burst-fade',
      gender: 'male',
      name: 'Burst Fade',
      tagline: 'Fade melengkung di sekitar telinga dengan bagian atas keriting',
      description: 'Fade yang melengkung mengikuti bentuk telinga hingga ke pelipis, dengan bagian atas rambut keriting atau bertekstur yang dibiarkan bervolume. Modern dan penuh karakter.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['bold', 'cool', 'warm'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'casual-cool', 'sporty-luxe', 'baggy', 'vintage'],
      makeupStyles: ['natural', 'downtown', 'y2k', 'grunge', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['curly', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['diffuser', 'wide-tooth-comb', 'concentrator'],
      highlight: 'Lengkungan fade pada Burst Fade membingkai telinga dengan rapi sekaligus menonjolkan volume atas.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'edgar-cut',
      gender: 'male',
      name: 'Edgar Cut',
      tagline: 'Potongan pendek dengan poni lurus tebal seperti mangkuk',
      description: 'Rambut pendek dengan poni lurus tebal yang dipotong rata di dahi, dan bagian samping yang lebih pendek. Kontras, berani, dan sangat khas Generasi Z.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['cool', 'bold', 'neutral'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'baggy', 'gothic', 'casual-cool'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'party'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Poni tebal rata pada Edgar Cut memberi siluet kontras yang berani dan khas.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'curtain-mullet',
      gender: 'male',
      name: 'Curtain Mullet',
      tagline: 'Poni tirai di depan dengan bagian belakang panjang ala mullet',
      description: 'Bagian depan dibentuk poni tirai yang membelah dahi, samping lebih pendek, dan bagian belakang dibiarkan panjang. Trendi, dramatis, dan penuh karakter.',
      difficulty: 'Sulit', durationMinutes: 18,
      palettes: ['bold', 'cool', 'warm', 'earthy'],
      outfitStyles: ['vintage', 'streetwear', 'urban-edge', 'y2k', 'casual-cool', 'stockholm', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party'], stylePrefs: ['glamorous', 'casual', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'wide-tooth-comb'],
      highlight: 'Poni tirai dan bagian belakang panjang pada Curtain Mullet memberi kesan dramatis dan trendi.',
      steps: [
        'Keramas, keringkan hingga 80% kering, lalu semprotkan heat protectant.',
        'Bentuk lapisan dan arah rambut menggunakan Dyson Airwrap dengan barrel atau round brush.',
        'Aplikasikan sea salt spray atau hair clay untuk tekstur dan definisi.',
        'Rapikan ujung rambut dengan gunting tipis bila perlu, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Potong lapisan setiap 6-8 minggu agar bentuk tetap terjaga.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lepek.'
      ]
    },
    {
      id: 'ivy-league',
      gender: 'male',
      name: 'Ivy League',
      tagline: 'Potongan pendek rapi dengan bagian atas disisir ke samping',
      description: 'Rambut pendek klasik dengan bagian atas disisir rapi ke samping dan samping yang bersih. Preppy, intelek, dan cocok untuk suasana kampus maupun kerja.',
      difficulty: 'Mudah', durationMinutes: 11,
      palettes: ['neutral', 'warm', 'cool', 'earthy'],
      outfitStyles: ['old-money', 'preppy', 'stockholm', 'casual-cool', 'streetwear', 'vintage'],
      makeupStyles: ['natural', 'downtown', 'soft', 'latte'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'loose-fit-pants', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['work', 'daily', 'dinner', 'party'], stylePrefs: ['elegant', 'natural', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'tail-comb', 'smoothing-dryer'],
      highlight: 'Potongan rapi pada Ivy League memberi kesan preppy, intelek, dan mudah dirawat.',
      steps: [
        'Keringkan rambut sambil mengangkat akar bagian depan ke atas menggunakan Dyson Corrale dan round brush.',
        'Beri produk styling (matte clay atau pomade) pada rambut lembap, lalu sisir bagian depan ke atas dan ke belakang.',
        'Rapikan bagian samping dengan sisir datar agar kontras dengan volume atas.',
        'Kunci dengan hairspray ringan agar volume bertahan seharian.'
      ],
      tips: [
        'Gunakan blow dryer dengan arah berlawanan akar untuk volume ekstra.',
        'Pilih produk matte untuk kesan natural atau pomade berkilau untuk acara formal.'
      ]
    },
    {
      id: 'drop-fade',
      gender: 'male',
      name: 'Drop Fade',
      tagline: 'Fade yang turun mengikuti garis telinga ke belakang',
      description: 'Garis fade yang menurun tajam di belakang telinga dan menyatu dengan bagian atas yang lebih panjang serta bertekstur. Modern, tegas, dan penuh gaya.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['bold', 'cool', 'neutral'],
      outfitStyles: ['streetwear', 'urban-edge', 'casual-cool', 'y2k', 'sporty-luxe', 'baggy', 'preppy'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Garis fade menurun pada Drop Fade memberi kesan modern dan tegas di bagian belakang kepala.',
      steps: [
        'Tentukan panjang sesuai gaya, lalu potong bagian samping dan belakang dengan clipper atau trimmer membentuk fade bertahap.',
        'Keringkan rambut dan semprotkan heat protectant.',
        'Bentuk bagian atas dengan Dyson Supersonic menggunakan round brush atau flat brush sesuai arah gaya.',
        'Ratakan tekstur dengan sedikit matte clay atau pomade, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Tunjukkan referensi foto gaya kepada barber agar tingkat fade sesuai.',
        'Rapikan fade setiap 2-3 minggu agar bentuknya tetap bersih.'
      ]
    },
    {
      id: 'slick-back',
      gender: 'male',
      name: 'Slick Back',
      tagline: 'Semua rambut disisir rapi ke belakang dengan kilau',
      description: 'Rambut pendek hingga sedang disisir seluruhnya ke belakang dengan produk berkilau, memberi kesan rapi, tegas, dan elegan. Cocok untuk acara formal maupun gaya street.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['bold', 'cool', 'neutral', 'earthy'],
      outfitStyles: ['old-money', 'gothic', 'urban-edge', 'stockholm', 'preppy', 'vintage', 'streetwear'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'soft'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'loose-fit-pants', 'cargo-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['party', 'dinner', 'work', 'wedding'], stylePrefs: ['elegant', 'glamorous', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'tail-comb', 'smoothing-dryer'],
      highlight: 'Sapuan penuh ke belakang pada Slick Back memberi kesan rapi, tegas, dan elegan.',
      steps: [
        'Keringkan rambut hingga 80% kering, lalu tentukan belahan atau arah sapuan.',
        'Sisir rambut ke samping atau ke belakang menggunakan sisir ekor.',
        'Ratakan dengan Dyson Corrale dan flat brush sambil mengikuti arah sapuan.',
        'Aplikasikan pomade berkilau atau matte clay, lalu rapikan dengan sisir dan kunci dengan hairspray.'
      ],
      tips: [
        'Gunakan sisir bergigi rapat untuk hasil sapuan yang rapi.',
        'Untuk kesan basah gunakan pomade; untuk kesan natural gunakan matte clay.'
      ]
    },
    {
      id: 'spiky-hair',
      gender: 'male',
      name: 'Spiky Hair',
      tagline: 'Rambut pendek yang ditata berdiri runcing ke atas',
      description: 'Rambut pendek yang seluruh bagian atasnya ditata berdiri membentuk runcing dengan produk styling kuat. Energik, berani, dan klasik era 2000-an.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['bold', 'cool', 'neutral'],
      outfitStyles: ['streetwear', 'y2k', 'urban-edge', 'sporty-luxe', 'gothic', 'casual-cool'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'party'], stylePrefs: ['glamorous', 'casual', 'natural'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Tekstur berdiri pada Spiky Hair memberi siluet energik dan berani.',
      steps: [
        'Keringkan rambut dengan Dyson Supersonic sambil mengangkat akar ke atas.',
        'Aplikasikan wax atau clay kuat pada rambut kering, lalu tarik helai rambut ke atas membentuk runcing.',
        'Rapikan bagian samping dan belakang dengan sisir atau clipper.',
        'Kunci dengan strong-hold hairspray.'
      ],
      tips: [
        'Gunakan sedikit produk dan ratakan di telapak tangan sebelum diaplikasikan.',
        'Untuk hasil lebih tahan lama, gunakan hairspray setelah membentuk runcing.'
      ]
    },
    {
      id: 'long-layers',
      gender: 'male',
      name: 'Long Layers',
      tagline: 'Rambut sedang hingga panjang berlapis yang mengalir natural',
      description: 'Rambut pria berlapis dengan panjang sedang hingga sebahu yang jatuh mengalir lembut di sekitar wajah. Santai, artistik, dan memberi kesan lembut namun tetap maskulin.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['earthy', 'warm', 'cool', 'bold'],
      outfitStyles: ['vintage', 'streetwear', 'casual-cool', 'stockholm', 'y2k', 'urban-edge', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'soft', 'y2k'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'work', 'wedding'], stylePrefs: ['natural', 'glamorous', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'wide-tooth-comb', 'round-brush'],
      highlight: 'Lapisan lembut pada Long Layers memberi gerakan alami pada rambut pria yang lebih panjang.',
      steps: [
        'Keramas, keringkan hingga 80% kering, lalu semprotkan heat protectant.',
        'Bentuk lapisan dan arah rambut menggunakan Dyson Airwrap dengan barrel atau round brush.',
        'Aplikasikan sea salt spray atau hair clay untuk tekstur dan definisi.',
        'Rapikan ujung rambut dengan gunting tipis bila perlu, lalu kunci dengan hairspray ringan.'
      ],
      tips: [
        'Potong lapisan setiap 6-8 minggu agar bentuk tetap terjaga.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lepek.'
      ]
    },
    {
      id: 'comb-over',
      gender: 'male',
      name: 'Comb Over',
      tagline: 'Rambut disisir menyamping menutupi sebagian dahi',
      description: 'Rambut pendek hingga sedang disisir rapi menyamping dan menutupi sebagian dahi dengan belahan yang jelas. Klasik, matang, dan profesional.',
      difficulty: 'Mudah', durationMinutes: 11,
      palettes: ['neutral', 'warm', 'cool'],
      outfitStyles: ['old-money', 'preppy', 'stockholm', 'vintage', 'casual-cool', 'streetwear', 'urban-edge'],
      makeupStyles: ['natural', 'downtown', 'soft', 'latte'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'loose-fit-pants', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'casual'],
      deviceId: 'dyson-corrale', accessoryIds: ['flat-brush', 'tail-comb', 'smoothing-dryer'],
      highlight: 'Sapuan samping pada Comb Over memberi kesan matang, rapi, dan profesional.',
      steps: [
        'Keringkan rambut hingga 80% kering, lalu tentukan belahan atau arah sapuan.',
        'Sisir rambut ke samping atau ke belakang menggunakan sisir ekor.',
        'Ratakan dengan Dyson Corrale dan flat brush sambil mengikuti arah sapuan.',
        'Aplikasikan pomade berkilau atau matte clay, lalu rapikan dengan sisir dan kunci dengan hairspray.'
      ],
      tips: [
        'Gunakan sisir bergigi rapat untuk hasil sapuan yang rapi.',
        'Untuk kesan basah gunakan pomade; untuk kesan natural gunakan matte clay.'
      ]
    },
    {
      id: 'angular-fringe',
      gender: 'male',
      name: 'Angular Fringe',
      tagline: 'Poni bertekstur dengan sudut tegas dan bagian atas bervolume',
      description: 'Rambut pendek hingga sedang dengan poni bertekstur yang dipotong membentuk sudut tegas di dahi, sementara samping lebih pendek dan rapi. Modern, tajam, dan stylish.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['bold', 'cool', 'neutral', 'warm'],
      outfitStyles: ['streetwear', 'urban-edge', 'y2k', 'casual-cool', 'baggy', 'gothic'],
      makeupStyles: ['natural', 'downtown', 'grunge', 'y2k', 'soft'],
      outfitItems: ['straight-leg-jeans', 'cargo-pants', 'loose-fit-pants', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'flat-brush', 'barrel-30'],
      highlight: 'Poni bersudut pada Angular Fringe memberi garis wajah yang tegas dan modern.',
      steps: [
        'Keringkan rambut sambil mengangkat akar bagian depan ke atas menggunakan Dyson Airwrap dan round brush.',
        'Beri produk styling (matte clay atau pomade) pada rambut lembap, lalu sisir bagian depan ke atas dan ke belakang.',
        'Rapikan bagian samping dengan sisir datar agar kontras dengan volume atas.',
        'Kunci dengan hairspray ringan agar volume bertahan seharian.'
      ],
      tips: [
        'Gunakan blow dryer dengan arah berlawanan akar untuk volume ekstra.',
        'Pilih produk matte untuk kesan natural atau pomade berkilau untuk acara formal.'
      ]
    },
  ];

  const CATALOG = {
    devices: DEVICES,
    accessories: ACCESSORIES,
    hairstyles: HAIRSTYLES,
    labels: LABELS,
    factorLabels: FACTOR_LABELS,
    defaultConfig: DEFAULT_CONFIG
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CATALOG;
  global.CATALOG = CATALOG;
})(typeof window !== 'undefined' ? window : globalThis);
