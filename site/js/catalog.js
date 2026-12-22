/* =========================================================
   Dyson AI StyleMatch — Katalog Data
   Berisi produk Dyson, aksesori, 72 hairstyle populer,
   label, serta bobot default.
   ========================================================= */
(function (global) {
  'use strict';

  const DEVICES = [
    {
      id: 'dyson-airwrap',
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
      id: 'textured-bob',
      name: 'Textured Bob',
      tagline: 'Bob bertekstur dengan gelombang acak yang hidup',
      description: 'Bob sebatas dagu dengan tekstur gelombang longgar dan ujung yang sedikit dibiarkan acak. Memberi kesan santai, modern, dan penuh karakter tanpa terlihat kaku.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['warm', 'neutral', 'bold', 'cool'],
      outfitStyles: ['clean-girl', 'soft-casual', 'city-girl', 'stockholm', 'coquette', 'rich-girl', 'y2k', 'cottage-girl'],
      makeupStyles: ['korean', 'clean-girl', 'soft', 'latte', 'natural', 'coquette'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'mini-skirt', 'pleated-midi-skirt', 'flare-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party', 'dinner'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'flat-brush'],
      highlight: 'Gelombang longgar pada Textured Bob membuat penampilan terlihat santai namun tetap stylish.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'layered-short-cut',
      name: 'Layered Short Cut',
      tagline: 'Potongan pendek berlapis yang ringan dan bervolume',
      description: 'Rambut pendek dengan lapisan-lapisan halus di sekitar mahkota dan ujung yang memberi gerakan serta volume alami. Cocok untuk wajah bulat maupun oval karena mampu menegaskan garis rahang.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['neutral', 'cool', 'warm', 'bold'],
      outfitStyles: ['stockholm', 'urban-edge', 'city-girl', 'y2k', 'streetwear', 'soft-casual', 'baddie', 'clean-girl'],
      makeupStyles: ['korean', 'soft', 'natural', 'latte', 'y2k', 'grunge'],
      outfitItems: ['wide-leg-pants', 'cargo-pants', 'straight-leg-jeans', 'mini-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['casual', 'natural', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'smoothing-dryer', 'flat-brush'],
      highlight: 'Lapisan halus pada Layered Short Cut memberi volume dan gerakan pada rambut pendek Anda.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'soft-pixie',
      name: 'Soft Pixie',
      tagline: 'Pixie lembut dengan poni samping yang feminin',
      description: 'Potongan pendek ala pixie dengan lapisan yang lebih lembut dan poni menyamping. Tetap praktis seperti pixie klasik, namun memberi kesan lebih lembut dan mudah dipadukan dengan riasan lembut.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['warm', 'neutral', 'bold'],
      outfitStyles: ['clean-girl', 'romantic-minimal', 'coquette', 'rich-girl', 'soft-casual', 'vintage', 'cottage-girl', 'old-money'],
      makeupStyles: ['korean', 'soft', 'natural', 'clean-girl', 'coquette', 'vanilla'],
      outfitItems: ['mini-dress', 'midi-dress', 'pleated-midi-skirt', 'straight-leg-jeans', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short'],
      occasions: ['daily', 'work', 'party', 'dinner', 'wedding'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-supersonic', accessoryIds: ['concentrator', 'flat-brush', 'round-brush'],
      highlight: 'Poni samping yang lembut pada Soft Pixie membingkai wajah dan mempertegas riasan mata.',
      steps: [
        'Keringkan rambut dengan tangan sambil mengangkat akar untuk memberi volume.',
        'Gunakan Dyson Supersonic dengan concentrator atau round brush untuk mengarahkan rambut ke depan atau ke samping.',
        'Bentuk serpihan rambut di dahi menggunakan sedikit pomade atau wax.',
        'Kunci dengan hairspray ringan agar gaya tahan seharian.'
      ],
      tips: [
        'Pijat kulit kepala saat mengeringkan untuk volume ekstra di akar.',
        'Gunakan sedikit produk saja agar rambut tidak tampak lembap.'
      ]
    },
    {
      id: 'blunt-bob',
      name: 'Blunt Bob',
      tagline: 'Bob lurus tegas dengan potongan rata sejajar dagu',
      description: 'Potongan bob klasik dengan garis ujung yang rata dan tegas tanpa lapisan. Cocok untuk rambut lurus yang sehat karena menonjolkan kilau dan garis geometris yang bersih.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['cool', 'neutral', 'bold', 'warm'],
      outfitStyles: ['old-money', 'stockholm', 'clean-girl', 'city-girl', 'rich-girl', 'preppy', 'baddie', 'gothic'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'latte', 'downtown', 'baddie', 'dark-feminine'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'mini-dress', 'midi-dress'],
      hairTypes: ['straight'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airstrait', accessoryIds: ['tail-comb', 'flat-brush', 'round-brush'],
      highlight: 'Garis ujung rata pada Blunt Bob memberi kesan rapi, modern, dan percaya diri.',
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
      id: 'side-part-bob',
      name: 'Side Part Bob',
      tagline: 'Bob dengan belahan samping yang memberi kesan elegan',
      description: 'Bob sebatas dagu dengan belahan samping dalam dan volume di satu sisi. Memberi karakter matang, anggun, dan cocok untuk acara formal maupun kerja.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['warm', 'neutral', 'cool', 'bold'],
      outfitStyles: ['old-money', 'city-girl', 'rich-girl', 'romantic-minimal', 'stockholm', 'preppy', 'clean-girl', 'coquette'],
      makeupStyles: ['latte', 'soft', 'korean', 'clean-girl', 'natural', 'vanilla'],
      outfitItems: ['wide-leg-pants', 'straight-leg-jeans', 'pleated-midi-skirt', 'midi-dress', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'dinner', 'wedding', 'daily'], stylePrefs: ['elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'smoothing-dryer', 'tail-comb'],
      highlight: 'Belahan samping pada Side Part Bob memberi volume dan kesan anggun di sekitar wajah.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'tucked-bob',
      name: 'Tucked Bob',
      tagline: 'Bob dengan salah satu sisi diselipkan ke belakang telinga',
      description: 'Bob sebatas dagu yang salah satu sisinya diselipkan ke belakang telinga sehingga anting dan garis rahang terlihat. Gaya ini memberi keseimbangan antara rapi dan santai.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['neutral', 'warm', 'cool'],
      outfitStyles: ['clean-girl', 'city-girl', 'old-money', 'soft-casual', 'preppy', 'rich-girl', 'romantic-minimal'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'natural', 'latte', 'vanilla'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'mini-skirt', 'midi-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'dinner', 'party'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'flat-brush', 'bobby-pins'],
      highlight: 'Sisi yang diselipkan pada Tucked Bob memperlihatkan anting dan membuat wajah tampak lebih terbuka.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'hair-clip-style',
      name: 'Hair Clip Style',
      tagline: 'Rambut sebatas dagu dengan jepit rambut dekoratif di satu sisi',
      description: 'Rambut pendek bergelombang lembut yang sisi sampingnya disematkan dengan jepit rambut berhias. Aksesori kecil ini langsung menaikkan kesan feminin dan mempertegas karakter coquette maupun vintage.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'cottage-girl', 'romantic-minimal', 'rich-girl', 'vintage', 'y2k', 'soft-casual', 'dreamy-dress'],
      makeupStyles: ['coquette', 'doll', 'korean', 'soft', 'vanilla', 'igari', 'latte'],
      outfitItems: ['mini-dress', 'midi-dress', 'pleated-midi-skirt', 'mini-skirt', 'maxi-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'round-brush'],
      highlight: 'Jepit rambut dekoratif pada Hair Clip Style menambah aksen manis yang serasi dengan riasan coquette atau doll.',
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
      id: 'headband-style',
      name: 'Headband Style',
      tagline: 'Bob bergelombang dengan headband lebar yang merapikan rambut',
      description: 'Bob sebatas dagu dengan gelombang lembut dan headband lebar yang mendorong rambut menjauh dari wajah. Praktis untuk hari sibuk sekaligus memberi kesan preppy dan terawat.',
      difficulty: 'Mudah', durationMinutes: 9,
      palettes: ['warm', 'neutral', 'bold'],
      outfitStyles: ['preppy', 'coquette', 'cottage-girl', 'clean-girl', 'rich-girl', 'romantic-minimal', 'vintage', 'city-girl'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'natural', 'coquette', 'doll', 'vanilla'],
      outfitItems: ['pleated-midi-skirt', 'mini-dress', 'midi-dress', 'wide-leg-pants', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'round-brush'],
      highlight: 'Headband pada Headband Style merapikan rambut sekaligus memberi bingkai manis di wajah.',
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
      id: 'twist-back',
      name: 'Twist Back',
      tagline: 'Rambut pendek yang dipilin ke belakang dan disematkan',
      description: 'Rambut sebatas dagu yang bagian depannya dipilin lembut ke belakang lalu disematkan, menyisakan beberapa helai di sisi wajah. Cocok untuk tampilan rapi namun tetap romantis.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['warm', 'neutral', 'cool'],
      outfitStyles: ['romantic-minimal', 'coquette', 'clean-girl', 'cottage-girl', 'old-money', 'rich-girl', 'stockholm', 'preppy'],
      makeupStyles: ['korean', 'soft', 'clean-girl', 'natural', 'coquette', 'latte'],
      outfitItems: ['pleated-midi-skirt', 'midi-dress', 'straight-leg-jeans', 'mini-dress', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'wedding', 'dinner', 'daily'], stylePrefs: ['elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['bobby-pins', 'barrel-30', 'tail-comb'],
      highlight: 'Pilinan pada Twist Back memberi kesan rapi dan elegan tanpa menghilangkan kesan lembut.',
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
      id: 'mini-ponytail',
      name: 'Mini Ponytail',
      tagline: 'Ponytail kecil di bagian atas dengan sisa rambut bergelombang',
      description: 'Rambut sebatas dagu dengan sebagian rambut atas diikat menjadi ponytail mini, sementara sisa rambut dibiarkan bergelombang di sekitar wajah. Gaya ini memberi kesan ceria dan kekinian.',
      difficulty: 'Mudah', durationMinutes: 9,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['y2k', 'coquette', 'soft-casual', 'city-girl', 'rich-girl', 'preppy', 'casual-cool', 'clean-girl'],
      makeupStyles: ['korean', 'y2k', 'doll', 'coquette', 'soft', 'latte', 'igari'],
      outfitItems: ['mini-skirt', 'pleated-midi-skirt', 'mini-dress', 'straight-leg-jeans', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'dinner'], stylePrefs: ['casual', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Ponytail mini pada Mini Ponytail menambah sentuhan playful yang cocok dengan riasan Y2K atau coquette.',
      steps: [
        'Sisir rambut hingga rata dan tentukan posisi ikatan (tinggi, sedang, atau rendah).',
        'Ikat rambut dengan karet rambut, lalu ambil sehelai rambut dan lilitkan untuk menyembunyikan karet.',
        'Beri volume di akar dengan mengangkat sedikit rambut di depan ikatan.',
        'Styling ujung ponytail dengan Dyson Airwrap untuk hasil melengkung atau bergelombang.'
      ],
      tips: [
        'Jangan mengikat terlalu kencang agar akar rambut tidak tegang.',
        'Semprotkan hairspray pada sisir sebelum merapikan flyaway.'
      ]
    },
    {
      id: 'pinned-back',
      name: 'Pinned Back',
      tagline: 'Rambut bergelombang dengan sisi yang disematkan rapi',
      description: 'Rambut pendek bergelombang yang salah satu atau kedua sisinya disematkan ke belakang dengan jepit kecil. Memberi kesan bersih, rapi, dan elegan untuk acara maupun kerja.',
      difficulty: 'Mudah', durationMinutes: 10,
      palettes: ['warm', 'neutral', 'cool'],
      outfitStyles: ['romantic-minimal', 'clean-girl', 'old-money', 'rich-girl', 'preppy', 'coquette', 'stockholm', 'city-girl'],
      makeupStyles: ['soft', 'korean', 'latte', 'clean-girl', 'natural', 'vanilla'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'pleated-midi-skirt', 'midi-dress', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'dinner', 'wedding', 'daily'], stylePrefs: ['elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'flat-brush'],
      highlight: 'Sisi yang disematkan pada Pinned Back membuat wajah tampak lebih bersih dan anggun.',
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
      id: 'loose-waves',
      name: 'Loose Waves',
      tagline: 'Gelombang longgar sebatas bahu yang bervolume dan bergerak',
      description: 'Rambut sebatas bahu dengan gelombang longgar acak yang memberi volume dan gerakan. Salah satu gaya paling serbaguna karena cocok untuk kerja, acara santai, hingga pesta.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['warm', 'cool', 'neutral', 'bold'],
      outfitStyles: ['clean-girl', 'soft-casual', 'city-girl', 'rich-girl', 'romantic-minimal', 'dreamy-dress', 'cottage-girl', 'vintage'],
      makeupStyles: ['korean', 'soft', 'natural', 'latte', 'igari', 'vanilla', 'clean-girl'],
      outfitItems: ['flare-jeans', 'wide-leg-pants', 'midi-dress', 'maxi-dress', 'maxi-skirt', 'bootcut-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'party', 'dinner', 'wedding'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'smoothing-dryer'],
      highlight: 'Gelombang longgar pada Loose Waves memberi volume dan gerakan alami yang lembut.',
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
      id: 'side-swept',
      name: 'Side Swept',
      tagline: 'Bob dengan rambut yang disapu ke satu sisi',
      description: 'Bob sebatas dagu dengan belahan dalam dan rambut depan yang disapu ke samping menutupi sebagian dahi. Memberi kesan misterius, dewasa, dan cocok dengan riasan bergaya downtown maupun latte.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['warm', 'neutral', 'cool', 'bold'],
      outfitStyles: ['city-girl', 'old-money', 'rich-girl', 'stockholm', 'romantic-minimal', 'gothic', 'baddie', 'preppy'],
      makeupStyles: ['latte', 'downtown', 'soft', 'korean', 'baddie', 'dark-feminine', 'natural'],
      outfitItems: ['wide-leg-pants', 'straight-leg-jeans', 'pleated-midi-skirt', 'midi-dress', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['work', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'smoothing-dryer', 'tail-comb'],
      highlight: 'Sapuan rambut ke samping pada Side Swept memberi kesan dewasa dan elegan.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'feathered-cut',
      name: 'Feathered Cut',
      tagline: 'Bob dengan lapisan bulu yang ringan dan bervolume',
      description: 'Rambut pendek sebatas dagu dengan lapisan tipis menyerupai bulu di bagian ujung dan samping. Memberi tekstur ringan, volume, dan kesan vintage yang sedang kembali tren.',
      difficulty: 'Sedang', durationMinutes: 13,
      palettes: ['warm', 'earthy', 'bold', 'neutral'],
      outfitStyles: ['vintage', 'cottage-girl', 'city-girl', 'coquette', 'casual-cool', 'old-money', 'y2k', 'stockholm'],
      makeupStyles: ['korean', 'latte', 'soft', 'vanilla', 'natural', 'igari', 'grunge'],
      outfitItems: ['flare-jeans', 'bootcut-jeans', 'wide-leg-pants', 'mini-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'dinner'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'barrel-30', 'flat-brush'],
      highlight: 'Lapisan bulu pada Feathered Cut memberi gerakan ringan dan volume pada rambut pendek.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'curled-ends',
      name: 'Curled Ends',
      tagline: 'Rambut sebatas bahu dengan ujung menggulung keluar',
      description: 'Rambut sebatas bahu yang ujungnya digulung keluar atau melengkung lembut, memberi siluet playful dan retro. Cocok untuk rambut yang ingin tampak lebih bervolume tanpa menambah panjang.',
      difficulty: 'Sedang', durationMinutes: 12,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'cottage-girl', 'rich-girl', 'romantic-minimal', 'y2k', 'vintage', 'preppy', 'dreamy-dress'],
      makeupStyles: ['korean', 'coquette', 'doll', 'soft', 'vanilla', 'igari', 'latte'],
      outfitItems: ['mini-skirt', 'pleated-midi-skirt', 'mini-dress', 'midi-dress', 'flare-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'hair-tie'],
      highlight: 'Ujung menggulung pada Curled Ends memberi kesan manis dan retro yang langsung terlihat.',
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
      id: 'choppy-layers',
      name: 'Choppy Layers',
      tagline: 'Bob berlapis potongan acak yang bertekstur dan berani',
      description: 'Rambut pendek sebatas dagu dengan lapisan potongan tidak seragam yang menciptakan tekstur tegas. Gaya ini cocok untuk rambut tebal dan tampilan yang lebih berani.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['bold', 'cool', 'earthy', 'neutral'],
      outfitStyles: ['urban-edge', 'streetwear', 'y2k', 'baddie', 'gothic', 'stockholm', 'casual-cool'],
      makeupStyles: ['grunge', 'y2k', 'baddie', 'dark-feminine', 'downtown', 'latte'],
      outfitItems: ['wide-leg-jeans', 'cargo-pants', 'mini-skirt', 'low-rise-pants', 'straight-leg-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'work'], stylePrefs: ['casual', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'flat-brush', 'smoothing-dryer'],
      highlight: 'Potongan berlapis acak pada Choppy Layers memberi karakter berani dan penuh tekstur.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'retro-style',
      name: 'Retro Style',
      tagline: 'Bob bergelombang dengan headband ala tahun 60-an',
      description: 'Bob sebatas dagu dengan gelombang terstruktur dan headband lebar yang mendorong rambut ke belakang, terinspirasi gaya tahun 60-an. Memberi kesan klasik, feminin, dan vintage.',
      difficulty: 'Sulit', durationMinutes: 16,
      palettes: ['warm', 'bold', 'earthy'],
      outfitStyles: ['vintage', 'coquette', 'cottage-girl', 'old-money', 'rich-girl', 'romantic-minimal', 'dreamy-dress', 'preppy'],
      makeupStyles: ['vanilla', 'korean', 'doll', 'coquette', 'igari', 'soft', 'latte'],
      outfitItems: ['mini-dress', 'midi-dress', 'pleated-midi-skirt', 'maxi-dress', 'flare-jeans'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'round-brush'],
      highlight: 'Gelombang terstruktur dan headband pada Retro Style menghadirkan pesona klasik tahun 60-an.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'half-tuck',
      name: 'Half Tuck',
      tagline: 'Bob dengan sebagian rambut diselipkan di belakang telinga',
      description: 'Bob sebatas dagu yang sebagian rambutnya diselipkan ke belakang telinga, memberi kesan santai namun tetap rapi. Salah satu gaya paling praktis untuk aktivitas sehari-hari.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['neutral', 'warm', 'cool'],
      outfitStyles: ['clean-girl', 'old-money', 'soft-casual', 'city-girl', 'preppy', 'coquette', 'rich-girl', 'romantic-minimal'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'natural', 'latte', 'vanilla'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'mini-dress', 'pleated-midi-skirt', 'midi-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'work', 'dinner'], stylePrefs: ['casual', 'natural', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['round-brush', 'flat-brush', 'bobby-pins'],
      highlight: 'Sapuan setengah ke belakang pada Half Tuck memberi kesan santai yang tetap terawat.',
      steps: [
        'Keramas dan keringkan rambut hingga 80% kering, lalu semprotkan heat protectant.',
        'Bagi rambut sesuai belahan yang diinginkan dan ratakan menggunakan sisir ekor.',
        'Styling bagian ujung dengan Dyson Airwrap dan round brush agar bentuk bob rapi melengkung ke dalam.',
        'Kunci dengan hairspray ringan dan rapikan flyaway menggunakan sisir.'
      ],
      tips: [
        'Gunakan sedikit hair oil pada ujung rambut agar tampak berkilau.',
        'Jaga potongan bob setiap 4-6 minggu agar bentuknya tetap tegas.'
      ]
    },
    {
      id: 'boho-braided-headband',
      name: 'Boho Braided Headband',
      tagline: 'Kepang mahkota di atas rambut panjang bergelombang',
      description: 'Rambut panjang bergelombang dengan dua kepang yang dipertemukan di bagian atas kepala menyerupai headband. Memberi kesan bohemian, romantis, dan sangat cocok untuk acara luar ruang.',
      difficulty: 'Sulit', durationMinutes: 22,
      palettes: ['earthy', 'warm', 'bold', 'cool'],
      outfitStyles: ['cottage-girl', 'dreamy-dress', 'romantic-minimal', 'vintage', 'cowgirl', 'coquette', 'clean-girl', 'soft-casual'],
      makeupStyles: ['igari', 'latte', 'soft', 'korean', 'natural', 'vanilla', 'coquette'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-pants', 'flare-jeans', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'daily', 'dinner'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang mahkota pada Boho Braided Headband memberi kesan romantis bohemian yang memukau.',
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
      id: 'high-tousled-updo',
      name: 'High Tousled Updo',
      tagline: 'Sanggul tinggi berantakan dengan helai rambut di depan',
      description: 'Rambut panjang yang dikumpulkan ke atas kepala menjadi sanggul tinggi bertekstur dengan helai tipis di sekitar wajah. Memberi volume, kesan anggun, dan sentuhan modern yang effortless.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'rich-girl', 'romantic-minimal', 'cottage-girl', 'dreamy-dress', 'vintage', 'y2k', 'clean-girl'],
      makeupStyles: ['korean', 'coquette', 'doll', 'soft', 'igari', 'latte', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-pants', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Sanggul tinggi bertekstur pada High Tousled Updo memberi kesan anggun sekaligus modern.',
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
      id: 'long-straight-hair',
      name: 'Long Straight Hair',
      tagline: 'Rambut panjang lurus dengan belahan tengah yang rapi',
      description: 'Rambut panjang yang lurus, halus, dan berkilau dengan belahan tengah simetris. Memberi kesan bersih, elegan, dan menjadi kanvas sempurna untuk riasan apa pun.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['neutral', 'cool', 'bold', 'warm'],
      outfitStyles: ['old-money', 'clean-girl', 'stockholm', 'rich-girl', 'city-girl', 'gothic', 'baddie', 'preppy'],
      makeupStyles: ['clean-girl', 'korean', 'latte', 'downtown', 'natural', 'dark-feminine', 'baddie'],
      outfitItems: ['wide-leg-pants', 'palazzo-pants', 'straight-leg-jeans', 'maxi-skirt', 'bootcut-pants', 'midi-dress'],
      hairTypes: ['straight'], hairLengths: ['medium', 'long'],
      occasions: ['work', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airstrait', accessoryIds: ['tail-comb', 'flat-brush', 'round-brush'],
      highlight: 'Belahan tengah dan kilau pada Long Straight Hair memberi kesan bersih dan berkelas.',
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
      id: 'bow-half-up',
      name: 'Bow Half-Up',
      tagline: 'Rambut panjang bergelombang setengah diikat dengan pita hitam',
      description: 'Rambut panjang bergelombang dengan bagian atas diikat dan dihiasi pita hitam besar di belakang kepala. Memberi kesan coquette, dramatis, dan sangat fotogenik.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'vintage', 'rich-girl', 'gothic', 'preppy'],
      makeupStyles: ['coquette', 'doll', 'korean', 'soft', 'vanilla', 'igari', 'latte'],
      outfitItems: ['maxi-dress', 'midi-dress', 'mini-dress', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Pita hitam pada Bow Half-Up memberi aksen coquette yang kuat dan berkelas.',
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
      id: 'swept-side-braid',
      name: 'Swept Side Braid',
      tagline: 'Rambut panjang dikepang menyamping melewati bahu',
      description: 'Rambut panjang bergelombang yang dikepang menyamping dari satu sisi kepala dan dijatuhkan di depan bahu. Memberi kesan lembut, feminin, dan cocok untuk acara santai maupun formal.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['cottage-girl', 'romantic-minimal', 'dreamy-dress', 'cowgirl', 'vintage', 'coquette', 'soft-casual', 'clean-girl'],
      makeupStyles: ['igari', 'latte', 'soft', 'coquette', 'korean', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-pants', 'flare-jeans', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'daily', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang menyamping pada Swept Side Braid memberi kesan lembut yang memikat.',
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
      id: 'double-braided-headband',
      name: 'Double Braided Headband',
      tagline: 'Dua kepang di dahi menyatu menjadi mahkota rambut',
      description: 'Rambut panjang bergelombang dengan dua kepang tipis di sisi dahi yang dipertemukan di tengah atas kepala. Memberi bingkai wajah yang unik dan romantis.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['dreamy-dress', 'romantic-minimal', 'cottage-girl', 'coquette', 'vintage', 'clean-girl', 'cowgirl', 'soft-casual'],
      makeupStyles: ['korean', 'soft', 'igari', 'latte', 'coquette', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-jeans', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'daily', 'dinner'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Dua kepang di dahi pada Double Braided Headband membingkai wajah dengan manis dan unik.',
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
      id: 'wavy-high-ponytail',
      name: 'Wavy High Ponytail',
      tagline: 'Ponytail tinggi dengan gelombang panjang yang bervolume',
      description: 'Rambut panjang bergelombang yang dikumpulkan tinggi di atas kepala dengan ekor yang bervolume. Memberi kesan energik, muda, dan menegaskan garis wajah.',
      difficulty: 'Sedang', durationMinutes: 14,
      palettes: ['bold', 'warm', 'cool'],
      outfitStyles: ['baddie', 'y2k', 'streetwear', 'sporty-luxe', 'city-girl', 'rich-girl', 'urban-edge', 'coquette'],
      makeupStyles: ['latina', 'baddie', 'y2k', 'doll', 'korean', 'soft', 'grunge'],
      outfitItems: ['high-waist-flare', 'low-rise-pants', 'mini-shorts', 'hot-pants', 'cargo-pants', 'bootcut-pants'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'work', 'daily'], stylePrefs: ['glamorous', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'round-brush', 'hair-tie'],
      highlight: 'Ponytail tinggi bervolume pada Wavy High Ponytail memberi kesan energik dan menegaskan garis wajah.',
      steps: [
        'Sisir rambut hingga rata dan tentukan posisi ikatan (tinggi, sedang, atau rendah).',
        'Ikat rambut dengan karet rambut, lalu ambil sehelai rambut dan lilitkan untuk menyembunyikan karet.',
        'Beri volume di akar dengan mengangkat sedikit rambut di depan ikatan.',
        'Styling ujung ponytail dengan Dyson Airwrap untuk hasil melengkung atau bergelombang.'
      ],
      tips: [
        'Jangan mengikat terlalu kencang agar akar rambut tidak tegang.',
        'Semprotkan hairspray pada sisir sebelum merapikan flyaway.'
      ]
    },
    {
      id: 'long-wavy-half-up',
      name: 'Long Wavy Half-Up',
      tagline: 'Rambut panjang bergelombang dengan bagian atas diikat longgar',
      description: 'Rambut panjang bergelombang yang bagian atasnya diikat longgar ke belakang, sementara sisa rambut dibiarkan mengalir di bahu. Seimbang antara rapi dan santai.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'cool', 'neutral'],
      outfitStyles: ['romantic-minimal', 'clean-girl', 'dreamy-dress', 'coquette', 'cottage-girl', 'rich-girl', 'soft-casual', 'city-girl'],
      makeupStyles: ['korean', 'soft', 'latte', 'igari', 'coquette', 'natural', 'clean-girl'],
      outfitItems: ['midi-dress', 'maxi-dress', 'flare-jeans', 'wide-leg-pants', 'maxi-skirt', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Ikatan longgar pada Long Wavy Half-Up memberi keseimbangan antara rapi dan santai.',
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
      id: 'curtain-bangs-waves',
      name: 'Curtain Bangs Waves',
      tagline: 'Gelombang panjang dengan poni tirai yang membelah dua sisi dahi',
      description: 'Rambut panjang bergelombang dengan poni tirai yang membuka dahi di tengah dan melengkung ke kedua sisi wajah. Gaya kekinian yang memberi kesan lembut dan bervolume.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'bold', 'cool'],
      outfitStyles: ['clean-girl', 'city-girl', 'y2k', 'soft-casual', 'romantic-minimal', 'rich-girl', 'coquette', 'stockholm'],
      makeupStyles: ['korean', 'latte', 'soft', 'y2k', 'igari', 'natural', 'clean-girl'],
      outfitItems: ['wide-leg-pants', 'flare-jeans', 'straight-leg-jeans', 'mini-skirt', 'midi-dress'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party', 'dinner'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Poni tirai pada Curtain Bangs Waves membuka dahi dengan lembut dan memberi kesan kekinian.',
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
      id: 'voluminous-side-waves',
      name: 'Voluminous Side Waves',
      tagline: 'Gelombang panjang bergaya Hollywood dengan volume samping',
      description: 'Rambut panjang dengan gelombang besar bergaya Hollywood yang disapu ke satu sisi untuk volume maksimal. Memberi kesan mewah dan sangat cocok untuk acara formal.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['bold', 'warm', 'cool'],
      outfitStyles: ['old-money', 'rich-girl', 'vintage', 'baddie', 'romantic-minimal', 'gothic', 'city-girl', 'preppy'],
      makeupStyles: ['latina', 'baddie', 'downtown', 'vanilla', 'korean', 'soft'],
      outfitItems: ['maxi-dress', 'midi-dress', 'pleated-midi-skirt', 'flare-pants', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['long'],
      occasions: ['dinner', 'party', 'wedding'], stylePrefs: ['glamorous', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Gelombang besar bergaya Hollywood pada Voluminous Side Waves memberi kesan mewah dan penuh volume.',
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
      id: 'crown-braid-waves',
      name: 'Crown Braid Waves',
      tagline: 'Rambut panjang bergelombang dengan kepang mahkota',
      description: 'Rambut panjang bergelombang dengan kepang mahkota yang melingkar di garis rambut, memberi kesan seperti mahkota. Romantis dan cocok untuk acara istimewa.',
      difficulty: 'Sulit', durationMinutes: 22,
      palettes: ['warm', 'earthy', 'bold'],
      outfitStyles: ['dreamy-dress', 'cottage-girl', 'romantic-minimal', 'vintage', 'coquette', 'clean-girl', 'soft-casual'],
      makeupStyles: ['igari', 'latte', 'soft', 'korean', 'vanilla', 'coquette', 'natural'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-jeans', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'dinner', 'daily'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang mahkota pada Crown Braid Waves memberi sentuhan anggun seperti bangsawan.',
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
      id: 'floral-half-up',
      name: 'Floral Half-Up',
      tagline: 'Rambut bergelombang setengah diikat dengan jepit bunga',
      description: 'Rambut panjang bergelombang yang bagian atasnya dipilin dan dikunci dengan jepit berhias bunga di belakang kepala. Memberi kesan romantis, manis, dan kekinian.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'earthy', 'bold'],
      outfitStyles: ['coquette', 'romantic-minimal', 'cottage-girl', 'dreamy-dress', 'rich-girl', 'vintage', 'clean-girl', 'soft-casual'],
      makeupStyles: ['coquette', 'igari', 'soft', 'korean', 'latte', 'vanilla', 'doll'],
      outfitItems: ['midi-dress', 'maxi-dress', 'pleated-midi-skirt', 'mini-dress', 'maxi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'dinner', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'hair-tie'],
      highlight: 'Jepit bunga pada Floral Half-Up menambah aksen romantis yang manis dan elegan.',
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
      id: 'double-french-braids',
      name: 'Double French Braids',
      tagline: 'Dua kepang Prancis panjang yang simetris di kedua sisi',
      description: 'Rambut panjang yang dikepang Prancis dari bagian atas kepala di kedua sisi hingga ujung, menghasilkan dua kepang simetris. Rapi, tahan lama, dan cocok untuk aktivitas maupun acara santai.',
      difficulty: 'Sulit', durationMinutes: 24,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['cowgirl', 'cottage-girl', 'dreamy-dress', 'romantic-minimal', 'vintage', 'coquette', 'y2k', 'soft-casual'],
      makeupStyles: ['igari', 'latte', 'korean', 'soft', 'coquette', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'flare-pants', 'maxi-skirt', 'mini-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'wedding'], stylePrefs: ['natural', 'casual', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Dua kepang simetris pada Double French Braids memberi tampilan rapi yang tahan lama seharian.',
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
      id: 'curly-high-updo',
      name: 'Curly High Updo',
      tagline: 'Sanggul tinggi dari rambut bergelombang dengan helai depan melengkung',
      description: 'Rambut bergelombang atau keriting yang dikumpulkan tinggi ke atas kepala dengan helai tipis melengkung di sekitar wajah. Volume alami membuatnya tampak mewah dan hidup.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['bold', 'warm', 'cool'],
      outfitStyles: ['baddie', 'coquette', 'rich-girl', 'dreamy-dress', 'vintage', 'gothic', 'romantic-minimal'],
      makeupStyles: ['latina', 'baddie', 'doll', 'coquette', 'korean', 'soft'],
      outfitItems: ['maxi-dress', 'midi-dress', 'mini-dress', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Volume alami pada Curly High Updo membuat sanggul tampak hidup dan mewah.',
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
      id: 'claw-clip-bun',
      name: 'Claw Clip Bun',
      tagline: 'Sanggul rendah yang dikunci dengan jepit capit besar',
      description: 'Rambut panjang yang digulung menjadi sanggul rendah dan dikunci dengan jepit capit besar. Cepat, praktis, namun tetap terlihat rapi dan sedang tren.',
      difficulty: 'Mudah', durationMinutes: 8,
      palettes: ['neutral', 'warm', 'bold'],
      outfitStyles: ['clean-girl', 'old-money', 'city-girl', 'soft-casual', 'preppy', 'stockholm', 'rich-girl', 'coquette'],
      makeupStyles: ['clean-girl', 'korean', 'latte', 'soft', 'natural', 'downtown'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'midi-dress', 'maxi-dress', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['work', 'daily', 'dinner'], stylePrefs: ['casual', 'elegant', 'natural'],
      deviceId: 'dyson-corrale', accessoryIds: ['tail-comb', 'bobby-pins', 'hair-tie'],
      highlight: 'Jepit capit pada Claw Clip Bun membuat sanggul rendah praktis namun tetap terlihat rapi dan tren.',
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
      id: 'braided-half-up',
      name: 'Braided Half-Up',
      tagline: 'Rambut panjang bergelombang dengan kepang sebagai pengikat setengah',
      description: 'Rambut panjang bergelombang yang bagian atasnya dikepang dari kedua sisi lalu dipertemukan di belakang kepala. Memberi kesan manis, rapi, dan penuh detail.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['warm', 'bold', 'earthy'],
      outfitStyles: ['coquette', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'rich-girl', 'vintage', 'clean-girl', 'preppy'],
      makeupStyles: ['korean', 'soft', 'coquette', 'igari', 'latte', 'vanilla', 'natural'],
      outfitItems: ['midi-dress', 'maxi-dress', 'maxi-skirt', 'pleated-midi-skirt', 'flare-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'dinner', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang sebagai pengikat pada Braided Half-Up memberi detail manis di bagian belakang rambut.',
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
      id: 'star-pin-waves',
      name: 'Star Pin Waves',
      tagline: 'Gelombang panjang dengan hiasan pin bintang berkilau',
      description: 'Rambut panjang bergelombang yang dihiasi deretan pin bintang kecil di satu sisi, memberi kesan dreamy dan playful. Cocok untuk konser, pesta, atau foto yang ceria.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['bold', 'warm', 'cool'],
      outfitStyles: ['y2k', 'baddie', 'coquette', 'dreamy-dress', 'streetwear', 'rich-girl', 'urban-edge'],
      makeupStyles: ['y2k', 'doll', 'gyaru', 'coquette', 'baddie', 'latina', 'soft'],
      outfitItems: ['low-rise-pants', 'mini-skirt', 'mini-dress', 'flare-jeans', 'hot-pants'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'daily', 'dinner'], stylePrefs: ['glamorous', 'natural', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'round-brush'],
      highlight: 'Pin bintang pada Star Pin Waves memberi kilau playful yang cocok untuk tampilan pesta.',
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
      id: 'bow-braided-pigtails',
      name: 'Bow Braided Pigtails',
      tagline: 'Dua kepang panjang dengan pita hitam di ujungnya',
      description: 'Rambut panjang yang dikepang dua dari belakang telinga dan diikat dengan pita hitam kecil di dekat ujung. Manis, coquette, dan sangat fotogenik.',
      difficulty: 'Sedang', durationMinutes: 20,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'y2k', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'preppy', 'rich-girl', 'vintage'],
      makeupStyles: ['coquette', 'doll', 'y2k', 'korean', 'soft', 'vanilla', 'igari'],
      outfitItems: ['mini-dress', 'midi-dress', 'mini-skirt', 'pleated-midi-skirt', 'flare-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Pita hitam pada Bow Braided Pigtails mempertegas kesan coquette yang manis dan playful.',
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
      id: 'boho-headband-waves',
      name: 'Boho Headband Waves',
      tagline: 'Gelombang panjang dengan headband lebar dan poni tirai',
      description: 'Rambut panjang bergelombang dengan headband lebar berwarna gelap dan poni tirai lembut. Memberi kesan bohemian, santai, dan fashionable.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['earthy', 'warm', 'bold', 'cool'],
      outfitStyles: ['cottage-girl', 'dreamy-dress', 'vintage', 'cowgirl', 'soft-casual', 'romantic-minimal', 'city-girl', 'coquette'],
      makeupStyles: ['igari', 'latte', 'natural', 'soft', 'korean', 'vanilla', 'gyaru'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-pants', 'flare-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'party', 'wedding'], stylePrefs: ['natural', 'glamorous', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'bobby-pins'],
      highlight: 'Headband lebar pada Boho Headband Waves memperkuat kesan bohemian yang santai.',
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
      id: 'pearl-headband-updo',
      name: 'Pearl Headband Updo',
      tagline: 'Sanggul rendah dengan hiasan headband mutiara',
      description: 'Rambut panjang yang disanggul rendah di belakang kepala dengan headband berhias mutiara atau bunga kecil melintang di atas kepala. Elegan dan romantis untuk acara istimewa.',
      difficulty: 'Sulit', durationMinutes: 22,
      palettes: ['warm', 'bold', 'earthy'],
      outfitStyles: ['romantic-minimal', 'dreamy-dress', 'coquette', 'rich-girl', 'vintage', 'cottage-girl', 'old-money'],
      makeupStyles: ['korean', 'soft', 'coquette', 'igari', 'vanilla', 'latte', 'natural'],
      outfitItems: ['maxi-dress', 'midi-dress', 'pleated-midi-skirt', 'maxi-skirt', 'mini-dress'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'dinner', 'party'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Headband mutiara pada Pearl Headband Updo memberi sentuhan mewah dan romantis pada sanggul.',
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
      id: 'braided-halo-half-up',
      name: 'Braided Halo Half-Up',
      tagline: 'Kepang mahkota yang diikat setengah dengan gelombang panjang',
      description: 'Rambut panjang bergelombang dengan kepang melingkar seperti halo di bagian atas kepala, sementara sisa rambut dibiarkan mengalir. Elegan sekaligus natural.',
      difficulty: 'Sulit', durationMinutes: 22,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['dreamy-dress', 'cottage-girl', 'romantic-minimal', 'coquette', 'vintage', 'clean-girl', 'cowgirl', 'soft-casual'],
      makeupStyles: ['korean', 'soft', 'igari', 'latte', 'coquette', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'maxi-skirt', 'flare-jeans', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'dinner', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang halo pada Braided Halo Half-Up memberi bingkai anggun di atas wajah.',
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
      id: 'twisted-front-braids',
      name: 'Twisted Front Braids',
      tagline: 'Gelombang panjang dengan dua kepang tipis dari pelipis ke belakang',
      description: 'Rambut panjang bergelombang dengan dua kepang tipis yang diambil dari bagian depan dan dipertemukan di belakang kepala. Memberi kesan manis dan rapi.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['warm', 'bold', 'cool'],
      outfitStyles: ['coquette', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'rich-girl', 'vintage', 'clean-girl', 'soft-casual'],
      makeupStyles: ['korean', 'soft', 'coquette', 'latte', 'igari', 'vanilla', 'natural'],
      outfitItems: ['midi-dress', 'maxi-dress', 'flare-jeans', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'dinner', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Dua kepang depan pada Twisted Front Braids menambah detail manis pada gelombang panjang.',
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
      id: 'floral-braided-updo',
      name: 'Floral Braided Updo',
      tagline: 'Sanggul rendah dari kepang dengan hiasan bunga di sisi',
      description: 'Rambut panjang yang dikepang lalu digulung menjadi sanggul rendah, dihias bunga kecil di salah satu sisi. Romantis, elegan, dan cocok untuk pesta taman maupun pernikahan.',
      difficulty: 'Sulit', durationMinutes: 24,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['dreamy-dress', 'romantic-minimal', 'vintage', 'cottage-girl', 'coquette', 'rich-girl', 'old-money'],
      makeupStyles: ['igari', 'soft', 'latte', 'korean', 'coquette', 'vanilla', 'natural'],
      outfitItems: ['maxi-dress', 'midi-dress', 'pleated-midi-skirt', 'maxi-skirt', 'mini-dress'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'dinner', 'party'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Hiasan bunga pada Floral Braided Updo memperkuat kesan romantis dan elegan.',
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
      id: 'high-half-up-bun',
      name: 'High Half-Up Bun',
      tagline: 'Setengah rambut diikat menjadi sanggul kecil di atas kepala',
      description: 'Rambut panjang bergelombang yang bagian atasnya diikat menjadi sanggul kecil tinggi, sementara sisa rambut dibiarkan mengalir dengan poni tipis. Manis, muda, dan bervolume.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'bold', 'neutral'],
      outfitStyles: ['coquette', 'rich-girl', 'dreamy-dress', 'romantic-minimal', 'cottage-girl', 'y2k', 'preppy', 'clean-girl'],
      makeupStyles: ['korean', 'coquette', 'doll', 'soft', 'igari', 'latte', 'y2k'],
      outfitItems: ['midi-dress', 'maxi-dress', 'mini-dress', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'barrel-30'],
      highlight: 'Sanggul kecil di atas kepala pada High Half-Up Bun memberi kesan manis dan bervolume.',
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
      id: 'half-up-side-braid',
      name: 'Half-Up Side Braid',
      tagline: 'Sebagian rambut dikepang menyamping dengan sisa rambut mengalir',
      description: 'Rambut panjang yang sisi atasnya dikepang menyamping dari pelipis ke belakang telinga, sementara sisa rambut dibiarkan bergelombang. Rapi dan romantis.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['dreamy-dress', 'romantic-minimal', 'cottage-girl', 'coquette', 'vintage', 'cowgirl', 'soft-casual', 'clean-girl'],
      makeupStyles: ['korean', 'soft', 'igari', 'latte', 'coquette', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'daily', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang samping pada Half-Up Side Braid memberi detail rapi tanpa menutupi gelombang rambut.',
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
      id: 'over-shoulder-braid',
      name: 'Over-Shoulder Braid',
      tagline: 'Satu kepang tebal panjang yang dijatuhkan di depan bahu',
      description: 'Rambut panjang yang dikepang menjadi satu kepang tebal dan dijatuhkan di depan salah satu bahu. Sederhana, klasik, namun tetap elegan dan romantis.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['cottage-girl', 'romantic-minimal', 'dreamy-dress', 'coquette', 'vintage', 'cowgirl', 'soft-casual', 'preppy'],
      makeupStyles: ['igari', 'latte', 'soft', 'korean', 'coquette', 'natural', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-pants', 'flare-jeans', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'wedding', 'party', 'dinner'], stylePrefs: ['natural', 'elegant', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['wide-tooth-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang tebal di depan bahu pada Over-Shoulder Braid memberi kesan klasik yang romantis.',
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
      id: 'soft-waves-half-up',
      name: 'Soft Waves Half-Up',
      tagline: 'Gelombang lembut setengah diikat dengan belahan tengah',
      description: 'Rambut panjang bergelombang lembut dengan belahan tengah, bagian atas diikat ke belakang, dan helai tipis di sekitar wajah. Lembut, feminin, dan natural.',
      difficulty: 'Sedang', durationMinutes: 16,
      palettes: ['warm', 'cool', 'neutral'],
      outfitStyles: ['romantic-minimal', 'clean-girl', 'dreamy-dress', 'rich-girl', 'coquette', 'cottage-girl', 'soft-casual', 'city-girl'],
      makeupStyles: ['korean', 'soft', 'latte', 'igari', 'natural', 'coquette', 'clean-girl'],
      outfitItems: ['midi-dress', 'maxi-dress', 'flare-jeans', 'wide-leg-pants', 'pleated-midi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Gelombang lembut pada Soft Waves Half-Up memberi kesan feminin yang natural.',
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
      id: 'long-loose-waves',
      name: 'Long Loose Waves',
      tagline: 'Gelombang panjang longgar dengan belahan tengah',
      description: 'Rambut panjang dengan gelombang longgar dan belahan tengah yang mengalir bebas. Gaya serbaguna yang cocok untuk hampir semua acara dan riasan.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'cool', 'neutral', 'bold'],
      outfitStyles: ['clean-girl', 'rich-girl', 'dreamy-dress', 'romantic-minimal', 'soft-casual', 'city-girl', 'cottage-girl', 'old-money'],
      makeupStyles: ['korean', 'latte', 'soft', 'natural', 'igari', 'clean-girl', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'wide-leg-pants', 'maxi-skirt', 'bootcut-jeans'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['daily', 'work', 'party', 'wedding', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Gelombang panjang longgar pada Long Loose Waves memberi kesan anggun yang effortless.',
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
      id: 'star-pin-low-updo',
      name: 'Star Pin Low Updo',
      tagline: 'Sanggul rendah bertekstur dengan hiasan pin bintang',
      description: 'Rambut panjang yang digulung menjadi sanggul rendah agak longgar dengan pin bintang berkilau di bagian atas. Dreamy, playful, dan tetap elegan.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['bold', 'warm', 'cool'],
      outfitStyles: ['y2k', 'coquette', 'dreamy-dress', 'rich-girl', 'romantic-minimal', 'cottage-girl', 'baddie', 'soft-casual'],
      makeupStyles: ['y2k', 'doll', 'coquette', 'korean', 'soft', 'igari', 'latte'],
      outfitItems: ['midi-dress', 'maxi-dress', 'mini-dress', 'pleated-midi-skirt', 'maxi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'dinner', 'daily'], stylePrefs: ['glamorous', 'elegant', 'natural'],
      deviceId: 'dyson-airwrap', accessoryIds: ['hair-tie', 'bobby-pins', 'hair-donut'],
      highlight: 'Pin bintang pada Star Pin Low Updo memberi kesan dreamy yang elegan pada sanggul rendah.',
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
      id: 'boho-side-braid',
      name: 'Boho Side Braid',
      tagline: 'Kepang samping longgar dengan gelombang di sekitar wajah',
      description: 'Rambut panjang bergelombang yang dikepang longgar menyamping di satu sisi tanpa terlalu kencang, memberi kesan bohemian yang santai. Cocok untuk taman, pantai, atau acara luar ruang.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['earthy', 'warm', 'bold'],
      outfitStyles: ['cottage-girl', 'dreamy-dress', 'cowgirl', 'vintage', 'romantic-minimal', 'coquette', 'soft-casual', 'clean-girl'],
      makeupStyles: ['igari', 'latte', 'soft', 'korean', 'natural', 'coquette', 'vanilla'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-pants', 'flare-jeans', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'party', 'daily', 'dinner'], stylePrefs: ['natural', 'glamorous', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang longgar pada Boho Side Braid memberi kesan santai yang romantis dan natural.',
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
      id: 'twisted-half-up-waves',
      name: 'Twisted Half-Up Waves',
      tagline: 'Gelombang panjang dengan bagian atas dipilin ke belakang',
      description: 'Rambut panjang bergelombang yang kedua sisi atasnya dipilin lalu dipertemukan di belakang kepala. Rapi, elegan, dan memperlihatkan volume gelombang di bagian bawah.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'cool', 'bold'],
      outfitStyles: ['romantic-minimal', 'dreamy-dress', 'clean-girl', 'rich-girl', 'coquette', 'cottage-girl', 'old-money', 'soft-casual'],
      makeupStyles: ['korean', 'soft', 'latte', 'coquette', 'igari', 'natural', 'vanilla'],
      outfitItems: ['midi-dress', 'maxi-dress', 'flare-jeans', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['wedding', 'dinner', 'party', 'daily'], stylePrefs: ['elegant', 'natural', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'hair-tie'],
      highlight: 'Pilinan bagian atas pada Twisted Half-Up Waves memberi kesan rapi tanpa menutupi volume gelombang.',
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
      id: 'sleek-front-braids',
      name: 'Sleek Front Braids',
      tagline: 'Rambut lurus panjang dengan dua kepang tipis di bagian depan',
      description: 'Rambut panjang lurus halus dengan dua kepang tipis yang diambil dari garis rambut dan dipertemukan di belakang, memberi sentuhan etnik yang modern. Cocok untuk rambut lurus yang sangat rapi.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['cool', 'neutral', 'bold', 'earthy'],
      outfitStyles: ['stockholm', 'clean-girl', 'urban-edge', 'y2k', 'vintage', 'old-money', 'city-girl', 'baddie'],
      makeupStyles: ['clean-girl', 'downtown', 'latte', 'korean', 'baddie', 'dark-feminine'],
      outfitItems: ['straight-leg-jeans', 'wide-leg-pants', 'mini-skirt', 'maxi-skirt', 'midi-dress'],
      hairTypes: ['straight'], hairLengths: ['long'],
      occasions: ['work', 'party', 'daily', 'dinner'], stylePrefs: ['elegant', 'glamorous', 'natural'],
      deviceId: 'dyson-airstrait', accessoryIds: ['tail-comb', 'flat-brush', 'bobby-pins'],
      highlight: 'Dua kepang tipis pada Sleek Front Braids memberi detail etnik yang modern pada rambut lurus.',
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
      id: 'long-side-swept-layers',
      name: 'Long Side-Swept Layers',
      tagline: 'Rambut panjang berlapis yang disapu ke samping dengan ujung melengkung',
      description: 'Rambut panjang berlapis dengan belahan samping dalam dan rambut yang disapu ke satu sisi, berakhir dengan ujung melengkung keluar. Memberi volume dan kesan mewah.',
      difficulty: 'Sulit', durationMinutes: 20,
      palettes: ['warm', 'bold', 'cool', 'neutral'],
      outfitStyles: ['old-money', 'rich-girl', 'vintage', 'baddie', 'city-girl', 'preppy', 'romantic-minimal', 'gothic'],
      makeupStyles: ['latina', 'baddie', 'vanilla', 'latte', 'korean', 'downtown'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-pants', 'bootcut-jeans', 'wide-leg-pants'],
      hairTypes: ['straight', 'wavy'], hairLengths: ['long'],
      occasions: ['dinner', 'party', 'work'], stylePrefs: ['glamorous', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-40', 'round-brush', 'smoothing-dryer'],
      highlight: 'Sapuan samping dan ujung melengkung pada Long Side-Swept Layers memberi volume yang mewah.',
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
      id: 'accent-braid-waves',
      name: 'Accent Braid Waves',
      tagline: 'Gelombang panjang dengan kepang aksen kecil di sisi wajah',
      description: 'Rambut panjang bergelombang dengan satu atau dua kepang aksen tipis di bagian depan dekat wajah. Memberi detail manis tanpa mengorbankan volume gelombang.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['warm', 'earthy', 'bold'],
      outfitStyles: ['coquette', 'dreamy-dress', 'cottage-girl', 'romantic-minimal', 'vintage', 'clean-girl', 'soft-casual'],
      makeupStyles: ['coquette', 'igari', 'latte', 'soft', 'korean', 'vanilla', 'natural'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'maxi-skirt', 'pleated-midi-skirt'],
      hairTypes: ['wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'wedding', 'daily', 'dinner'], stylePrefs: ['natural', 'glamorous', 'elegant'],
      deviceId: 'dyson-airwrap', accessoryIds: ['barrel-30', 'bobby-pins', 'hair-tie'],
      highlight: 'Kepang aksen kecil pada Accent Braid Waves mempermanis gelombang panjang tanpa mengurangi volumenya.',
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
      id: 'beaded-double-braids',
      name: 'Beaded Double Braids',
      tagline: 'Dua kepang panjang dengan hiasan manik dan liontin kecil',
      description: 'Rambut panjang yang dikepang dua di kedua sisi dan dihiasi manik-manik atau liontin kecil di sepanjang kepang. Bohemian, playful, dan penuh karakter.',
      difficulty: 'Sulit', durationMinutes: 24,
      palettes: ['earthy', 'bold', 'warm', 'cool'],
      outfitStyles: ['cottage-girl', 'cowgirl', 'y2k', 'streetwear', 'vintage', 'dreamy-dress'],
      makeupStyles: ['igari', 'y2k', 'latte', 'grunge', 'soft', 'gyaru', 'natural'],
      outfitItems: ['maxi-dress', 'midi-dress', 'flare-jeans', 'maxi-skirt', 'cargo-pants', 'mini-dress'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['medium', 'long'],
      occasions: ['party', 'daily'], stylePrefs: ['glamorous', 'natural', 'casual'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Manik dan liontin pada Beaded Double Braids menambah kesan bohemian yang playful.',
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
      id: 'side-braid',
      name: 'Side Braid',
      tagline: 'Kepang samping lembut pada rambut sebahu',
      description: 'Rambut sebahu yang dikepang longgar menyamping dari pelipis hingga ujung, memberi kesan manis dan feminin. Cocok dipadukan dengan dress maupun outfit santai.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['warm', 'earthy', 'neutral'],
      outfitStyles: ['coquette', 'cottage-girl', 'romantic-minimal', 'dreamy-dress', 'vintage', 'soft-casual', 'clean-girl', 'cowgirl'],
      makeupStyles: ['korean', 'soft', 'coquette', 'igari', 'latte', 'natural', 'vanilla'],
      outfitItems: ['midi-dress', 'maxi-dress', 'flare-jeans', 'pleated-midi-skirt', 'maxi-skirt'],
      hairTypes: ['straight', 'wavy', 'curly'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['natural', 'elegant', 'glamorous'],
      deviceId: 'dyson-airwrap', accessoryIds: ['tail-comb', 'hair-tie', 'bobby-pins'],
      highlight: 'Kepang samping pada Side Braid memberi kesan manis dan feminin pada rambut sebahu.',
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
