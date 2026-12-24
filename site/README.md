# Dyson AI StyleMatch — Website

Implementasi website dari PRD `PRD_Dyson_AI_StyleMatch.md` (versi 2.1). Aplikasi web statis **tanpa build step dan tanpa dependensi eksternal** — cukup buka `index.html` di browser.

## Cara Menjalankan

1. Buka folder `site/`.
2. Klik dua kali `index.html` (atau buka dengan Chrome / Edge / Firefox / Safari).
3. Alur lengkap: **Get Started → pilih jenis analisis (tanpa memilih Wanita/Pria) → unggah foto atau ambil foto dengan kamera → gender & panjang rambut dideteksi otomatis + analisis berjalan otomatis → rekomendasi gaya rambut langsung muncul → hasil akhir langsung mengubah rambut di foto sesuai rekomendasi teratas (try-on otomatis, tanpa klik tambahan) → detail → tutorial → simpan favorit → selesai.**

Setelah foto siap (diunggah atau dijepret), analisis berjalan otomatis: **profil rambut** (gender Pria/Wanita + panjang Short/Medium/Long) dikenali dari foto memakai MobileNet, BlazeFace, dan analisis piksel, lalu tiga rekomendasi hairstyle langsung ditampilkan—tanpa formulir wajib dan tanpa memilih gender. Untuk Complete Look dengan dua foto terpisah, analisis otomatis berjalan setelah kedua foto siap. Preferensi tambahan (hair type, hair length, occasion, style preference) bersifat **opsional** dan dapat diatur dari halaman rekomendasi lewat tombol **Ubah preferensi**; koreksi profil & hasil analisis AI dapat dibuka lewat **Koreksi hasil analisis** (kartu *Profil Rambut Terdeteksi Otomatis* memiliki tombol koreksi gender Wanita/Pria dan panjang Short/Medium/Long). Keduanya menghitung ulang rekomendasi tanpa perlu mengunggah ulang foto.

**Aturan ketat:** pengguna pria hanya menerima (dan di-try-on dengan) hairstyle pria — tidak pernah berubah menjadi rambut wanita; pengguna wanita hanya hairstyle wanita. Rambut panjang tidak pernah diubah menjadi pendek dan rambut pendek tidak pernah diubah menjadi panjang, baik pada rekomendasi maupun pada klausa prompt try-on. Bila foto unggahan nyata telah dianalisis dan API key AI editor gambar tersimpan (opsi otomatis aktif), modal **Hasil Akhir** terbuka dengan sendirinya dan rambut di foto langsung diedit sesuai rekomendasi teratas.

> Tidak perlu server, instalasi, atau koneksi internet. Semua gambar (ilustrasi hairstyle & produk) dibuat sebagai SVG di runtime, dan seluruh proses berjalan di browser.

**Agar fitur kamera dapat diakses**, jalankan lewat server lokal (direkomendasikan) lalu buka alamatnya di browser:

```powershell
cd site
powershell -ExecutionPolicy Bypass -File serve.ps1      # -> http://localhost:8080
```

`http://localhost` dianggap sebagai konteks aman oleh browser sehingga izin kamera (`getUserMedia`) tersedia. Jika tetap membuka `index.html` langsung dari `file://`, unggah foto tetap berfungsi, tetapi kamera bisa diblokir oleh sebagian browser (mis. Safari); Chrome umumnya mengizinkan.

### Mode pratinjau (tanpa mengunggah foto)

Tambahkan `?demo=` pada URL untuk melihat layar tertentu dengan data contoh:

| URL | Layar |
|---|---|
| `index.html?demo=upload#/upload` | Upload Your Photo (Complete Look) |
| `index.html?demo=personalize#/personalize` | Personalize Your Hairstyle |
| `index.html?demo=review#/review` | Periksa hasil analisis AI (bisa dikoreksi) |
| `index.html?demo=results#/results` | Hairstyle Recommendation |
| `index.html?demo=details#/hairstyle/layered-hair` | Hairstyle Details |
| `index.html?demo=tutorial#/tutorial/layered-hair` | Dyson Styling Tutorial |
| `index.html?demo=finish#/finish` | Finish |

Mode demo hanya mengisi state di memori (tidak mengubah favorit atau pengaturan admin). Pada `?demo=results`, tombol **Try On — Coba di Foto Saya** sudah memakai foto contoh (`assets/hairstyles/natural-straight.jpg`) dengan profil contoh (Wanita, rambut long) sehingga modal Virtual Try-On dapat dibuka tanpa mengunggah foto; mode demo tidak memicu try-on otomatis/API. Untuk mencoba analisis otomatis dari foto sungguhan, gunakan alur normal: Get Started → pilih jenis analisis → unggah atau jepret foto → rekomendasi langsung tampil.

### Panel Admin

Buka `#/admin` (tautan "Panel Admin" di footer). Kata sandi demo: **`admin123`**.

Fitur: ubah ambang batas kecocokan, ubah bobot 6 faktor untuk tiap jenis analisis (total harus 100%), aktif/nonaktifkan hairstyle, reset ke default, dan lihat statistik funnel dari event yang tercatat di browser. Pengaturan disimpan di `localStorage` dan langsung dipakai untuk analisis berikutnya.

## Fitur yang Diimplementasikan

