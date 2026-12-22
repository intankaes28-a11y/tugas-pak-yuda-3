/* =========================================================
   Dyson AI StyleMatch — Katalog Data
   Berisi produk Dyson, aksesori, 20 hairstyle populer,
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
        'Diffuser menyebarkan udara untuk menjaga definisi curl',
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
    { id: 'diffuser', name: 'Diffuser', note: 'Menyebarkan udara untuk menjaga definisi curl dan volume afro.', deviceId: 'dyson-supersonic' },
    { id: 'concentrator', name: 'Concentrator nozzle', note: 'Mengarahkan udara ke satu titik untuk styling presisi.', deviceId: 'dyson-supersonic' },
    { id: 'wide-tooth-comb', name: 'Sisir bergigi jarang', note: 'Merapikan rambut keriting tanpa merusak pola curl.' },
    { id: 'afro-pick', name: 'Afro pick / sisir pengembang', note: 'Mengangkat akar dan membentuk volume bulat rambut afro.' },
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
      id: 'curly-hair',
      name: 'Curly Hair',
      tagline: 'Curl terdefinisi, bervolume, dan bebas frizz',
      description: 'Rambut keriting dengan pola curl yang jelas, kenyal, dan bervolume. Kunci tampilan natural yang tetap terawat untuk sehari-hari maupun acara istimewa.',
      difficulty: 'Sedang', durationMinutes: 15,
      palettes: ['bold', 'warm', 'earthy', 'cool'],
      outfitStyles: ['baddie', 'vintage', 'cowgirl', 'cottage-girl', 'dreamy-dress', 'streetwear', 'gothic', 'casual-cool'],
      makeupStyles: ['baddie', 'dark-feminine', 'grunge', 'vanilla', 'soft', 'natural', 'latina'],
      outfitItems: ['wide-leg-jeans', 'flare-jeans', 'loose-fit-pants', 'cargo-pants', 'mini-shorts', 'maxi-dress'],
      hairTypes: ['curly'], hairLengths: ['short', 'medium', 'long'],
      occasions: ['daily', 'party', 'wedding', 'work'], stylePrefs: ['natural', 'glamorous', 'casual'],
      deviceId: 'dyson-supersonic', accessoryIds: ['diffuser', 'wide-tooth-comb'],
      highlight: 'Pola curl yang terdefinisi memperkuat karakter dan warna makeup Anda.',
      steps: [
        'Setelah keramas, aplikasikan curl cream pada rambut basah dan ratakan dengan sisir bergigi jarang.',
        'Tundukkan kepala, lalu keringkan rambut menggunakan diffuser dengan panas rendah dan aliran udara sedang.',
        'Angkat rambut secara perlahan selama 10–15 menit hingga 80% kering tanpa memegang curl berlebihan.',
        'Kunci dengan curl defining serum atau hair oil pada ujung rambut.'
      ],
      tips: [
        'Gunakan gerakan memutar (scrunchie) saat mengeringkan untuk membantu curl mengembang.',
        'Hindari mengeringkan rambut dengan handuk kasar — gunakan kain microfiber atau kaos katun.'
      ]
    },
    {
      id: 'afro',
      name: 'Afro',
      tagline: 'Volume penuh curl alami yang bercahaya',
      description: 'Rambut keriting alami dengan volume bulat penuh dan tekstur kenyal. Bentuknya yang ikonik memperlihatkan karakter sekaligus memberi bingkai dramatis pada wajah.',
      difficulty: 'Sedang', durationMinutes: 18,
      palettes: ['bold', 'warm', 'earthy', 'cool'],
      outfitStyles: ['streetwear', 'vintage', 'urban-edge', 'baddie', 'cottage-girl', 'dreamy-dress', 'sporty-luxe', 'cowgirl'],
      makeupStyles: ['baddie', 'grunge', 'dark-feminine', 'vanilla', 'natural', 'latina'],
      outfitItems: ['cargo-pants', 'wide-leg-pants', 'mini-dress', 'hot-pants'],
      hairTypes: ['curly'], hairLengths: ['short', 'medium'],
      occasions: ['daily', 'party', 'wedding', 'dinner'], stylePrefs: ['natural', 'glamorous', 'casual'],
      deviceId: 'dyson-supersonic', accessoryIds: ['diffuser', 'afro-pick', 'wide-tooth-comb'],
      highlight: 'Volume bulat alami membuat wajah tampak lebih ekspresif dan penampilan langsung menonjol.',
      steps: [
        'Setelah keramas, aplikasikan leave-in conditioner lalu curl cream secara merata pada rambut basah.',
        'Keringkan dengan diffuser bertekanan rendah sambil menundukkan kepala hingga 80% kering.',
        'Gunakan afro pick untuk mengangkat akar dan membentuk siluet bulat yang diinginkan.',
        'Kunci dengan hair oil ringan agar rambut tampak berkilau dan tidak kering.'
      ],
      tips: [
        'Gunakan satin bonnet atau sarung bantal satin saat tidur untuk menjaga bentuk dan kelembapan rambut.',
        'Bentuk afro saat rambut 80% kering—jangan terlalu basah atau terlalu kering agar volume mudah diatur.'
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
      outfitStyles: ['clean-girl', 'old-money', 'romantic-minimal', 'city-girl', 'rich-girl', 'preppy', 'soft-casual'],
      makeupStyles: ['clean-girl', 'korean', 'soft', 'natural', 'douyin', 'dark-feminine'],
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
    }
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