| Layar | Isi |
|---|---|
| **S-01 Homepage** | Hero dengan **background foto kampanye Dyson** (`assets/hero-bg.jpg`, teks navy di sisi kiri, model di sisi kanan), 3 langkah cara kerja, 3 pilihan mode, 3 contoh rekomendasi, CTA |
| **S-02 Choose Your Style** | Match My Outfit, Match My Makeup, Match My Complete Look — **tanpa pemilih Wanita/Pria**; ketiga mode langsung aktif dan banner menjelaskan deteksi otomatis gender & panjang rambut. Setelah memilih, pengguna langsung ke layar unggah. |
| **S-03 Upload Your Photo** | Dua sumber foto: **Unggah Foto** (klik, drag & drop, file picker) dan **Ambil Foto dengan Kamera** (pratinjau langsung, tombol jepret, ganti kamera depan/belakang, bingkai panduan wajah/outfit, Esc/Batal). Pratinjau, kompresi, validasi format (JPG/PNG/WEBP), ukuran (≤ 10 MB), resolusi (≥ 512×512 untuk unggahan), deteksi kualitas (gelap, kontras rendah, wajah tidak terdeteksi), mode 1 foto atau 2 foto terpisah untuk Complete Look. Saat foto diproses, model AI juga menghitung profil gender & panjang rambut otomatis. |
| **S-04 Personalize Your Hairstyle (opsional)** | 4 grup tanpa gender: Hair Type, Hair Length, Occasion, Style Preference (profil gender dibaca otomatis; hint Hair Length menampilkan panjang terdeteksi). Tidak wajib diisi sebelum melihat rekomendasi—dibuka dari tombol **Ubah preferensi** di halaman hasil (atau tautan di layar unggah). Klik pilihan yang sama untuk membatalkannya. Preferensi kosong dinilai netral (0,6) oleh mesin rekomendasi; memilih Hair Length berlaku ketat. Setelah disimpan, skor langsung dihitung ulang. |
| **S-05 AI Photo Analysis (otomatis)** | Berjalan otomatis setelah foto siap (unggah/jepret): stepper progres → rekomendasi langsung tampil. Jika gagal: pesan + **Try Again**. Halaman **Koreksi hasil analisis** (dibuka dari halaman hasil) menampilkan kartu **Profil Rambut Terdeteksi Otomatis** (gender + panjang + keyakinan + sumber + sinyal, dengan tombol koreksi manual), kartu outfit/makeup dengan ringkasan + *confidence*, serta koreksi manual warna dominan / gaya outfit / gaya makeup / warna lipstik, lalu **Apply Changes** menghitung ulang rekomendasi. |
| **S-06 Hairstyle Recommendation** | Tepat 3 kartu berurutan skor, alasan personal (≥ 2 poin), badge **Profil: …** (hasil deteksi/koreksi), catatan aturan gender & panjang ketat, label **Alternatif Terdekat** + penjelasan keterbatasan, umpan balik Cocok/Tidak Cocok, Save Style, **Try On — Coba di Foto Saya** (Virtual Try-On; modal **Hasil Akhir** terbuka otomatis untuk foto unggahan nyata), tombol **Ubah preferensi**, **Koreksi hasil analisis**, **Try Another Style**, **Back to Home** |
| **S-07 Hairstyle Details** | Nama, gambar, deskripsi, alasan kecocokan, produk Dyson, aksesori, View Styling Tutorial, **Try On — Coba di Foto Saya**, Save Style |
| **S-08 Dyson Styling Tutorial** | Produk Dyson, aksesori, langkah styling, tips, disclaimer, **View Dyson Product** (tab baru) |
| **S-09 My Favorites** | Daftar favorit dari `localStorage` (tanpa akun), buka detail/tutorial, hapus satu, hapus semua, empty state |
| **S-10 Finish** | Save Style, Try Another Style (preferensi tetap sebagai default, foto tidak dipakai ulang), Back to Home |
| **S-11 Kebijakan Privasi** | Penjelasan data yang diproses (foto, kamera, preferensi, favorit, statistik), kontrol pengguna, disclaimer |
| **S-12 Panel Admin** | Login, ambang batas, bobot, status katalog, analytics funnel |
| **S-13 Katalog Hairstyle** | Semua **50 gaya rambut** dengan ilustrasi, pencarian/filter per acara (Daily, Work, Party, Wedding, Dinner), serta label **"Cocok dengan outfit"**, **"Cocok dengan makeup"**, acara, jenis & panjang rambut, dan preferensi gaya untuk setiap gaya. Klik kartu/gambar untuk membuka Hairstyle Details (yang juga menampilkan bagian "Cocok untuk"). |

> **Logo & brand:** header, hero, dan footer memakai logo **Dyson** (`assets/dyson-logo.png`, 523×200 px, latar transparan) yang diproses dari berkas `logo.png` milik pengguna (dipotong ke area konten lalu di-resize). Teks tagline lama *AI-Based Hairstyle Recommendation* sudah dihapus; nama aplikasi tampil sebagai logo Dyson + **AI StyleMatch**. Di footer berlatar navy, logo di-invert menjadi putih lewat CSS.

### 50 Hairstyle di Katalog (40 wanita + 10 pria)

**18 gaya lama:** Bob Cut, Pixie Cut, Lob, Layered Hair, Straight Hair, Wavy Hair, Ponytail, High Ponytail, Low Ponytail, Bun, Messy Bun, Top Knot, French Braid, Fishtail Braid, Braided Pigtails, Half-Up Half-Down, Space Buns, Bangs.

**22 gaya wanita (dari 3 lembar referensi pengguna: 2026 Viral Hairstyle Ideas, Top 10 Hairstyles, 20 Peinados para cabello corto lacio; foto tile utuh di-upscale 4× Real-ESRGAN lalu ditempatkan di kanvas 300×300 berlatar blur agar tidak terpotong):** Soft Curtain Bangs, Long Layered Waves, Glass Hair Straight, Korean Low Ponytail, Messy Luxury Bun, Half-Up Claw Clip, Butterfly Haircut, Face Framing Layers, Loose Curls, Silk Ribbon Ponytail, Natural Black Glossy Hair, Minimal Rich-Girl Hairstyle, Soft Curls, Braided Style, Beach Waves, Side Braid, Volume Open Hair, Natural Straight, Claw Clip, Short Side Braid, Soft Waves, Wet Look Bob.

**10 gaya pria (paling beragam dari lembar 30 Men Hairstyle Ideas; foto tile utuh di-upscale 4× Real-ESRGAN lalu ditempatkan di kanvas 300×300 berlatar blur):** Buzz Cut, Textured Crop, Edgar Cut, Quiff, Slick Back, Curly Top Fade, Man Bun, Mullet, Middle Part, Long Layers.

Setiap gaya memiliki: **foto referensi** (`assets/hairstyles/<id>.jpg`, 300×300) yang tampil di kartu rekomendasi, halaman detail, tutorial, favorit, dan katalog; deskripsi, perkiraan kesulitan & durasi, tag kecocokan outfit (9 gaya berpakaian), tag kecocokan makeup (Natural, Soft Glam, Bold, Editorial), jenis & panjang rambut, acara, preferensi gaya, produk Dyson, aksesori, langkah styling, dan tips. Label "Cocok dengan outfit / makeup" di katalog adalah panduan suasana gaya; untuk foto pengguna, rekomendasi tetap dihitung oleh mesin skoring dari hasil analisis foto.

> **Background hero Homepage:** `assets/hero-bg.jpg` dibuat dari foto kampanye Dyson Corrale (model, pose, dan latar yang sama dengan gambar yang diberikan pengguna) lalu diperluas latarnya menjadi banner 1920×700. Ingin memakai file banner asli persis seperti yang Anda kirim? Cukup timpa `assets/hero-bg.jpg` dengan file tersebut (disarankan rasio lebar ± 1920×700); tidak perlu mengubah kode.
>
> **Kredit & lisensi gambar:** foto referensi hairstyle wanita berasal dari infografis "Popular Hairstyle Names for Women" / artikel *Types of Hairstyles for Women* di **vocabineer.com** (18 foto) serta 3 lembar referensi pengguna (22 foto); foto hairstyle pria berasal dari lembar referensi pengguna "30 Men's Hairstyle Ideas" (10 foto terpilih). Kredit tercantum di footer dan catatan katalog. Untuk peluncuran komersial, ganti file di `assets/hairstyles/` dengan foto berlisensi sendiri—cukup timpa file dengan nama yang sama; `art.js` otomatis memakai foto tersebut (dan tetap punya ilustrasi SVG cadangan bila file tidak ada).

Percabangan yang ditangani: foto tidak valid (BR-01), foto kurang jelas (BR-02), preferensi belum lengkap (BR-03), wajah/objek tidak terdeteksi (BR-04, sebagai peringatan + koreksi manual), AI gagal (BR-05), tidak ada yang cocok seluruh preferensi (BR-06), katalog tidak mencukupi (BR-07), `localStorage` tidak tersedia (FR-94).

### Kamera (Ambil Foto)

- Di layar **Upload Your Photo**, setiap slot foto memiliki dua tombol: **Unggah Foto** dan **Ambil Foto dengan Kamera**. Dropzone tetap bisa diklik / menerima drag & drop untuk mengunggah berkas.
- Menekan **Ambil Foto dengan Kamera** membuka modal kamera: pratinjau langsung (`getUserMedia`), bingkai panduan (oval untuk wajah/makeup, persegi untuk outfit), tombol jepret, **Ganti kamera** (muncul otomatis bila perangkat punya lebih dari satu kamera), **Batal**, dan **Esc** untuk menutup.
- Kamera depan ditampilkan & disimpan dalam mode cermin (mirror) agar sama dengan yang dilihat pengguna; kamera belakang tidak.
- Hasil jepretan (JPEG, sisi terpanjang maks. 1280 px) masuk ke pipeline yang sama dengan foto unggahan: validasi → deteksi kualitas → pratinjau → analisis AI. Kartu foto diberi badge **"Diambil dari kamera"**. Batas resolusi untuk hasil kamera lebih longgar (sisi terpanjang ≥ 640 px dan sisi terpendek ≥ 240 px) karena resolusi mengikuti perangkat.
- **Izin & keamanan**: browser meminta izin kamera saat pertama kali dipakai. Stream dihentikan segera setelah foto diambil, modal ditutup, atau layar berpindah. Tidak ada perekaman video dan tidak ada data yang dikirim ke server.
- **Persyaratan**: browser modern dengan `navigator.mediaDevices.getUserMedia`. Kamera memerlukan *secure context* — jalankan lewat `http://localhost:8080` (lihat `serve.ps1`) atau HTTPS. Beberapa browser membatasi kamera bila halaman dibuka langsung dari `file://`; bila itu terjadi, tersedia pesan yang menjelaskan dan tombol **Unggah Foto** tetap berfungsi.
- **Penanganan error**: izin ditolak (`NotAllowedError`), kamera tidak ditemukan (`NotFoundError`), kamera dipakai aplikasi lain (`NotReadableError`), atau browser tidak mendukung → modal menampilkan pesan spesifik dengan tombol **Coba Lagi** dan **Tutup**, tanpa menggagalkan alur unggah.

### Validasi penutup rambut (hijab/kerudung/topi)

- **Tujuan:** foto yang memakai penutup rambut (hijab, kerudung, topi) tidak valid untuk analisis gaya rambut karena rambut asli tertutup kain.
- **Deteksi:** `Engine.detectHeadCover(img, ai)` (dipanggil dari `processFile` di `app.js`) memakai kotak wajah BlazeFace + heuristik piksel `headCoverHairLike`: mengukur proporsi kain non-kulit/non-rambut di **mahkota**, **sisi kiri/kanan wajah**, dan **bawah dagu** dibandingkan warna kain dominan. Aturan final (terkalibrasi pada 60 gambar: 50 foto katalog + 4 foto hijab + variasi): `covered = crownKeep ≥ 0,35 && max(sideLKeep, sideRKeep) ≥ 0,25 && (chinKeep ≥ 0,20 || sideMax ≥ 0,35)`. Tanpa `faceBox` → `covered: false` (tidak diperiksa).
- **Perilaku UI:** issue blocking `{ level: 'error', blocking: true, text: HEAD_COVER_MSG }` ditambahkan di `judgeQuality`; kartu foto bertanda **"Foto tidak valid"** (`badge-red`) dan pesan *"Foto tidak valid: terdeteksi penutup rambut (hijab/kerudung/topi). Rambut asli tertutup kain sehingga gaya rambut tidak dapat dianalisis — gunakan foto tanpa penutup rambut."*; tombol **Lihat Rekomendasi** dinonaktifkan, analisis otomatis/`scheduleAutoAnalysis` diblokir, halaman Analyzing menampilkan panel error *"Foto tidak valid — analisis dibatalkan"* dengan tombol **Ganti Foto**. Tersedia juga tombol override **"Bukan penutup rambut — lanjutkan dengan foto ini"** (`data-action="override-cover"`, menghapus issue blocking untuk slot itu).
- **Keterbatasan yang diketahui:** hijab hitam polos (netral gelap) bisa lolos karena menyerupai rambut hitam; rambut putih/kerudung tipis bisa *false positive*; foto tanpa wajah tidak diperiksa. Karena itu override manual disediakan.

### Virtual Try-On — "Try On: Coba di Foto Saya" (pratinjau lokal tanpa API key + AI generatif opsional)

- **Apa ini:** mengubah **hanya rambut** pada foto pengguna menjadi hairstyle dari katalog yang **sesuai gender & panjang rambut** pengguna, tanpa mengubah wajah, struktur wajah, tekstur kulit, ekspresi, makeup, kacamata/aksesori, pakaian, pose, pencahayaan, maupun latar.
- **Hasil akhir otomatis (tanpa klik tambahan, tanpa wajib API key):** begitu foto unggahan nyata selesai dianalisis dan rekomendasi tampil, `maybeAutoTryon()` di `app.js` membuka modal **Hasil Akhir** untuk rekomendasi teratas lalu **langsung menyusun hasil**:
  - **Proxy AI server (opsional, agar pengguna tidak perlu API key):** `serve.ps1` dan `server.js` menyediakan `GET /api/tryon/status` dan `POST /api/tryon/generate`. API key disimpan di server lewat env `GEMINI_API_KEY` (atau `OPENROUTER_API_KEY` bila `TRYON_PROVIDER=openrouter`) atau file `site/.tryon-key.json` (contoh: `site/.tryon-key.example.json`, sudah di-.gitignore). Bila tersedia, browser menampilkan "Server AI aktif" dan tombol **Edit Rambut Sekarang** / try-on otomatis langsung memanggil proxy (`TryOn.generateProxy`) dengan foto pengguna + referensi hairstyle + prompt; API key tidak pernah dikirim ke browser. Dukungan proxy: Gemini (default, model `gemini-2.5-flash-image`, fallback `-preview`) dan OpenRouter; OpenAI tetap lewat API key pengguna sendiri.
- **Tanpa API key & tanpa server AI → pratinjau lokal 2D dinonaktifkan di UI (v2.6)** karena hasilnya tidak realistis; modal menampilkan gerbang API key + pengaturan terbuka + tombol *Salin Prompt & Buka Gemini* (tidak ada hasil lokal, 0 panggilan API) dan try-on otomatis tidak dijalankan. Riwayat implementasi kompositor: **pratinjau lokal di browser** (`TryOn.localPreview`, `openTryOn` memanggil `tryon-local`): kompositor kanvas 2D memindahkan rambut dari foto referensi gaya (`assets/hairstyles/<id>.jpg`) ke foto pengguna. Langkah: BlazeFace mendeteksi wajah pengguna & referensi; jangkar = pusat oval wajah (bukan titik mata) sehingga garis rambut/dahi referensi jatuh tepat di oval wajah pengguna; skala gabungan tinggi kotak wajah + jarak mata; rotasi dari garis mata; foto referensi **dicerminkan otomatis** bila arah hadap (yaw landmark hidung) berlawanan dengan pengguna; grid 260 px; masker latar diekstrak via flood fill kontinuitas warna dari tepi gambar (tahan latar bergradasi/bayangan), masker rambut referensi via flood fill dari mahkota dengan perlindungan oval wajah (`rx=0,43fw, ry=0,48fh`), kulit (`skinRef`, `neckRef`), latar, amplop kepala atas, dan batas lebar/panjang `LEN_EXTENT` (short 0,12 / medium 0,9 / long 1,85 / user 2,5 × tinggi wajah); warna rambut referensi di sekitar tepi masker **diperluas dengan warna rambut terdekat** (BFS) agar sampling bilinear tidak menarik warna latar → tanpa halo; warna rambut dicocokkan ke rambut pengguna dengan campuran gain multiplikatif + shift aditif; rambut lama yang tidak tertutup dihapus dengan penyebaran warna latar BFS dari tepi area hapus + **difusi 48 pass**; **perlindungan wajah berlapis** (`protectAt`): inti wajah (mata, alis, hidung, mulut, dagu) & seluruh kulit wajah di dalam oval tidak diubah sama sekali, tepi rambut lama di sekitar wajah di-feather lembut; hasil **PNG lossless** maks. 768 px (`~0,6–2 dtk`), mengembalikan `format:'png'`, `facePreserved:true`, `modified`. Info di panel: *"Pratinjau lokal · tanpa API key · … dtk · dibuat di browser Anda"*; tidak ada foto yang dikirim ke mana pun. **Saat hasil siap, modal beralih ke mode hasil saja: hanya gambar hasil (+ tombol Unduh & tutup), tanpa teks prompt/pengaturan.** Keterbatasan: hasil tetap **simulasi pemindahan rambut** (bukan fotorealistis); pose berbeda jauh (mis. profil vs frontal) dan rambut yang sangat bervolume dapat tampak kurang menyatu; untuk hasil AI fotorealistis, gunakan API key.
  - **Dengan API key tersimpan** dan opsi **ubah rambut otomatis** aktif (checkbox `#tryonAuto`, default aktif): AI editor gambar langsung dipanggil lewat `tryon-generate` tanpa klik; hasil muncul di panel *Hasil* dengan info "Otomatis · Selesai dalam …" (PNG, 10–30 dtk). Mode otomatis dapat dimatikan sehingga pengguna menekan **Edit Rambut Sekarang** sendiri.
  - Mode demo (`?demo=results`) dan foto tanpa data unggahan nyata tidak memicu try-on. `lastAutoTryonSig` mencegah modal terbuka ulang untuk rekomendasi yang sama.
- **Tombol utama di modal:** tanpa API key → **Tampilkan Pratinjau Lokal / Buat Ulang Pratinjau Lokal** (menyusun ulang pratinjau); dengan API key → **Edit Rambut Sekarang / Edit Ulang** (AI generatif). Opsi pengaturan API key (`<details id="tryonSettings">`) default tertutup dan dapat dibuka bila pengguna ingin memakai AI generatif.
- **Cara membuka manual:** tombol **Try On — Coba di Foto Saya** ada di setiap kartu halaman rekomendasi dan di halaman Hairstyle Details. Modal menampilkan panel **Foto Anda** (diambil dari foto yang sudah diunggah: `uploads.combined` → `uploads.makeup` → `uploads.outfit`), panel **Hasil**, info **Profil** (Pria/Wanita · panjang rambut yang dipertahankan), dan **chip 3 rekomendasi** (`#1`, `#2`, `#3`) untuk mengganti gaya lalu mengedit ulang otomatis.
- **Aturan gender & panjang ketat:** `openTryOn` menolak hairstyle lawan jenis (mengalihkan ke rekomendasi sejenis / toast). Pengguna pria hanya bisa mencoba hairstyle pria (tidak pernah berubah menjadi rambut wanita); panjang rambut long/short/medium dipertahankan. Bila profil salah deteksi, koreksi di kartu *Profil Rambut Terdeteksi Otomatis*.
- **Prompt:** `js/tryon.js` menyusun prompt dari template tetap ditambah klausa gender + panjang di akhir:
  > `Edit only the hairstyle of the person in the input photo to [Gaya — deskripsi visual Inggris]. Keep the person's exact facial identity, facial structure, skin texture, expression, makeup, eyeglasses or accessories, clothing, pose, lighting, and background completely unchanged. Ensure natural hairline blending, realistic hair strands, soft shadows on the forehead and neck, and photorealistic studio quality.` + `GENDER_CLAUSE` + `LENGTH_CLAUSE`
  - `GENDER_CLAUSE.male` = *"The person is a man: use a men's haircut only and never a women's hairstyle."*; `GENDER_CLAUSE.female` = *"The person is a woman: use a women's hairstyle only and never a men's haircut."*
  - `LENGTH_CLAUSE.short/medium/long` = *"Keep the hair short/medium/long — …; the final hair length must remain short/medium/long."* (medium: *"do not make it very short or very long"*); `LENGTH_CLAUSE.unknown` = *"Preserve the person's current hair length — never turn long hair into short hair or short hair into long hair."* (dipakai bila panjang belum/tidak terdeteksi).
  Deskripsi visual Inggris untuk **50 gaya** tersimpan di `HAIR_EN` (`tryon.js`). Prompt ditampilkan di textarea dan dapat disalin.
- **Penyedia AI (pilih salah satu, API key milik pengguna sendiri):**
  | Provider | Model | Endpoint |
  |---|---|---|
  | Google Gemini | `gemini-2.5-flash-image` (fallback `gemini-2.5-flash-image-preview`) | `POST https://generativelanguage.googleapis.com/v1beta/models/<model>:generateContent` (header `x-goog-api-key`, gambar base64 di `inline_data`) |
  | OpenAI | `gpt-image-1` | `POST https://api.openai.com/v1/images/edits` (multipart: `model`, `prompt`, `image`) |
  | OpenRouter | `google/gemini-2.5-flash-image` | `POST https://openrouter.ai/api/v1/chat/completions` (`modalities: ["image","text"]`, `messages` berisi teks + `image_url` data URL) |
- **API key & opsi auto:** disimpan di `localStorage` browser (`dyson_stylematch_tryon_v1`, per provider + field `auto`; kolom bertipe `password`) dan **tidak pernah dikirim ke server aplikasi** — browser memanggil langsung API penyedia pilihan pengguna saat try-on otomatis berjalan setelah upload atau saat menekan **Edit Rambut Sekarang**. Menyimpan provider/key tanpa field `auto` mempertahankan nilai `auto` yang ada. Mengosongkan kolom API key menghapusnya dari penyimpanan.
- **AI generatif memakai gambar referensi hairstyle:** saat `tryon-generate` dijalankan, `TryOn.generate` menerima `referenceUrl` (`assets/hairstyles/<id>.jpg`); foto pengguna + foto referensi + prompt (template + `GENDER_CLAUSE` + `LENGTH_CLAUSE` + `REFERENCE_CLAUSE/*Use the second image only for the hairstyle ... never copy the second person's face ...*/`) dikirim ke provider (Gemini: dua `inline_data`; OpenRouter: dua `image_url`; OpenAI: dua `image[]`). AI menyalin potongan/gaya rambut dari gambar rekomendasi, sedangkan wajah, kulit, ekspresi, pakaian, pose, dan latar pengguna dipertahankan.
- **Tampilan hasil akhir:** begitu hasil siap (lokal maupun AI, tanpa error), modal otomatis beralih ke **mode hasil saja** (`.tryon-dialog.result-only`): hanya gambar hasil yang tampil + tombol **Unduh** dan tombol tutup; teks prompt, pengaturan API key, chip gaya, info, dan catatan disembunyikan.
- **Tanpa API key:** hasil akhir langsung jadi sebagai **pratinjau lokal** (lihat di atas). Tombol **Salin Prompt** dan **Salin Prompt & Buka Gemini** tetap tersedia sebagai opsi manual sekunder bila ingin mengedit sendiri fotonya di Gemini/ChatGPT memakai prompt tersebut.
- **Hasil:** tampil di panel *Hasil* beserta metode/model & waktu proses, dapat diunduh (**Unduh Hasil**: PNG `-lokal.png` lossless untuk pratinjau lokal, PNG untuk AI generatif); hasil hanya disimpan di memori sesi (tidak di `localStorage`).
- **Galat API:** 400/401/403/404/429/5xx dipetakan menjadi pesan berbahasa Indonesia (mis. "API key Gemini tidak valid atau sudah kedaluwarsa…", "Kuota/rate limit … habis…", "Server … sedang bermasalah"). Hasil sebelumnya tetap tampil bila permintaan berikutnya gagal.
- **Privasi:** tanpa API key, pratinjau lokal 100% di browser — tidak ada foto yang dikirim ke mana pun. Dengan API key milik pengguna, foto dikirim ke penyedia AI yang ia pilih saat try-on otomatis setelah upload (opsi otomatis aktif) atau saat menekan **Edit Rambut Sekarang**. Hal ini dijelaskan di halaman Kebijakan Privasi.
- **Pengujian:** tes unit (prompt 50 gaya, klausa gender/panjang, 50 deskripsi Inggris, susunan prompt, pemetaan galat API, pengaturan `auto`, `localPreview` dengan gambar sintetis + verifikasi piksel inti wajah identik dengan foto asli + error `no-photo`/`no-ref`/`hair-not-detected`/`no-face-user`) + tes e2e (19a–19m termasuk pratinjau lokal tanpa API key, 30g, 38b–38e, 49–49f termasuk try-on otomatis AI dengan stub `window.TryOn._fetch`) + tes AI nyata (pratinjau lokal otomatis dengan BlazeFace sungguhan); **API key nyata belum diuji** karena tidak tersedia saat pengembangan.

## Struktur Folder

```
site/
├─ index.html            Kerangka halaman (header, footer, toast, script)
├─ css/styles.css        Seluruh gaya (mobile-first, responsif, aksesibel)
├─ assets/
│  ├─ hero-bg.jpg        Background hero Homepage (1920×700) — foto kampanye Dyson Corrale
  ├─ hairstyles/        Foto referensi 50 hairstyle (40 wanita: 18 dari vocabineer.com + 22 dari 3 lembar referensi; 10 pria dari lembar 30 Men Hairstyle Ideas; <id>.jpg, 300×300)
├─ vendor/               Library & model AI yang di-host lokal (tanpa CDN):
│  ├─ tf.min.js          TensorFlow.js 4.20 (1,4 MB)
│  ├─ blazeface.min.js, imagenet_classes.js
│  └─ models/mobilenet/  MobileNet v1 α0.25 Layers (model.json + 55 shard, 1,8 MB)
│     models/blazeface/  BlazeFace Graph (model.json + 1 shard, 0,45 MB)
├─ server.js             Server statis Node.js (opsional; dipakai serve.ps1 bila Node tersedia)
├─ js/
│  ├─ catalog.js         50 hairstyle (40 wanita + 10 pria), 4 produk Dyson, 13 aksesori, label, bobot default
│  ├─ art.js             Pemetaan foto hairstyle (hairURI) + ilustrasi SVG cadangan & produk
│  ├─ engine.js          Analisis piksel (warna, makeup) + deteksi penutup rambut + mesin rekomendasi
│  ├─ ai.js              Model AI: TensorFlow.js MobileNet (gaya pakaian) + BlazeFace (deteksi wajah)
│  ├─ tryon.js           Virtual Try-On: kompositor pratinjau lokal (tanpa API key) + prompt builder 50 gaya + klien API Gemini/OpenAI/OpenRouter (BYO API key)
│  └─ app.js             Router hash, state, view, kamera, favorit, admin, analytics, modal Virtual Try-On
└─ tests/
   ├─ engine.test.html   230 pemeriksaan unit (katalog, ilustrasi, warna, analisis, 17 gaya makeup, 21 gaya outfit + 21 potongan, rekomendasi, preferensi kosong, sinyal AI, deteksi profil & panjang rambut sintetis, validasi penutup rambut sintetis, pratinjau lokal try-on + error, prompt + klausa gender/panjang & galat API try-on, pengaturan auto)
   ├─ run-tests.ps1      Jalankan tes mesin di Chrome headless
   ├─ e2e.js             111 pemeriksaan alur end-to-end (klik nyata di DOM, katalog, analisis otomatis, hero, tanpa pemilih gender, koreksi profil, Virtual Try-On pratinjau lokal tanpa API key + AI dengan stub, try-on otomatis tanpa klik)
   ├─ e2e-camera.js      23 pemeriksaan alur kamera (dengan kamera palsu Chrome)
   ├─ e2e-ai.js          21 pemeriksaan alur AI dengan model TensorFlow.js nyata (via http://localhost; termasuk auto-deteksi pengguna pria dari foto buzz-cut.jpg + pratinjau lokal nyata)
   ├─ ai-eval.html       Evaluasi model AI pada 50 foto referensi + kontrol negatif
   ├─ cdp-run.ps1        Runner Chrome DevTools Protocol
   ├─ run-e2e.ps1, run-e2e-camera.ps1, run-e2e-ai.ps1
   └─ (semua suite dijalankan headless; lihat bagian Pengujian)
```

## Fitur AI (TensorFlow.js — berjalan di browser)

Fitur AI **benar-benar berjalan** (bukan simulasi): library dan model di-host lokal di `vendor/` sehingga inferensi berlangsung di browser tanpa mengirim foto ke server.

| Komponen | Jenis | Fungsi dalam aplikasi |
|---|---|---|
| **Deteksi profil rambut otomatis** (gender + panjang) | BlazeFace (kotak wajah) + MobileNet (label pakaian/aksesori) + heuristik piksel | `Engine.detectHairProfile` & `Engine.estimateHairLength`: gender dari skor riasan yang tahan noise (rona hangat foto, kemerahan/kilap bibir, shimmer, smoky eye), nuansa pink, dan sinyal lemah MobileNet; panjang rambut dari pita samping wajah (apakah rambut menggantung hingga dagu/leher, `sideFrac`/`tLast`) lalu fallback ekstensi piksel. Hasil: `gender` (Pria/Wanita + keyakinan + sumber), `hairLength` (Short/Medium/Long + keyakinan), sinyal yang terbaca; tanpa `faceBox` panjang dibiarkan kosong. Dipakai **ketat** untuk rekomendasi & prompt try-on dan dapat dikoreksi manual di kartu *Profil Rambut Terdeteksi Otomatis*. Kalibrasi 29 foto referensi: gender 28/29 benar. |
| **BlazeFace** | CNN detektor wajah (TensorFlow.js Graph Model, 128×128) | Menghitung wajah pada foto; untuk mode Makeup/Complete Look, 0 wajah → peringatan kualitas + keyakinan makeup diturunkan (≤ 0,66); kotak wajah menjadi acuan deteksi panjang rambut. Juga dipakai sebagai kontrol negatif pada evaluasi. |
| **MobileNet v1 α0,25** | CNN klasifikasi 1.000 kelas ImageNet (Layers Model, input 224×224) | Menghasilkan Top-8 label per foto; **36 kelas pakaian/aksesori** dipetakan ke 9 gaya berpakaian katalog (mis. `suit`→formal, `jersey`→casual/sporty, `gown`→elegant/glam, `kimono`→bohemian, `trench coat`→formal/elegant). Bila label pakaian muncul di **3 peringkat teratas**, gaya outfit diambil dari prediksi model; jika tidak, sistem memakai heuristik piksel dan menuliskannya di UI. |
| **Analisis outfit 21 gaya + 21 potongan** | 13 fitur warna outfit (kecerahan, saturasi, kontras, variasi warna, netral, gelap, terang, hangat, dingin, earthy, pastel, pink, denim) + suara label pakaian MobileNet (35%) | Gaya outfit dari **21 gaya** (Clean Girl, Old Money, Stockholm, City Girl, Soft Casual, Rich Girl, Preppy, Romantic Minimal, Coquette, Cottage Girl, Dreamy Dress, Vintage, Y2K, Streetwear, Urban Edge, Sporty Luxe, Baggy, Casual Cool, Gothic, Baddie, Cowgirl) + 3 kandidat + keyakinan. **21 jenis potongan outfit** (Wide Leg Pants, Loose Fit Pants, Flare Pants, Bootcut Pants, Low Rise Pants, High Waist Flare, Bootcut Jeans, Shorts (Mini), Palazzo Pants, Wide Leg Jeans, Flare Jeans, Straight Leg Jeans, Biker Shorts, Hot Pants, Cargo Pants, Pleated Midi Skirt, Mini Skirt, Maxi Skirt, Mini Dress, Midi Dress, Maxi Dress) dapat dipilih/dikonfirmasi pengguna dan memberi **bonus +8 poin** untuk hairstyle yang cocok. Semua dapat dikoreksi manual. |
| **Analisis outfit pria 8 gaya** (hanya gender Pria) | 13 fitur warna outfit + suara label pakaian pria MobileNet (35%) | Taksonomi terpisah dari 21 gaya wanita: **Streetwear Pria, Smart Casual, Formal / Old Money, Casual Minimal, Sporty / Active, Urban / Edgy, Baggy / Relaxed, Vintage / Retro** (label `outfitStyleMale`). Semua hairstyle pria hanya memakai tag outfit pria (`m-*`) dan hook alasan pria, sehingga outfit pria dicocokkan lebih sensitif tanpa teks gaya wanita. |
| **Analisis makeup 17 gaya** | Ekstraksi 11 fitur per area wajah (kotak wajah & landmark dari BlazeFace) + pencocokan profil | Fitur: `lipRed`, `lipSat`, `lipLight`, `gloss`, `smoke` (smoky eye), `shimmer`, `blush`, `warmth`, `brow`, `brightness`, `contrast`. Dicocokkan ke **17 gaya**: Natural, Clean Girl, Korean, Douyin, Igari, Coquette, Doll, Gyaru, Y2K, Latte, Vanilla, Soft, Downtown, Grunge, Latina, Baddie, Dark Feminine → gaya terpilih + 3 kandidat + keyakinan; aturan dominasi bibir (bibir merah pekat tidak akan disebut “natural”). Setiap gaya dipetakan ke hairstyle yang cocok di katalog. |
| **Computer vision klasik (canvas)** | Kuantisasi warna | 3–5 warna dominan + palet (netral, hangat, dingin, bold, earthy). |
| **Mesin aturan berskor** | Rule-based scoring | Bobot 6 faktor per jenis analisis → 3 gaya teratas; ambang 60% → *Alternatif Terdekat*. |

- **Transparansi**: halaman *Perbaiki hasil analisis AI* menampilkan baris **Model AI** (jumlah wajah BlazeFace, Top-3 label MobileNet, sinyal gaya, waktu inferensi), **ciri outfit terdeteksi** (5 chip: terang/saturasi/kontras, netral/gelap/terang, hangat/dingin, earthy/pastel/pink, denim/keragaman) + 3 kandidat gaya outfit + dropdown **21 gaya outfit** & **21 potongan outfit**, **ciri makeup terdeteksi** (8 chip: bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan/kontras), 3 kandidat gaya makeup, dan dropdown **17 gaya makeup** yang dapat dikoreksi manual.
- **Backend otomatis**: browser pengguna memakai WebGL; Chrome headless / renderer software (SwiftShader) terdeteksi dan otomatis memakai backend CPU agar stabil.
- **Fallback**: bila model gagal dimuat (mis. situs dibuka lewat `file://` karena `fetch` lokal dibatasi browser), aplikasi memakai heuristik piksel cadangan dan menampilkan pemberitahuan — alur tetap berjalan.
- **Menjalankan dengan AI penuh**: jalankan `serve.ps1` lalu buka `http://localhost:8080` (lihat bagian Cara Menjalankan).
- **Evaluasi model** (`tests/ai-eval.html`, 50 foto referensi + kontrol negatif): wajah terdeteksi **47/50 (94%)**, kontrol negatif **0 wajah**, rata-rata inferensi **702 ms** (maks. 833 ms, CPU); klasifikasi 17 gaya makeup: profil ideal **17/17** benar, noise fitur ±0,08 → **99%** (673/680); klasifikasi 21 gaya outfit: profil ideal **21/21** benar, noise ±0,08 → **97,7%** (821/840) dan ±0,10 → **95,8%**; 50 foto referensi terklasifikasi ke 10 gaya makeup & 11 gaya outfit berbeda (38/50 foto memakai suara label pakaian MobileNet, 11/50 profil warna saja); hasil lengkap: `uas/lampiran/Hasil_Evaluasi_AI.md`.
- **Keterbatasan**: MobileNet α0,25 adalah model umum ImageNet dengan probabilitas tersebar (Top-1 < 1%); untuk akurasi gaya outfit yang lebih tinggi diperlukan *fine-tuning* model khusus pakaian. Kontrak produksi: ganti `Engine.analyzeOutfit`/`Engine.analyzeMakeup` atau `AI.analyze` dengan API computer-vision backend.

**Rekomendasi** (`Engine.recommend`) mengikuti PRD Bab 8: bobot per jenis analisis (Outfit 40% outfit; Makeup 40% makeup; Complete 25% + 25%; hair type, hair length, occasion, style preference), filter kelayakan hair type serta **aturan panjang rambut ketat** (bila Hair Length dipilih—Short/Medium/Long—hanya hairstyle dengan tag panjang tersebut yang boleh tampil, termasuk di mode Alternatif Terdekat; bila kosong semua panjang boleh), serta **aturan gender ketat** (gender dibaca otomatis dari profil foto—tanpa pemilih Wanita/Pria—dan hanya hairstyle dengan gender tersebut yang boleh tampil, termasuk di mode Alternatif Terdekat; pria & wanita tidak pernah dicampur; profil dapat dikoreksi manual). Khusus pengguna pria, tag makeup hairstyle pria dikosongkan sehingga faktor makeup diabaikan: mode Match My Makeup tidak tersedia untuk pengguna pria (diarahkan memilih mode lain), sedangkan Match My Outfit dan Match My Complete Look tetap berjalan tanpa alasan makeup. Skor 0-100, ambang batas 60% (dapat diubah), tiga teratas, dan mode **Alternatif Terdekat** ketika kandidat layak < 3 atau skor tertinggi < ambang batas. Karena preferensi bersifat opsional, faktor yang tidak diisi (mis. occasion belum dipilih) diberi **skor netral 0,6**—tidak mengeliminasi gaya dan tidak mengarang alasan yang tidak sesuai.

## Privasi

- Foto **tidak pernah diunggah ke server aplikasi**; diproses di memori browser (termasuk inferensi model AI TensorFlow.js) dan hilang saat halaman ditutup.
- Favorit (`dyson_stylematch_favorites_v1`) hanya menyimpan id, nama, path gambar referensi (`assets/hairstyles/<id>.jpg`), produk Dyson, dan panduan styling — tanpa foto pengguna.
- Event analytics (`dyson_stylematch_events_v1`) hanya berisi nama event, waktu, dan props ringan (mis. id hairstyle).
- Preferensi & hasil analisis disimpan sementara di `sessionStorage`.
- **Pengecualian yang transparan — Virtual Try-On:** bila pengguna mengisi API key sendiri, foto & prompt dikirim langsung dari browser ke penyedia AI yang dipilih (Google Gemini / OpenAI / OpenRouter) saat try-on otomatis setelah upload (opsi otomatis aktif, default) atau saat menekan **Edit Rambut Sekarang**; hasil hanya di memori sesi. Tanpa API key tidak ada data yang dikirim (modal menampilkan form pengaturan). Mode otomatis dapat dimatikan lewat checkbox di modal. API key disimpan di `localStorage` (`dyson_stylematch_tryon_v1`) hanya di browser pengguna.

## Pengujian

```powershell
cd site
powershell -ExecutionPolicy Bypass -File tests\run-tests.ps1        # 230 tes mesin/UI/try-on -> "HASIL: 230 lulus, 0 gagal"
powershell -ExecutionPolicy Bypass -File tests\run-e2e.ps1          # 111 tes alur (try-on lokal & AI, koreksi profil) -> "failed": 0
powershell -ExecutionPolicy Bypass -File tests\run-e2e-camera.ps1   # 23 tes kamera -> "failed": 0
# terminal lain: powershell -ExecutionPolicy Bypass -File serve.ps1   (server di http://localhost:8080)
powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1       # 21 tes AI (termasuk foto pria nyata + pratinjau lokal nyata) -> "failed": 0
# evaluasi model AI: buka http://localhost:8080/tests/ai-eval.html
```

Total **385 pemeriksaan otomatis lulus** (230 unit, 111 e2e, 23 kamera, 21 AI). Tes membutuhkan Chrome atau Edge terpasang (dijalankan headless). Tes kamera memakai flag Chrome `--use-fake-device-for-media-stream --use-fake-ui-for-media-stream` sehingga tidak memerlukan webcam sungguhan. Tes `e2e.js` dan `e2e-camera.js` berjalan dari `file://` (model AI tidak dimuat → fallback heuristik; di `e2e.js` kompositor `TryOn.localPreview` di-stub untuk membuktikan alur UI tanpa model); `run-e2e-ai.ps1` membutuhkan server lokal di `http://localhost:8080` agar model TensorFlow.js dimuat dan menguji pratinjau lokal nyata. Tes jalur AI Virtual Try-On memakai stub `window.TryOn._fetch` sehingga tidak memerlukan API key nyata dan tidak memanggil jaringan.

## Catatan & Keterbatasan

- Bahasa antarmuka: Indonesia dengan istilah alur sesuai PRD (Get Started, View Details, Save Style, dst.).
- Tautan produk Dyson mengarah ke `https://www.dyson.co.id/` (ganti `productUrl` di `catalog.js` dengan URL halaman produk resmi bila tersedia).
- Ikon produk Dyson adalah ilustrasi vektor generik, bukan foto produk resmi. Foto referensi hairstyle wanita berasal dari vocabineer.com dan 3 lembar referensi pengguna; foto hairstyle pria (10 gaya terpilih) berasal dari lembar 30 Men Hairstyle Ideas (lihat bagian Kredit & lisensi gambar).
- Checkout dan akun pengguna tidak termasuk (di luar lingkup MVP sesuai PRD). Virtual Try-On tanpa API key memakai pratinjau lokal (simulasi komposisi rambut, bukan fotorealistis); hasil AI generatif fotorealistis bersifat opsional dengan API key milik pengguna sendiri (BYO API key) — tanpa server perantara, tanpa biaya dari sisi aplikasi; panggilan API nyata belum diuji karena tidak ada API key saat pengembangan.
- Validasi penutup rambut memakai heuristik piksel (bukan model klasifikasi khusus): hijab hitam polos bisa lolos, rambut putih/kerudung tipis bisa *false positive*, dan foto tanpa wajah tidak diperiksa. Tombol override manual tersedia pada kartu foto.
- Panel admin adalah demo: autentikasi hanya di sisi klien dan datanya tersimpan di browser.
