## Informasi Dokumen

| Field | Detail |
|---|---|
| **Nama Produk** | Dyson AI StyleMatch |
| **Deskripsi** | Website berbasis Artificial Intelligence untuk rekomendasi gaya rambut berdasarkan outfit, makeup, dan preferensi rambut pengguna |
| **Versi Dokumen** | 3.0 |
| **Tanggal** | 24 Desember 2026 |
| **Perubahan v2.2** | Pemilih gender Wanita/Pria dihapus → gender & panjang rambut dideteksi otomatis dari foto (dengan koreksi manual); aturan gender & panjang rambut ketat di rekomendasi dan prompt Virtual Try-On; Virtual Try-On otomatis setelah foto dianalisis (tanpa klik tambahan) dan modal **Hasil Akhir** |
| **Perubahan v2.3** | **Pratinjau lokal Virtual Try-On tanpa API key** (kompositor kanvas di browser memindahkan rambut referensi ke foto pengguna; hasil akhir langsung jadi tanpa menyalin prompt ke Gemini; jalur AI generatif dengan API key tetap ada untuk hasil fotorealistis); **validasi penutup rambut** (hijab/kerudung/topi terdeteksi otomatis → foto tidak valid, analisis diblokir, tersedia override manual); keterbatasan terdokumentasi |
| **Perubahan v2.4** | **Penyempurnaan pratinjau lokal try-on (menyatu, presisi, wajah tidak berubah)**: jangkar ke pusat oval wajah + skala gabungan tinggi kotak wajah & jarak mata, foto referensi dicerminkan bila arah hadap berlawanan, flood fill latar kontinuitas warna, warna rambut referensi diperluas (tanpa halo), pencocokan warna gain + shift, difusi 48 pass, perlindungan wajah berlapis (piksel inti wajah & kulit wajah 100% identik dengan foto asli), keluaran PNG lossless; 194 unit + 84 e2e + 23 kamera + 19 AI = 320 tes lulus |
| **Perubahan v2.5** | **Try-on AI memakai gambar referensi hairstyle**: foto referensi gaya dikirim bersama foto pengguna ke AI editor gambar (Gemini: gambar kedua `inline_data`; OpenAI: dua `image[]`; OpenRouter: dua `image_url`) + `REFERENCE_CLAUSE` agar AI menyalin gaya rambut dari gambar rekomendasi dan tidak mengubah wajah pengguna; **modal hasil akhir hanya menampilkan gambar hasil** (tanpa teks prompt/pengaturan) saat hasil siap, dengan tombol Unduh & tutup; 320 tes lulus |
| **Perubahan v2.6** | **Pratinjau lokal 2D dinonaktifkan di UI** karena hasilnya tidak realistis: tanpa API key modal Try On menampilkan **gerbang API key** + pengaturan terbuka (tombol utama mengarahkan ke API key, 0 panggilan API, tidak ada hasil lokal); try-on otomatis hanya berjalan bila API key tersimpan; jalur AI generatif (foto pengguna + gambar referensi hairstyle + prompt) dan mode *Salin Prompt* manual tetap tersedia; modul `TryOn.localPreview` dipertahankan untuk pengujian unit; 320 tes lulus |
| **Perubahan v2.7** | **Proxy AI server (opsional, tanpa API key pengguna)**: `serve.ps1` & `server.js` menyediakan `GET /api/tryon/status` dan `POST /api/tryon/generate`; API key disimpan di server (env `GEMINI_API_KEY`/`OPENROUTER_API_KEY` atau `site/.tryon-key.json` yang di-.gitignore) dan tidak pernah dikirim ke browser; `TryOn.probeServer` + `TryOn.generateProxy` terintegrasi di UI (label "Server AI aktif", tombol Edit Rambut Sekarang & try-on otomatis berjalan tanpa API key pengguna); dukungan Gemini (default) & OpenRouter; 194 unit + 84 e2e + 23 kamera + 19 AI = 320 tes lulus |
| **Perubahan v2.8** | **Fitur Try On — Coba di Foto Saya dihapus** atas permintaan pengguna: tombol Try On di kartu rekomendasi & halaman detail, modal Hasil Akhir, try-on otomatis, `js/tryon.js`, serta endpoint proxy `/api/tryon/*` di `serve.ps1`/`server.js` dihapus; tes terkait dihapus (194 unit + 84 e2e + 23 kamera + 19 AI = 320 lulus). |
| **Perubahan v2.9** | **Validasi penutup rambut/hijab & wajah tertutup diperketat (termasuk hasil kamera)**: tombol override manual dihapus sehingga foto berhijab/penutup kepala tidak dapat dilanjutkan; foto tanpa wajah terdeteksi (BlazeFace 0 wajah, mis. niqab/penutup kepala penuh) pada mode Makeup/Complete Look ditandai blocking *foto tidak valid*; foto tidak valid menghapus rekomendasi/analisis yang tersisa dan tidak pernah memunculkan rekomendasi; 320 tes lulus |
| **Perubahan v3.0** | **Kamera real-time:** badge merah *Foto tidak valid* + bingkai merah + tombol jepret nonaktif saat terdeteksi hijab/penutup kepala/wajah tidak terlihat (tanpa rekomendasi); **katalog pria 7 foto model baru** (Clean Shave, Buzz Cut, Textured Crop, Quiff, Slick Back, Curly Top Fade, Middle Part; total 47 gaya = 40 wanita + 7 pria); **deteksi botak/rambut tipis pria** (`Engine.detectHairDensity`: bald/thin/normal + koreksi manual) dengan filter rekomendasi realistis (botak → Clean Shave + Buzz Cut; tipis → Clean Shave + Buzz Cut + Textured Crop); laporan & lampiran diperbarui lengkap; 194 unit + 84 e2e + 23 kamera + 19 AI = 320 tes lulus |
| **Status** | Untuk direview |
| **Pemilik Produk** | Product Manager |
| **Platform** | Website responsif (mobile-first) |
| **Bahasa** | Bahasa Indonesia (default), istilah antarmuka mengikuti alur sistem (Bahasa Inggris) |

---

## 1. Ringkasan Eksekutif

**Dyson AI StyleMatch** adalah website berbasis Artificial Intelligence yang membantu pengguna menemukan rekomendasi gaya rambut berdasarkan **outfit**, **makeup**, dan **karakteristik rambut** mereka.

Pengguna memilih jenis analisis (**Match My Outfit**, **Match My Makeup**, atau **Match My Complete Look**), mengunggah foto yang sesuai, dan secara opsional melengkapi preferensi rambut (hair type, hair length, occasion, style preference). Pengguna **tidak perlu memilih Wanita/Pria**: AI mendeteksi otomatis gender dan panjang rambut dari foto (dapat dikoreksi manual), lalu menganalisis elemen visual pada foto—warna dominan, gaya berpakaian, dan karakteristik makeup—dan memilih **tiga gaya rambut paling relevan** dari katalog beserta alasan kecocokannya. Aturan ketat berlaku: pengguna pria hanya menerima hairstyle pria (tidak pernah berubah menjadi rambut wanita), pengguna wanita hanya hairstyle wanita, dan rambut panjang tidak pernah diubah menjadi pendek (begitu pula sebaliknya). Setelah rekomendasi tampil, **hasil akhir langsung mengubah gaya rambut di foto pengguna** sesuai rekomendasi teratas melalui Virtual Try-On otomatis (bila API key tersimpan).

Setiap rekomendasi terhubung ke **produk Dyson** yang dapat digunakan untuk menghasilkan gaya tersebut, **aksesori** yang dibutuhkan, **langkah styling**, dan **tips**. Pengguna dapat menyimpan rekomendasi ke daftar favorit di browser tanpa membuat akun.

Dengan demikian, website ini berfungsi ganda: **alat bantu gaya** bagi pengguna sekaligus **kanal product discovery** yang memperkenalkan produk Dyson sesuai kebutuhan styling pengguna.

---

## 2. Latar Belakang & Permasalahan

### 2.1 Masalah Pengguna
- Pengguna bingung memilih gaya rambut yang selaras dengan outfit dan makeup yang akan dipakai.
- Rekomendasi gaya rambut di internet bersifat generik: tidak mempertimbangkan kombinasi outfit, makeup, jenis dan panjang rambut, acara, serta preferensi gaya pengguna.
- Pengguna tidak mengetahui **alat** yang dibutuhkan untuk mencapai gaya rambut tertentu dan **cara menatanya** sendiri di rumah.

### 2.2 Peluang Bisnis
- Produk Dyson (Airwrap, Supersonic, Corrale, Airstrait) dan aksesorinya memiliki fungsi spesifik yang cocok untuk gaya rambut tertentu.
- StyleMatch memetakan kebutuhan styling pengguna ke produk yang relevan secara kontekstual sehingga meningkatkan **engagement**, **product consideration**, dan **conversion** (klik ke halaman produk).

### 2.3 Tujuan Produk
Membangun website AI yang cepat, mudah digunakan, dan menyenangkan untuk:
1. Menganalisis foto outfit, makeup, atau keduanya secara otomatis.
2. Memberikan tiga rekomendasi hairstyle yang relevan beserta alasan kecocokannya.
3. Menghubungkan rekomendasi hairstyle dengan produk Dyson, aksesori, dan panduan styling.
4. Memungkinkan pengguna menyimpan favorit tanpa hambatan registrasi.

---

## 3. Tujuan & Metrik Keberhasilan

### 3.1 Product Goals
| Kode | Tujuan |
|---|---|
| G1 | Pengguna menyelesaikan alur dari Homepage hingga melihat 3 rekomendasi hairstyle dalam < 60 detik (di luar waktu baca). |
| G2 | Pengguna memahami alasan kecocokan setiap rekomendasi. |
| G3 | Pengguna dapat melihat produk Dyson, aksesori, dan panduan styling untuk hairstyle yang dipilih. |
| G4 | Pengguna dapat menyimpan hairstyle favorit tanpa membuat akun. |
| G5 | Pengguna dapat mengulang analisis dengan foto atau preferensi berbeda dengan mudah. |

### 3.2 Success Metrics (KPI)
| Metrik | Target (3 bulan pasca-launch) |
|---|---|
| Conversion rate Homepage → hasil rekomendasi tampil | ≥ 60% |
| Completion rate alur Get Started → Analyze My Style | ≥ 75% |
| Rata-rata waktu analisis (Analyze My Style → rekomendasi tampil) | ≤ 30 detik (P90) |
| Rasio pengguna yang membuka Hairstyle Details | ≥ 50% |
| Rasio pengguna yang membuka Dyson Styling Tutorial | ≥ 35% |
| CTR tombol View Dyson Product | ≥ 10% |
| Rasio pengguna yang menggunakan Save Style | ≥ 20% |
| Tingkat kepuasan rekomendasi ("Cocok") | ≥ 70% |
| Error rate pipeline AI (gagal analisis) | ≤ 2% |

---

## 4. Target Pengguna & Persona

| Persona | Deskripsi | Kebutuhan Utama |
|---|---|---|
| **Rina, 24 th — Karyawan kantor** | Suka mencoba outfit dan makeup untuk kerja. | Hairstyle rapi untuk occasion Work dengan makeup natural. |
| **Salsa, 21 th — Mahasiswa / content creator** | Sering membuat konten OOTD dan tutorial makeup. | Inspirasi gaya rambut tren yang serasi dengan tema outfit/konten. |
| **Maya, 30 th — Ibu rumah tangga** | Ingin tampil rapi dengan waktu terbatas. | Gaya rambut mudah (Natural/Casual) dengan panduan styling singkat. |
| **Andi, 27 th — Pria profesional** | Peduli penampilan, jarang memakai produk styling. | Rekomendasi gaya rambut pria yang cocok dengan outfit dan acara kerja. |
| **Dewi, 28 th — Calon pengantin** | Menyiapkan penampilan untuk acara Wedding. | Hairstyle Elegant/Glamorous yang cocok dengan outfit dan makeup acara. |

---

## 5. Ruang Lingkup

### 5.1 In Scope (MVP)
1. **Homepage** dengan penjelasan singkat, contoh rekomendasi hairstyle, dan tombol **Get Started**.
2. **Choose Your Style** — tiga jenis analisis: Match My Outfit, Match My Makeup, Match My Complete Look.
3. **Upload Your Photo** — unggah, pratinjau, validasi format/ukuran/kualitas, dan unggah ulang bila tidak sesuai.
4. **Personalize Your Hairstyle** — Hair Type, Hair Length, Occasion, Style Preference.
5. **AI Photo Analysis** — analisis elemen visual foto, pencocokan dengan informasi rambut, pemilihan 3 hairstyle, penyusunan alasan, serta koreksi manual hasil analisis AI.
6. **Hairstyle Recommendation** — 3 kartu rekomendasi dengan gambar, alasan, dan tombol **View Details**.
7. **Hairstyle Details** — nama, gambar referensi, deskripsi, alasan kecocokan, produk Dyson, dan tombol **View Styling Tutorial**.
8. **Dyson Styling Tutorial** — produk Dyson, aksesori, langkah styling, tips, dan tombol **View Dyson Product**.
9. **Save My Hairstyle** — daftar favorit yang disimpan di browser (localStorage), tanpa akun.
10. **Finish / Try Another Style / Back to Home**.
11. Panel admin untuk mengelola katalog hairstyle, tutorial, produk Dyson, dan bobot rekomendasi.
12. Analytics funnel untuk mengukur KPI.
13. **Virtual Try-On — "Try On: Coba di Foto Saya" (hasil akhir langsung jadi; pratinjau lokal tanpa API key + AI generatif opsional)** — mengubah hanya rambut pada foto pengguna menjadi hairstyle katalog. **Pratinjau lokal 2D (`TryOn.localPreview`) dinonaktifkan di UI (v2.6)** karena hasilnya tidak realistis; tanpa API key modal menampilkan gerbang API key + pengaturan + opsi *Salin Prompt*. Modul lokal tetap ada untuk pengujian. **Catatan historis tanpa API key:** `TryOn.localPreview` menyusun **pratinjau lokal** di browser dengan kanvas 2D (BlazeFace mendeteksi wajah pengguna & referensi; jangkar ke pusat oval wajah, skala gabungan tinggi kotak wajah + jarak mata, rotasi garis mata, foto referensi dicerminkan bila arah hadap berlawanan; masker latar flood fill kontinuitas warna dari tepi; masker rambut referensi flood fill dari mahkota dengan perlindungan wajah/kulit/latar/amplop kepala; warna rambut referensi diperluas ke tepi agar tanpa halo; pencocokan warna rambut gain + shift; rambut lama dihapus dengan penyebaran warna latar BFS + difusi 48 pass; perlindungan wajah berlapis membuat piksel inti wajah & kulit wajah tidak berubah sama sekali; keluaran PNG lossless maks. 768 px) - **tidak ada foto dikirim ke mana pun** dan pengguna tidak perlu menyalin prompt ke Gemini. **Dengan API key** milik pengguna: AI editor gambar generatif memakai prompt template tetap (*"Edit only the hairstyle of the person in the input photo to [HAIRSTYLE]… Keep the person's exact facial identity… completely unchanged… photorealistic studio quality."*) **ditambah klausa gender + panjang rambut** (`GENDER_CLAUSE` + `LENGTH_CLAUSE`); wajah, makeup, kacamata/aksesori, pakaian, pose, pencahayaan, dan latar tetap. Penyedia pilihan pengguna: Google Gemini (`gemini-2.5-flash-image`), OpenAI (`gpt-image-1`), OpenRouter (`google/gemini-2.5-flash-image`); API key disimpan di `localStorage` (tanpa server perantara); mode manual *Salin Prompt* / *Salin Prompt & Buka Gemini* tetap tersedia sebagai opsi sekunder; hasil dapat diunduh (JPEG lokal / PNG AI) dan hanya di memori sesi. **Hasil akhir otomatis:** setelah foto unggahan nyata dianalisis dan rekomendasi tampil, modal **Hasil Akhir** terbuka sendiri dan hasil langsung disusun tanpa klik tambahan (pratinjau lokal bila tanpa API key; AI generatif bila API key tersimpan dan opsi otomatis aktif); **foto referensi hairstyle dikirim sebagai gambar referensi** ke AI editor gambar + `REFERENCE_CLAUSE` sehingga hasil mengikuti gaya rekomendasi dan wajah pengguna tidak berubah. **Saat hasil siap, modal hanya menampilkan gambar hasil** (tanpa teks prompt/pengaturan) dengan tombol Unduh dan tutup.
14. **Deteksi profil rambut otomatis** — gender (Pria/Wanita) dan panjang rambut (Short/Medium/Long) dikenali dari foto memakai BlazeFace (kotak wajah), MobileNet (label pakaian/aksesori sebagai sinyal lemah), dan heuristik piksel (kekuatan riasan, rona hangat, kerapatan rambut di samping wajah, ekstensi piksel); hasil ditampilkan di kartu **Profil Rambut Terdeteksi Otomatis** pada halaman *Koreksi Hasil Analisis AI* dan dapat dikoreksi manual. Profil berlaku ketat untuk rekomendasi, badge hasil, dan Virtual Try-On.
15. **Validasi penutup rambut (hijab/kerudung/topi)** — foto yang memakai penutup rambut ditolak sebagai **foto tidak valid** karena rambut asli tertutup kain; deteksi berjalan di browser (`Engine.detectHeadCover`) memakai kotak wajah BlazeFace + heuristik piksel kain di mahkota, sisi wajah, dan bawah dagu; analisis diblokir, tombol lanjut dinonaktifkan, tersedia tombol override manual *"Bukan penutup rambut — lanjutkan dengan foto ini"*.

### 5.2 Out of Scope (Fase Berikutnya)
- Akun pengguna, sinkronisasi favorit lintas perangkat, dan riwayat analisis permanen.
- Virtual try-on **AR real-time** dan riwayat hasil try-on di server (versi MVP: pratinjau lokal di browser tanpa API key + try-on generatif opsional berbasis foto dengan API key pengguna sendiri; proxy backend agar API key tidak di sisi klien direncanakan untuk versi produksi).
- Pembelian langsung/checkout di dalam website.
- Rekomendasi produk makeup atau outfit.
- Aplikasi mobile native.
- Multi-bahasa penuh (selain Bahasa Indonesia).

### 5.3 Asumsi & Ketergantungan
- Tersedia layanan AI (internal atau pihak ketiga) untuk analisis gambar: wajah, rambut, outfit, dan makeup.
- Tersedia aset produk & spesifikasi resmi alat Dyson (gambar, deskripsi, link halaman produk).
- Kepatuhan terhadap kebijakan privasi dan UU PDP No. 27/2022.
- Browser pengguna mendukung `localStorage` (seluruh browser modern).

---

## 6. Alur Sistem

### 6.1 Alur Utama Sistem

```
[1] Homepage
      │  klik "Get Started"
      ▼
[2] Choose Your Style ──► A. Match My Outfit
      │                   B. Match My Makeup      (tanpa memilih Wanita/Pria)
      │                   C. Match My Complete Look
      ▼
[3] Upload Your Photo ──► validasi file ──(tidak valid)──► pesan error → unggah ulang
      ▼                         (foto siap → analisis berjalan otomatis)
[4] Personalize Your Hairstyle (opsional) ──► Hair Type, Hair Length, Occasion, Style Preference
      │
      ▼
[5] AI Photo Analysis ──► deteksi otomatis profil (gender + panjang rambut) + analisis outfit/makeup
      │  (gagal)──► pesan error + "Try Again"
      │  (bila perlu) koreksi manual profil & hasil analisis AI
      ▼
[6] Hairstyle Recommendation (3 hairstyle, ketat gender & panjang)
      │  ──► Hasil Akhir: Virtual Try-On otomatis (rambut di foto langsung diubah)
      │  klik "View Details"
      ▼
[7] Hairstyle Details
      │  klik "View Styling Tutorial"
      ▼
[8] Dyson Styling Tutorial ──► "View Dyson Product"
      ▼
[9] Save My Hairstyle (favorit di browser)
      ▼
[10] Finish ──► "Try Another Style" / "Back to Home"
```

#### Langkah 1 — Homepage
**Tujuan:** memperkenalkan produk dan mengarahkan pengguna memulai.

Isi halaman:
- Penjelasan singkat tentang website Dyson AI StyleMatch (cara kerja 3 langkah: pilih gaya → unggah foto → dapatkan rekomendasi).
- Contoh rekomendasi hairstyle (kartu contoh: gambar, nama, alasan singkat) sebagai preview hasil.
- Tombol **Get Started** (CTA utama).
- Link Kebijakan Privasi dan FAQ singkat.

Aksi pengguna: mengklik **Get Started** → masuk ke langkah 2 (Choose Your Style).

#### Langkah 2 — Choose Your Style
**Tujuan:** menentukan jenis analisis yang akan dilakukan.

Tiga pilihan:

| Pilihan | Untuk mencari hairstyle yang cocok dengan | Foto yang dibutuhkan |
|---|---|---|
| **A. Match My Outfit** | Outfit | 1 foto outfit / foto diri memakai outfit |
| **B. Match My Makeup** | Makeup | 1 foto makeup / foto referensi makeup |
| **C. Match My Complete Look** | Kombinasi outfit dan makeup | 1 foto yang memperlihatkan outfit dan makeup, atau 2 foto terpisah |

Sistem menyimpan pilihan pengguna sebagai `analysis_type` (`outfit` / `makeup` / `complete`) dan menggunakannya untuk menentukan kebutuhan foto serta bobot rekomendasi (lihat Bagian 8). Pengguna dapat kembali ke Homepage atau mengganti pilihan sebelum melanjutkan. **Tidak ada pemilih gender Wanita/Pria** di layar ini maupun di layar preferensi; ketiga kartu mode langsung aktif dan banner menjelaskan bahwa gender & panjang rambut dideteksi otomatis dari foto.

#### Langkah 3 — Upload Your Photo
**Tujuan:** memperoleh foto yang layak dianalisis.

Ketentuan foto per kategori:

| Jenis Analisis | Panduan Foto |
|---|---|
| **Outfit** | Foto pakaian (flat lay, manekin, atau foto diri memakai outfit). Fokus pada pakaian; wajah boleh terlihat. |
| **Makeup** | Foto wajah dengan makeup yang jelas, atau foto referensi makeup dari sumber lain. |
| **Complete Look** | Satu foto yang memperlihatkan outfit dan makeup, atau dua foto terpisah (satu foto outfit, satu foto makeup/wajah). |

Perilaku sistem:
- Menerima format JPG, PNG, WEBP; ukuran maksimal 10 MB per foto; resolusi minimum 512×512 px.
- Menampilkan pratinjau foto, progres unggah, dan tombol ganti/hapus foto.
- Memvalidasi format, ukuran, dan kualitas foto (tingkat ketajaman, pencahayaan, keberadaan objek).
- Jika foto tidak sesuai: menampilkan pesan kesalahan yang spesifik dan meminta pengguna mengunggah ulang.
- Jika foto kurang jelas: sistem dapat meminta pengguna mengunggah foto yang lebih jelas, namun pengguna tetap dapat melanjutkan dan mengoreksi hasil pembacaan AI di langkah 5.

Aksi pengguna: mengunggah foto → tombol **Continue** aktif bila foto valid → lanjut ke langkah 4.

#### Langkah 4 — Personalize Your Hairstyle (opsional)
**Tujuan:** melengkapi informasi tambahan sebagai dasar pencocokan. Langkah ini **opsional**—analisis berjalan otomatis setelah foto siap dan dapat diubah kapan saja lewat **Ubah preferensi**.

| Informasi | Pilihan | Wajib |
|---|---|---|
| **Hair Type** | Straight, Wavy, Curly | Tidak (netral 0,6) |
| **Hair Length** | Short, Medium, Long | Tidak (default: panjang rambut terdeteksi otomatis; bila dipilih berlaku ketat) |
| **Occasion** | Daily, Work, Party, Wedding, Dinner | Tidak (netral 0,6) |
| **Style Preference** | Natural, Elegant, Glamorous, Casual | Tidak (netral 0,6) |

Perilaku sistem:
- tidak ada field gender; gender dan panjang rambut berasal dari deteksi otomatis foto (dapat dikoreksi di langkah 5);
- preferensi yang kosong diberi skor netral 0,6 sehingga tidak mengeliminasi gaya;
- memilih **Hair Length** bersifat ketat: hanya hairstyle dengan tag panjang tersebut yang boleh tampil (termasuk alternatif terdekat);
- mengubah preferensi langsung menghitung ulang rekomendasi tanpa mengunggah ulang foto.

Aksi pengguna: (opsional) mengisi preferensi → menyimpan → rekomendasi dihitung ulang.

#### Langkah 5 — AI Photo Analysis
**Tujuan:** menganalisis foto dan memilih rekomendasi.

Proses analisis:
1. AI mendeteksi **profil rambut otomatis** dari foto: gender (Pria/Wanita) dan panjang rambut (Short/Medium/Long) memakai BlazeFace, MobileNet, dan heuristik piksel; hasil beserta keyakinan & sumbernya ditampilkan dan dapat dikoreksi manual.
2. AI membaca elemen visual outfit dan/atau makeup pada foto.
3. AI mengidentifikasi warna dominan dan karakteristik gaya yang terlihat (gaya berpakaian, gaya makeup).
4. AI mencocokkan hasil analisis dengan profil rambut dan preferensi pengguna secara **ketat** (gender dan panjang rambut tidak boleh dilanggar).
5. AI memilih **tiga hairstyle** yang paling relevan dari katalog gaya rambut.
6. AI memberikan alasan untuk setiap rekomendasi.

Tampilan selama proses: indikator progres bertahap (Mengunggah foto → Menganalisis foto → Menyusun rekomendasi) beserta estimasi waktu.

Penanganan kondisi:
- **AI gagal menganalisis foto** (timeout, error layanan, atau objek tidak terdeteksi): sistem menampilkan pesan kesalahan yang jelas beserta tombol **Try Again** tanpa perlu mengunggah ulang foto.
- **Hasil analisis perlu dikoreksi** (foto kurang jelas atau pembacaan AI kurang tepat): sistem menampilkan ringkasan hasil analisis—warna dominan, gaya outfit/makeup, dan tingkat keyakinan—yang dapat **diperbaiki secara manual oleh pengguna** sebelum rekomendasi dihitung ulang. Rincian ada di FR-48 s.d. FR-51.

Aksi pengguna: menunggu proses selesai → lanjut ke langkah 6 (atau koreksi hasil analisis terlebih dahulu).

#### Langkah 6 — Hairstyle Recommendation
**Tujuan:** menampilkan tiga rekomendasi gaya rambut.

Setiap kartu rekomendasi berisi:
- **Nomor urut rekomendasi** (Recommendation 1–3).
- **Gambar referensi** hairstyle.
- **Nama hairstyle** (contoh: Soft Waves, Sleek Straight, Voluminous Blowout).
- **Alasan kecocokan** dengan outfit dan/atau makeup (minimal 2 poin, merujuk pada data pengguna).
- **Tombol View Details**.

Perilaku sistem:
- rekomendasi diurutkan berdasarkan skor kecocokan tertinggi;
- rekomendasi mematuhi aturan ketat: pengguna pria hanya menerima hairstyle pria, pengguna wanita hanya hairstyle wanita, dan panjang rambut tidak berubah (lihat Bagian 8.3); badge **Profil: …** menampilkan profil hasil deteksi/koreksi;
- bila tidak ada hairstyle yang cocok dengan seluruh preferensi, sistem tetap menampilkan tiga **alternatif terdekat** dan menjelaskan keterbatasan rekomendasi tersebut (lihat Bagian 6.3 dan 8.5);
- **Hasil Akhir (Virtual Try-On otomatis):** setelah rekomendasi tampil, sistem membuka modal **Hasil Akhir** untuk rekomendasi teratas dan langsung menyusun hasil tanpa klik tambahan: tanpa API key sebagai **pratinjau lokal** di browser (simulasi komposisi rambut, 0 panggilan jaringan), atau dengan API key AI editor gambar tersimpan serta opsi otomatis aktif (default) lewat AI generatif. Mode manual *Salin Prompt* tetap tersedia sebagai opsi sekunder. Mode demo dan foto tanpa data unggahan nyata tidak memicu try-on;
- tersedia tombol **Try Another Style** dan **Back to Home** (lihat langkah 10).

Aksi pengguna: memilih salah satu rekomendasi → menekan **View Details** → lanjut ke langkah 7.

#### Langkah 7 — Hairstyle Details
**Tujuan:** memberikan informasi lengkap tentang hairstyle terpilih.

Isi halaman:
- Nama hairstyle.
- Gambar referensi (gambar utama dan, bila ada, tampilan alternatif).
- Deskripsi gaya rambut.
- Alasan hairstyle cocok dengan outfit dan/atau makeup pengguna.
- Produk Dyson yang dapat digunakan (nama, gambar, fungsi singkat).
- Tombol **View Styling Tutorial**.

Aksi pengguna: membaca detail → menekan **View Styling Tutorial** → lanjut ke langkah 8. Pengguna juga dapat kembali ke daftar rekomendasi atau langsung menyimpan gaya (**Save Style**).

#### Langkah 8 — Dyson Styling Tutorial
**Tujuan:** memandu pengguna membuat hairstyle dengan produk Dyson.

Informasi yang ditampilkan:
- **Produk Dyson yang direkomendasikan** (utama dan, bila ada, pendukung).
- **Aksesori yang dibutuhkan** (mis. diffuser, barrel/attachment, wide-tooth comb attachment).
- **Langkah-langkah styling** berurutan (3–6 langkah) beserta perkiraan durasi total.
- **Tips** mendapatkan hasil styling yang diinginkan (mis. perlindungan panas, tingkat kekeringan rambut, produk styling).
- Tombol **View Dyson Product** untuk membuka informasi produk (halaman produk resmi).

Aksi pengguna: membaca panduan → menekan **View Dyson Product** (membuka halaman produk di tab baru) atau melanjutkan ke langkah 9/10.

#### Langkah 9 — Save My Hairstyle
**Tujuan:** menyimpan rekomendasi ke daftar favorit.

Jika pengguna memilih **Save Style**, sistem menyimpan ke `localStorage` browser:
- Nama hairstyle (beserta `hairstyle_id`).
- Gambar referensi.
- Rekomendasi produk Dyson (nama & `device_id`).
- Panduan styling (langkah dan tips).

Perilaku sistem:
- versi sederhana **tidak memerlukan akun**; data favorit hanya tersimpan di browser perangkat pengguna;
- pengguna dapat membuka halaman **My Favorites** untuk melihat, membuka kembali, atau menghapus favorit;
- bila `localStorage` tidak tersedia/penuh, sistem menampilkan pesan bahwa favorit tidak dapat disimpan di perangkat ini;
- tombol berubah menjadi **Saved** setelah berhasil disimpan.

#### Langkah 10 — Finish / Try Another Style
**Tujuan:** menutup alur atau mengulang analisis.

Pilihan pengguna:

| Aksi | Perilaku |
|---|---|
| **Save Style** | Menyimpan rekomendasi ke daftar favorit (lihat langkah 9). |
| **Try Another Style** | Mengulang analisis dengan foto atau preferensi berbeda. Sistem mengarahkan ke langkah 2 (Choose Your Style) dengan preferensi sebelumnya tetap terisi sebagai default; foto sebelumnya tidak digunakan ulang. |
| **Back to Home** | Kembali ke Homepage. |

Proses selesai.

---

### 6.2 Alur Proses di Dalam Sistem

| Tahap | Aktivitas Pengguna | Proses Sistem |
|---|---|---|
| 1 | Membuka website | Menampilkan Homepage |
| 2 | Memilih jenis analisis | Menyimpan pilihan Outfit, Makeup, atau Complete Look |
| 3 | Mengunggah foto | Memvalidasi file foto (format, ukuran, kualitas) |
| 4 | Mengisi preferensi | Memvalidasi data rambut, acara, dan preferensi gaya |
| 5 | Klik Analyze My Style | Mengirim foto dan preferensi ke backend |
| 6 | Menunggu hasil | Backend meminta AI menganalisis gambar dan menghasilkan rekomendasi |
| 7 | Melihat rekomendasi | Menampilkan tiga hairstyle yang dipilih AI |
| 8 | Memilih hairstyle | Mengambil detail hairstyle dari katalog |
| 9 | Melihat tutorial | Menampilkan produk Dyson dan panduan styling |
| 10 | Menyimpan hairstyle | Menyimpan rekomendasi ke daftar favorit |

---

### 6.3 Percabangan dan Kondisi Sistem

| Kode | Kondisi | Pemicu | Perilaku Sistem | Tindakan Pengguna |
|---|---|---|---|---|
| **BR-01** | Foto tidak valid | Format tidak didukung, ukuran > 10 MB, resolusi < 512×512 px, file rusak, atau bukan gambar | Menampilkan pesan kesalahan spesifik (mis. "Ukuran foto melebihi 10 MB") | Mengunggah foto baru |
| **BR-02** | Foto kurang jelas | AI mendeteksi foto buram, gelap, terlalu ramai, atau confidence rendah | Menampilkan peringatan dan saran foto yang lebih jelas; pengguna dapat mengunggah ulang **atau** melanjutkan lalu mengoreksi hasil pembacaan AI secara manual | Mengunggah ulang atau mengoreksi hasil analisis |
| **BR-03** | Preferensi tambahan belum diisi (opsional) | Pengguna tidak mengisi sebagian/seluruh field Hair Type, Hair Length, Occasion, Style Preference | Tidak mengeliminasi gaya; faktor yang kosong diberi skor netral 0,6 dan tidak menyebut alasan yang tidak sesuai | Mengisi preferensi bila ingin mempersempit hasil |
| **BR-04** | Objek tidak terdeteksi | AI tidak menemukan outfit/makeup/wajah pada foto | Menampilkan pesan bahwa objek tidak terdeteksi beserta tombol **Try Again** / ganti foto | Mencoba lagi atau mengunggah foto lain |
| **BR-05** | Analisis AI gagal | Timeout, error layanan AI, atau gangguan jaringan | Menampilkan pesan kegagalan dan tombol **Try Again** tanpa perlu mengunggah ulang | Menekan Try Again |
| **BR-06** | Tidak ada hairstyle yang cocok seluruh preferensi | Tidak ada kandidat yang lolos seluruh filter kelayakan, atau skor tertinggi di bawah ambang batas | Menampilkan tiga **alternatif terdekat**, label "Alternatif Terdekat", dan penjelasan keterbatasan rekomendasi | Memilih alternatif atau mengubah preferensi (Try Another Style) |
| **BR-07** | Katalog tidak mencukupi | Kandidat layak < 3 | Menampilkan kandidat yang tersedia dan menjelaskan keterbatasannya | Memilih yang tersedia atau mengubah preferensi |
| **BR-08** | Foto terlalu banyak orang | Terdeteksi lebih dari satu orang pada foto | Menampilkan peringatan agar menggunakan foto dengan satu orang; pengguna dapat melanjutkan atau mengganti foto | Mengganti foto atau melanjutkan |
| **BR-09** | Profil rambut (gender/panjang) tidak dapat dideteksi atau salah deteksi | Foto tidak memuat wajah yang jelas (`faceBox` tidak ada) atau hasil heuristik tidak yakin | Tidak mengarang panjang rambut (nilai kosong → aturan panjang memakai klausa "pertahankan panjang saat ini"); gender memakai hasil terbaik/ default Wanita bila tak ada sinyal; kartu Profil menampilkan keyakinan & sumber dan tombol koreksi manual Wanita/Pria + Short/Medium/Long | Mengoreksi profil secara manual di halaman *Koreksi Hasil Analisis AI* |
| **BR-10** | Virtual Try-On otomatis gagal / tanpa API key | API key belum diisi, wajah/rambut referensi tidak terdeteksi pada pratinjau lokal, permintaan AI editor gambar gagal, atau pengguna mematikan opsi otomatis | Tanpa API key: hasil **pratinjau lokal** disusun di browser (0 panggilan API); bila gagal (mis. wajah tidak terdeteksi) tampil pesan jelas + saran memakai foto lebih jelas atau API key. Gagal API: pesan galat berbahasa Indonesia, hasil sebelumnya tetap tampil, dapat mencoba ulang atau mode manual | Mengisi API key / memakai foto lebih jelas / memilih gaya lain / menekan Edit Rambut Sekarang / mematikan mode otomatis |
| **BR-11** | Foto memakai penutup rambut (hijab/kerudung/topi) | Deteksi `Engine.detectHeadCover` menemukan kain penutup di mahkota, sisi wajah, dan/atau bawah dagu | Issue blocking *"Foto tidak valid: terdeteksi penutup rambut (hijab/kerudung/topi)…"*, badge **Foto tidak valid**, tombol lanjut & analisis otomatis diblokir, halaman Analyzing menampilkan *"Foto tidak valid — analisis dibatalkan"* + **Ganti Foto**, tersedia override manual *"Bukan penutup rambut — lanjutkan dengan foto ini"* | Mengganti foto tanpa penutup rambut atau menekan override |

---

### 6.4 Peta Layar (Screen Map)

| No | Layar | Langkah Alur | Fungsi Utama |
|---|---|---|---|
| S-01 | Homepage | 1 | Penjelasan, contoh rekomendasi, Get Started |
| S-02 | Choose Your Style | 2 | Memilih jenis analisis |
| S-03 | Upload Your Photo | 3 | Unggah & validasi foto |
| S-04 | Personalize Your Hairstyle | 4 | Form preferensi rambut & gaya |
| S-05 | AI Photo Analysis (Loading & Review) | 5 | Progres analisis, tampilan error, koreksi hasil analisis |
| S-06 | Hairstyle Recommendation | 6 | Tiga kartu rekomendasi |
| S-07 | Hairstyle Details | 7 | Detail hairstyle terpilih |
| S-08 | Dyson Styling Tutorial | 8 | Produk, aksesori, langkah, tips |
| S-09 | My Favorites | 9 | Daftar favorit dari localStorage |
| S-10 | Finish / Next Action | 10 | Save Style, Try Another Style, Back to Home |
| S-11 | Kebijakan Privasi & FAQ | Pendukung | Informasi privasi & bantuan |
| S-12 | Panel Admin | Pendukung | Kelola katalog, produk, aturan, dashboard |

### 6.5 Matriks Ketertelusuran Alur → Kebutuhan Fungsional

| Langkah Alur | Kebutuhan Fungsional |
|---|---|
| 1. Homepage | FR-01 s.d. FR-05 |
| 2. Choose Your Style | FR-10 s.d. FR-14 |
| 3. Upload Your Photo | FR-20 s.d. FR-29 |
| 4. Personalize Your Hairstyle | FR-30 s.d. FR-35 |
| 5. AI Photo Analysis | FR-40 s.d. FR-51 |
| 6. Hairstyle Recommendation | FR-60 s.d. FR-67 |
| 7. Hairstyle Details | FR-70 s.d. FR-75 |
| 8. Dyson Styling Tutorial | FR-80 s.d. FR-85 |
| 9. Save My Hairstyle | FR-90 s.d. FR-95 |
| 10. Finish / Try Another Style | FR-100 s.d. FR-103 |
| Percabangan BR-01 s.d. BR-08 | FR-110 s.d. FR-116 |
| Panel Admin & Analytics | FR-120 s.d. FR-126 |
| Deteksi profil rambut, Virtual Try-On & validasi penutup rambut | FR-130 s.d. FR-138 |

---

## 7. Kebutuhan Fungsional

Prioritas menggunakan MoSCoW: **M** = Must, **S** = Should, **C** = Could. Seluruh kebutuhan berprioritas **M** wajib ada di MVP.

### 7.1 Homepage

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | Menampilkan hero section berisi nama produk "Dyson AI StyleMatch", penjelasan singkat, dan tombol **Get Started**. | M |
| FR-02 | Menampilkan penjelasan cara kerja (Pilih Gaya → Unggah Foto → Dapatkan Rekomendasi) dalam 3 langkah visual. | M |
| FR-03 | Menampilkan **contoh rekomendasi hairstyle** (minimal 3 kartu contoh: gambar, nama, alasan singkat). | M |
| FR-04 | Tombol Get Started mengarahkan pengguna ke layar Choose Your Style (S-02). | M |
| FR-05 | Menampilkan tautan Kebijakan Privasi, FAQ, dan pemberitahuan singkat bahwa foto diproses untuk analisis dan tidak disimpan permanen. | M |
| FR-06 | Halaman responsif untuk mobile, tablet, dan desktop. | M |

### 7.2 Choose Your Style

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-10 | Menampilkan tiga pilihan jenis analisis: **Match My Outfit**, **Match My Makeup**, **Match My Complete Look**, masing-masing dengan deskripsi singkat dan tombol pilih; ketiganya langsung aktif tanpa memilih gender. | M |
| FR-11 | Menyimpan pilihan pengguna sebagai `analysis_type` (`outfit` / `makeup` / `complete`) selama sesi analisis. | M |
| FR-12 | Menampilkan kebutuhan foto sesuai pilihan (mis. Complete Look: 1 foto atau 2 foto terpisah) sebelum pengguna melanjutkan. | M |
| FR-13 | Pengguna dapat kembali ke Homepage atau mengganti pilihan sebelum melanjutkan ke Upload. | M |
| FR-14 | Pilihan jenis analisis menentukan aturan validasi foto dan bobot rekomendasi (Bagian 8). | M |

### 7.3 Upload Your Photo

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-20 | Pengguna dapat mengunggah foto melalui file picker, drag & drop, atau kamera (jika didukung browser). | M |
| FR-21 | Layar unggah menyesuaikan jenis analisis: Outfit (1 foto), Makeup (1 foto), Complete Look (1 foto gabungan **atau** 2 foto terpisah: outfit + makeup). | M |
| FR-22 | Menampilkan panduan foto di layar unggah (contoh benar, pencahayaan, jarak, posisi). | S |
| FR-23 | Format yang didukung: JPG, PNG, WEBP; ukuran maksimal 10 MB per foto; resolusi minimum 512×512 px. Validasi dilakukan di sisi klien dan server (termasuk pemeriksaan magic bytes). | M |
| FR-24 | Menampilkan pratinjau foto, progres unggah, dan tombol ganti/hapus foto sebelum analisis. | M |
| FR-25 | Jika foto tidak valid, tampilkan pesan kesalahan spesifik di dekat area unggah dan minta pengguna mengunggah ulang (BR-01). | M |
| FR-26 | Deteksi kualitas otomatis: foto buram, terlalu gelap/terang, atau terlalu ramai. Jika terdeteksi, tampilkan peringatan dan opsi unggah ulang atau lanjut dengan koreksi manual (BR-02). | S |
| FR-27 | Deteksi objek utama: outfit harus terlihat, makeup/wajah harus terdeteksi. Jika tidak terdeteksi, tampilkan pesan dan minta ganti foto (BR-04). | M |
| FR-28 | Peringatan bila terdeteksi lebih dari satu orang pada foto (BR-08). | S |
| FR-29 | Kompresi gambar di sisi klien sebelum diunggah (target ≤ 2 MB per foto) tanpa menurunkan kualitas di bawah batas validasi. | S |

### 7.4 Personalize Your Hairstyle

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-30 | Menampilkan form opsional dengan empat field tanpa gender: **Hair Type** (Straight, Wavy, Curly), **Hair Length** (Short, Medium, Long), **Occasion** (Daily, Work, Party, Wedding, Dinner), **Style Preference** (Natural, Elegant, Glamorous, Casual). | M |
| FR-31 | Setiap field berupa pilihan tunggal (radio card / segmented control) dengan ikon atau deskripsi singkat. | S |
| FR-32 | Preferensi bersifat opsional: field yang kosong diberi skor netral 0,6 dan tidak mengeliminasi gaya (BR-03); Hair Length yang dipilih berlaku ketat dan menimpa panjang rambut terdeteksi. | M |
| FR-33 | Tombol **Analyze My Style** mengirim `analysis_type`, foto, dan preferensi ke backend, lalu mengarahkan ke layar AI Photo Analysis (S-05). | M |
| FR-34 | Preferensi terakhir disimpan sementara di sesi/browser agar dapat dipakai ulang saat **Try Another Style**. | S |
| FR-35 | Pengguna dapat kembali ke layar Upload untuk mengganti foto tanpa kehilangan preferensi yang sudah diisi. | S |

### 7.5 AI Photo Analysis

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-40 | Menampilkan status proses bertahap: "Mengunggah foto" → "Menganalisis foto" → "Menyusun rekomendasi", dengan estimasi waktu. | M |
| FR-41 | **Analisis Outfit**: mengekstrak 3–5 warna dominan (kode HEX + nama warna) dan mengklasifikasikan gaya berpakaian (mis. formal, kasual, streetwear, minimalis, vintage, bohemian, sporty, elegant). | M |
| FR-42 | **Analisis Makeup**: mengidentifikasi gaya makeup (mis. natural, soft glam, bold, editorial) dan warna dominan (lipstik, eyeshadow, blush). | M |
| FR-43 | **Complete Look**: menjalankan analisis outfit dan makeup; bila dua foto terpisah, hasil keduanya digabung ke dalam satu profil gaya. | M |
| FR-44 | Menghitung **confidence score** (0–100%) untuk setiap atribut hasil analisis. | M |
| FR-45 | Mencocokkan hasil analisis foto dengan informasi rambut & preferensi pengguna menggunakan mesin rekomendasi (Bagian 8). | M |
| FR-46 | Memilih **tepat tiga hairstyle** paling relevan dari katalog dan menyusun alasan kecocokan untuk masing-masing (minimal 2 poin). | M |
| FR-47 | Waktu proses total ≤ 30 detik (P90) untuk seluruh jenis analisis. | M |
| FR-48 | Menampilkan ringkasan hasil analisis AI kepada pengguna (warna dominan, gaya outfit/makeup, confidence) sebelum/bersamaan dengan rekomendasi. | M |
| FR-49 | **Koreksi manual**: pengguna dapat mengubah hasil pembacaan AI—profil rambut (gender & panjang), warna dominan (tambah/hapus/ubah), gaya outfit, gaya makeup, dan kecocokan atribut—lalu menekan **Apply Changes** untuk menghitung ulang rekomendasi. Nilai yang dikoreksi memiliki prioritas di atas nilai AI. | M |
| FR-50 | Jika AI gagal menganalisis (timeout/error), tampilkan pesan kesalahan yang jelas dan tombol **Try Again** tanpa perlu mengunggah ulang foto (BR-05). | M |
| FR-51 | Jika tidak ada hairstyle yang cocok dengan seluruh preferensi atau kandidat layak < 3, tampilkan tiga alternatif terdekat dengan label dan penjelasan keterbatasan (BR-06, BR-07). | M |

### 7.6 Hairstyle Recommendation

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-60 | Menampilkan **tepat tiga kartu rekomendasi** berurutan (Recommendation 1–3) berdasarkan skor kecocokan. | M |
| FR-61 | Setiap kartu menampilkan: nomor rekomendasi, gambar referensi hairstyle, nama hairstyle, skor kecocokan (%), alasan kecocokan (minimal 2 poin), dan tombol **View Details**. | M |
| FR-62 | Alasan kecocokan harus merujuk pada data pengguna (mis. warna outfit, gaya makeup, hair type, occasion, style preference) dan bukan kalimat generik. | M |
| FR-63 | Pada kondisi alternatif terdekat (BR-06/BR-07), setiap kartu diberi label "Alternatif Terdekat" dan halaman menampilkan kotak penjelasan keterbatasan rekomendasi. | M |
| FR-64 | Tombol **View Details** membuka layar Hairstyle Details (S-07) untuk hairstyle terpilih. | M |
| FR-65 | Pengguna dapat menandai rekomendasi "Cocok" atau "Tidak Cocok" sebagai umpan balik (disimpan sebagai event analytics). | S |
| FR-66 | Tersedia tombol **Try Another Style** dan **Back to Home** pada layar rekomendasi. | M |
| FR-67 | Menampilkan ringkasan singkat input pengguna (jenis analisis, preferensi) dengan opsi "Ubah preferensi" yang kembali ke langkah 4 tanpa mengunggah ulang foto. | C |

### 7.7 Hairstyle Details

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-70 | Menampilkan nama hairstyle, gambar referensi utama, dan deskripsi gaya rambut. | M |
| FR-71 | Menampilkan alasan kecocokan hairstyle dengan outfit dan/atau makeup pengguna (konsisten dengan alasan di kartu rekomendasi, dapat diperluas). | M |
| FR-72 | Menampilkan produk Dyson yang dapat digunakan (nama, gambar, fungsi singkat) sesuai pemetaan hairstyle → produk. | M |
| FR-73 | Menampilkan tombol **View Styling Tutorial** yang membuka layar Dyson Styling Tutorial (S-08). | M |
| FR-74 | Menampilkan tombol **Save Style** (menyimpan ke favorit) dan tombol kembali ke daftar rekomendasi. | M |
| FR-75 | Menampilkan perkiraan tingkat kesulitan dan durasi penataan (mis. "± 15 menit"). | S |

### 7.8 Dyson Styling Tutorial

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-80 | Menampilkan produk Dyson yang direkomendasikan (utama dan pendukung, bila ada) beserta alasannya. | M |
| FR-81 | Menampilkan **aksesori yang dibutuhkan** untuk hairstyle tersebut (mis. diffuser, barrel 30 mm, sikat). | M |
| FR-82 | Menampilkan **langkah-langkah styling** berurutan (3–6 langkah) dengan teks instruksi yang jelas dan perkiraan durasi total. | M |
| FR-83 | Menampilkan **tips** mendapatkan hasil styling yang diinginkan (minimal 2 tips). | M |
| FR-84 | Tombol **View Dyson Product** membuka halaman produk resmi Dyson di tab baru (`rel="noopener"`). | M |
| FR-85 | Menampilkan disclaimer bahwa rekomendasi produk bersifat saran dan hasil dapat berbeda tergantung kondisi rambut dan teknik penataan. | M |

### 7.9 Save My Hairstyle (Favorites)

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-90 | Tombol **Save Style** menyimpan objek favorit ke `localStorage`: `hairstyle_id`, nama, gambar referensi, produk Dyson (`device_id`, nama), dan panduan styling (langkah + tips). | M |
| FR-91 | Tombol berubah menjadi **Saved** setelah berhasil disimpan; menekan lagi menghapus dari favorit (toggle) dengan konfirmasi singkat. | M |
| FR-92 | Halaman **My Favorites** menampilkan daftar favorit; pengguna dapat membuka detail, membuka tutorial, menghapus satu item, atau menghapus semua. | M |
| FR-93 | Favorit tetap tersedia setelah browser ditutup dan dibuka kembali (selama data browser tidak dihapus). | M |
| FR-94 | Bila `localStorage` tidak tersedia, penuh, atau diblokir, tampilkan pesan bahwa favorit tidak dapat disimpan di perangkat ini tanpa menggagalkan alur utama. | M |
| FR-95 | Tidak ada data pribadi (foto, nama, email) yang disimpan di `localStorage`. | M |

### 7.10 Finish / Try Another Style

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-100 | Layar/aksi akhir menampilkan pilihan **Save Style**, **Try Another Style**, dan **Back to Home**. | M |
| FR-101 | **Try Another Style** mengarahkan ke Choose Your Style (S-02) untuk memulai analisis baru; preferensi sebelumnya terisi sebagai default, foto sebelumnya tidak digunakan ulang. | M |
| FR-102 | **Back to Home** mengarahkan ke Homepage (S-01). | M |
| FR-103 | Memulai analisis baru tidak menghapus daftar favorit. | M |

### 7.11 Validasi & Penanganan Error

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-110 | Semua pesan kesalahan menggunakan bahasa yang ramah, spesifik, dan memberi tahu tindakan selanjutnya (mis. "Foto terlalu buram. Coba unggah foto dengan pencahayaan lebih baik atau lanjutkan untuk mengoreksi hasil analisis."). | M |
| FR-111 | Tombol **Try Again** mengulang proses analisis dengan input yang sama tanpa meminta pengguna mengunggah ulang. | M |
| FR-112 | Kegagalan satu tahap tidak menghapus input pengguna (foto & preferensi tetap tersimpan selama sesi). | M |
| FR-113 | Batas percobaan ulang otomatis (retry) di backend: maksimal 2 kali; setelah itu tampilkan tombol Try Again manual. | S |
| FR-114 | Rate limiting per sesi/IP untuk mencegah penyalahgunaan (mis. maksimal 15 analisis per jam per IP). | M |
| FR-115 | Error yang tidak terduga ditampilkan sebagai halaman error umum dengan tautan Back to Home dan kode referensi untuk dukungan. | M |
| FR-116 | Semua error pipeline AI tercatat di log untuk pemantauan (tanpa menyimpan foto mentah). | S |

### 7.12 Panel Admin & Analytics

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-120 | Login admin (email + password, role-based). | M |
| FR-121 | CRUD katalog hairstyle: nama, slug, deskripsi, gambar, `analysis_type` yang didukung, tag outfit/makeup, hair type & hair length yang kompatibel, occasion, style preference, tingkat kesulitan, durasi, produk Dyson terkait, aksesori, langkah styling, tips, status aktif. | M |
| FR-122 | CRUD katalog produk Dyson & aksesori: nama, model, gambar, deskripsi, fungsi, link produk, status aktif. | M |
| FR-123 | Pengelolaan bobot & ambang batas rekomendasi per jenis analisis (Bagian 8) tanpa deploy ulang. | S |
| FR-124 | Perubahan katalog/aturan langsung berlaku untuk analisis baru berikutnya. | M |
| FR-125 | Dashboard ringkas: jumlah analisis per jenis, hairstyle terpopuler, CTR produk, rasio Save Style, tingkat kepuasan. | S |
| FR-126 | Event analytics untuk funnel: Homepage → Choose Your Style → Upload → Personalize → Analyze → Recommendation → Details → Tutorial → View Dyson Product → Save Style. | M |

### 7.13 Deteksi Profil Rambut & Virtual Try-On Otomatis

| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-130 | Mendeteksi otomatis **gender** (Pria/Wanita), **panjang rambut** (Short/Medium/Long), keyakinan, dan sumber sinyal dari foto memakai BlazeFace (kotak wajah), MobileNet (label pakaian/aksesori sebagai sinyal lemah), dan heuristik piksel (kekuatan riasan, rona hangat, kerapatan rambut di samping wajah, ekstensi piksel); tanpa kotak wajah panjang rambut dibiarkan kosong (BR-09). | M |
| FR-131 | Menyediakan **koreksi manual** gender & panjang rambut di kartu *Profil Rambut Terdeteksi Otomatis*; koreksi menggantikan nilai AI untuk rekomendasi, badge hasil, dan Virtual Try-On. | M |
| FR-132 | **Aturan gender ketat**: pengguna pria hanya menerima hairstyle pria dan pengguna wanita hanya hairstyle wanita (termasuk alternatif terdekat); pria & wanita tidak pernah dicampur. Pengguna pria tidak memiliki kartu/analisis makeup dan mode Match My Makeup diarahkan ke mode lain. | M |
| FR-133 | **Aturan panjang rambut ketat**: panjang terdeteksi/koreksi/dipilih hanya menampilkan hairstyle dengan tag panjang tersebut; rambut panjang tidak pernah direkomendasikan/diubah menjadi pendek dan sebaliknya. | M |
| FR-134 | Virtual Try-On menolak hairstyle lawan jenis (dialihkan ke rekomendasi sejenis / toast) dan menyertakan `GENDER_CLAUSE` + `LENGTH_CLAUSE` + `REFERENCE_CLAUSE` (bila gambar referensi dikirim) di akhir prompt untuk setiap gaya. | M |
| FR-135 | **Hasil akhir otomatis**: setelah foto unggahan nyata dianalisis dan rute hasil tampil, modal **Hasil Akhir** terbuka untuk rekomendasi teratas dan langsung menyusun hasil tanpa klik tambahan — **AI generatif** bila API key tersimpan serta opsi otomatis aktif (default); tanpa API key try-on otomatis **tidak dijalankan** dan modal manual menampilkan gerbang API key (pratinjau lokal 2D dinonaktifkan); mode demo tidak memicu try-on; opsi otomatis dapat dimatikan dan tersimpan di `localStorage`; saat AI generatif dipakai, foto referensi hairstyle (`assets/hairstyles/<id>.jpg`) dikirim sebagai gambar kedua (Gemini `inline_data`, OpenAI `image[]`, OpenRouter `image_url`) agar gaya rambut disalin dari gambar rekomendasi. | M |
| FR-136 | Modal **Hasil Akhir** menampilkan info profil/panjang, chip 3 rekomendasi untuk mengganti gaya & mengedit ulang otomatis, tombol utama sesuai mode (**Tampilkan/Buat Ulang Pratinjau Lokal** tanpa API key; **Edit Rambut Sekarang/Edit Ulang** dengan API key), **Unduh Hasil** (PNG lossless lokal / PNG AI), dan mode manual *Salin Prompt*. **Saat hasil sudah tampil** (tanpa error), modal beralih ke mode hasil saja: hanya gambar hasil + tombol Unduh & tutup, tanpa teks prompt/pengaturan/panel lain. | M |
| FR-137 | **Pratinjau lokal tanpa API key** (`TryOn.localPreview`): kompositor kanvas 2D memindahkan rambut dari foto referensi gaya ke foto pengguna (BlazeFace deteksi wajah; jangkar pusat oval wajah; skala gabungan tinggi kotak wajah + jarak mata; rotasi garis mata; foto referensi dicerminkan bila yaw berlawanan; masker latar flood fill kontinuitas warna; masker rambut referensi via flood fill dari mahkota dengan perlindungan oval wajah, kulit wajah/leher, latar, amplop kepala, dan batas panjang target `LEN_EXTENT` short 0,12 / medium 0,9 / long 1,85 / user 2,5; warna rambut referensi diperluas (tanpa halo); pencocokan warna gain + shift; penghapusan rambut lama via penyebaran warna latar BFS + difusi 48 pass; **perlindungan wajah berlapis**: inti wajah & kulit wajah 100% tidak diubah, tepi rambut di-feather; **PNG lossless maks. 768 px**; kembalian `format:'png'`, `facePreserved:true`); seluruhnya di browser, tidak ada foto dikirim keluar. Hasil adalah simulasi (bukan fotorealistis) dan diberi label *pratinjau lokal*. | M |
| FR-138 | **Validasi penutup rambut**: `Engine.detectHeadCover` (kotak wajah BlazeFace + heuristik kain) menandai foto berhijab/kerudung/topi sebagai issue blocking *"Foto tidak valid: terdeteksi penutup rambut…"*; foto tidak valid ditampilkan sebagai badge merah, analisis otomatis & tombol lanjut diblokir, tersedia override manual per foto. Tanpa wajah terdeteksi → tidak ditandai. Aturan kain gelap (`darkOk`): kain menutup kedua sisi wajah (≥0,40), mahkota (≥0,50), bawah dagu/leher (≥0,30), wajah tetap terlihat (kulit wajah ≥0,20), kulit leher nyaris tidak terlihat (≤0,10/≤0,18) → hijab gelap/hitam/cokelat tua/navy terdeteksi; diuji 0 false positive pada 50 foto katalog + uji sintetis biru/cokelat gelap/hitam. Keterbatasan: kain yang sangat tipis/transparan atau rambut putih tebal masih bisa keliru | M |
| FR-139 | **Proxy AI server (opsional)**: `GET /api/tryon/status` mengembalikan ketersediaan server (`available`, `provider`, `model`) tanpa membocorkan API key; `POST /api/tryon/generate` menerima `{imageDataUrl, referenceDataUrl, prompt}` dan meneruskan ke Gemini (`contents[0].parts`: prompt + foto pengguna + foto referensi) atau OpenRouter dengan API key server (`GEMINI_API_KEY` / `OPENROUTER_API_KEY` / `site/.tryon-key.json`, di-.gitignore); browser memakai `TryOn.probeServer` + `TryOn.generateProxy` sehingga pengguna tanpa API key tetap mendapat hasil AI; tanpa key server & tanpa key pengguna modal tetap menampilkan gerbang API key + Salin Prompt; OpenAI tetap BYO key. | M |

---

## 8. Aturan Bisnis & Logika Rekomendasi

### 8.1 Faktor Penilaian
| Faktor | Sumber Data | Keterangan |
|---|---|---|
| **Outfit** | Analisis foto (atau koreksi manual) | Kecocokan palet warna & gaya berpakaian dengan karakteristik hairstyle. |
| **Makeup** | Analisis foto (atau koreksi manual) | Kecocokan gaya & warna makeup dengan karakteristik hairstyle. |
| **Hair Type** | Input pengguna | Straight, Wavy, Curly. |
| **Hair Length** | Deteksi otomatis foto / koreksi manual / input pengguna | Short, Medium, Long. Default dari profil terdeteksi; pilihan di Ubah preferensi menimpa dan berlaku ketat. |
| **Gender** | Deteksi otomatis foto / koreksi manual (bukan input wajib) | Pria, Wanita. Menentukan katalog hairstyle & klausa gender try-on; bukan faktor skor. |
| **Occasion** | Input pengguna | Daily, Work, Party, Wedding, Dinner. |
| **Style Preference** | Input pengguna | Natural, Elegant, Glamorous, Casual. |

### 8.2 Bobot per Jenis Analisis
Bobot default (dapat diubah di panel admin, total 100%):

| Faktor | Match My Outfit | Match My Makeup | Match My Complete Look |
|---|---|---|---|
| Outfit | 40% | 0% | 25% |
| Makeup | 0% | 40% | 25% |
| Hair Type | 15% | 15% | 10% |
| Hair Length | 15% | 15% | 10% |
| Occasion | 15% | 15% | 15% |
| Style Preference | 15% | 15% | 15% |
| **Total** | **100%** | **100%** | **100%** |

Skor akhir = Σ (skor faktor × bobot), dinormalisasi ke 0–100%.

### 8.3 Filter Kelayakan (Hard Filter)
Hairstyle dieliminasi dari kandidat bila:
- **Gender tidak sesuai** dengan profil pengguna (Pria hanya 7 hairstyle pria; Wanita hanya 40 hairstyle wanita; berlaku juga pada alternatif terdekat — pria & wanita tidak pernah dicampur);
- **Hair Length tidak sesuai** dengan panjang rambut efektif (panjang terdeteksi otomatis, hasil koreksi manual, atau pilihan di Ubah preferensi): hanya hairstyle yang mendukung panjang tersebut yang boleh tampil, termasuk pada alternatif terdekat. Rambut panjang tidak pernah diubah menjadi pendek dan sebaliknya;
- **Hair Type tidak kompatibel** dengan tag hairstyle (mis. hairstyle "defined curls" hanya untuk Curly; "sleek straight" untuk Straight/Wavy);
- status hairstyle **nonaktif** di katalog.

**Aturan pada Virtual Try-On:** gaya yang ditawarkan mengikuti profil gender & panjang yang sama. `openTryOn` menolak hairstyle lawan jenis, dan prompt memuat `GENDER_CLAUSE` (mis. *"The person is a man: use a men's haircut only and never a women's hairstyle."*) serta `LENGTH_CLAUSE` (short/medium/long dipertahankan; *"Preserve the person's current hair length…"* bila panjang belum diketahui).

### 8.4 Contoh Aturan Penilaian
| Faktor | Contoh Aturan |
|---|---|
| Outfit — warna | Outfit monokrom netral → sleek/sophisticated (Sleek Straight, Low Bun); outfit warna hangat/earthy → soft waves; outfit bold/colorful → voluminous atau statement hairstyle. |
| Outfit — gaya | Formal/minimalis → Sleek Straight, Low Bun; streetwear → Messy Bun, Space Buns, Wolf Cut; bohemian → Braided/Beach Waves; elegant → Voluminous Blowout, Soft Waves. |
| Makeup — gaya | Natural → Soft Waves, Sleek Straight; Soft Glam → Voluminous Blowout, Hollywood Waves; Bold → sleek high ponytail atau voluminous curls; Editorial → avant-garde/slicked styles. |
| Hair Type | Straight halus → curly/wavy membutuhkan alat panas (Airwrap); Curly → gaya natural/defined curl. |
| Occasion | Work → rapi & cepat (Low Bun, Sleek Straight); Party → voluminous/glam; Wedding → elegant updo/hollywood waves; Dinner → soft waves/sleek; Daily → casual & natural. |
| Style Preference | Natural → low-effort styles; Elegant → rapi & terstruktur; Glamorous → volume & shine; Casual → effortless/messy. |

### 8.5 Pemilihan Tiga Teratas & Kondisi "Tidak Ada yang Cocok"
1. Terapkan filter kelayakan (8.3) → daftar kandidat layak.
2. Hitung skor setiap kandidat (8.2).
3. Ambil **tepat tiga** kandidat dengan skor tertinggi.
4. **Jika kandidat layak < 3** atau **skor tertinggi < ambang batas** (default 60%): sistem menampilkan tiga alternatif terdekat (kandidat layak dengan skor tertinggi; bila tetap kurang dari 3, ambil kandidat terdekat berikutnya), memberi label **"Alternatif Terdekat"**, dan menampilkan kotak penjelasan, misalnya: *"Kami belum menemukan gaya yang cocok dengan seluruh preferensi Anda (Occasion: Wedding, Hair Length: Short). Berikut alternatif terdekat yang paling mendekati."*
5. **Jika katalog aktif < 3** secara keseluruhan: tampilkan kandidat yang tersedia dan jelaskan keterbatasannya.

### 8.6 Penyusunan Alasan Kecocokan
- Alasan dibangkitkan dari template alasan per hairstyle per faktor (outfit, makeup, hair type, hair length, occasion, style preference).
- Faktor dengan kontribusi skor terbesar diprioritaskan untuk disebut, lalu dilengkapi minimal satu faktor lain → minimal **2 poin alasan** per rekomendasi.
- Alasan dapat menyebut data spesifik pengguna, mis. *"Warna burgundy pada outfit Anda memberi kesan bold, cocok dengan Soft Waves yang memberi dimensi pada rambut."*
- LLM (opsional) hanya digunakan untuk merangkai kalimat; **skor dan keputusan akhir tetap berasal dari mesin aturan** agar konsisten dan dapat diaudit.

### 8.7 Koreksi Manual Hasil Analisis
- Nilai hasil AI disimpan bersama `confidence score` dan sumber (`ai`).
- Nilai yang diubah pengguna diberi sumber (`user`) dan **menggantikan** nilai AI pada faktor terkait.
- Setelah **Apply Changes**, mesin rekomendasi menghitung ulang skor dan tiga rekomendasi tanpa mengulang analisis gambar.
- Koreksi manual dicatat sebagai event analytics (untuk mengevaluasi akurasi AI) tanpa menyimpan foto.

---

## 9. Kebutuhan Non-Fungsional

| Kategori | Kebutuhan |
|---|---|
| **Performa** | Largest Contentful Paint ≤ 2,5 detik (4G); waktu respons analisis ≤ 30 detik (P90); ukuran unggahan setelah kompresi ≤ 2 MB per foto. |
| **Ketersediaan** | Uptime ≥ 99,5% per bulan; graceful degradation bila layanan AI gangguan (retry otomatis, pesan Try Again). |
| **Keamanan** | HTTPS wajib; enkripsi data saat transit (TLS 1.2+) dan saat disimpan (AES-256); validasi tipe file berdasarkan magic bytes; sanitasi input; rate limiting (FR-114); perlindungan CSRF/XSS. |
| **Privasi** | Foto diproses di tempat sementara dan **dihapus otomatis ≤ 24 jam**; tidak digunakan untuk training model tanpa persetujuan eksplisit; persetujuan (consent) sebelum unggah; halaman Kebijakan Privasi; tidak ada data pribadi di `localStorage`. |
| **Aksesibilitas** | WCAG 2.1 AA: kontras warna, alt text, navigasi keyboard, label ARIA, fokus terlihat, teks hasil dapat dibaca screen reader. |
| **Kompatibilitas** | Chrome, Safari, Edge, Firefox 2 versi terbaru; iOS Safari & Android Chrome; `localStorage` dengan fallback aman. |
| **Skalabilitas** | Mampu menangani 5.000 analisis/hari pada fase awal dengan arsitektur yang dapat diskalakan horizontal. |
| **Lokalisasi** | Bahasa Indonesia sebagai default; format tanggal & angka lokal; struktur siap untuk multi-bahasa. |
| **Observabilitas** | Logging terstruktur, tracing pipeline AI, error monitoring, dashboard metrik produk. |
| **Kepatuhan** | UU PDP No. 27/2022 (Indonesia); pedoman merek Dyson; disclaimer rekomendasi produk. |

---

## 10. Arsitektur Sistem & Data

### 10.1 Komponen Utama
1. **Frontend Web** — aplikasi web responsif (mis. Next.js/React) untuk seluruh layar S-01 s.d. S-11, termasuk penyimpanan favorit di `localStorage`.
2. **API Gateway / Backend** — validasi unggahan, manajemen sesi analisis, orkestrasi pipeline, katalog, aturan, dan endpoint admin.
3. **Layanan Analisis AI** — modul computer vision: outfit analyzer (warna & gaya), makeup analyzer (gaya & warna), face/quality checker (kualitas foto, deteksi objek).
4. **Recommendation Engine** — mesin skoring berbasis aturan + katalog hairstyle; opsional LLM untuk merangkai narasi alasan.
5. **Object Storage** — penyimpanan sementara foto (TTL ≤ 24 jam) dan aset gambar hairstyle/produk.
6. **Database (PostgreSQL)** — katalog hairstyle, produk, aturan, metadata hasil analisis (tanpa foto mentah), log agregat.
7. **Cache/Queue (Redis)** — antrean job analisis dan caching hasil.
8. **Analytics** — event tracking funnel dan KPI.

### 10.2 Alur Data Singkat
```
Pengguna → Upload Foto (frontend, kompresi)
        → API Gateway (validasi format/ukuran, consent, rate limit)
        → Object Storage sementara
        → Queue → Layanan Analisis AI (outfit / makeup / kualitas)
        → Hasil analisis (atribut + confidence) → [opsional: koreksi manual pengguna]
        → Recommendation Engine (filter kelayakan + skoring katalog)
        → Tiga rekomendasi + alasan
        → Layar Hasil → Details → Tutorial → View Dyson Product
        → Save Style (localStorage) → Analytics
        → Foto dihapus otomatis (TTL ≤ 24 jam)
```

### 10.3 Model Data (Entitas Utama)
| Entitas | Atribut Kunci |
|---|---|
| `analysis_session` | id, created_at, analysis_type (outfit/makeup/complete), preferences (JSON: hair_type, hair_length, occasion, style_preference), status, expires_at |
| `uploaded_photo` | id, session_id, category (outfit/makeup/complete), storage_key, mime, size, quality_flags[], expires_at |
| `ai_analysis_result` | id, session_id, factor (outfit/makeup), attributes (JSON: dominant_colors[], style, details), confidence, source (ai/user), edited_at |
| `hair_profile` | gender, gender_confidence, gender_source, hair_length, hair_length_confidence, hair_length_source, hair_ext, signals, auto{gender, hair_length} — disimpan di state/sesi, dapat dikoreksi manual |
| `hairstyle` | id, name, slug, description, image_url, supported_analysis_types[], outfit_tags[], makeup_tags[], hair_types[], hair_lengths[], occasions[], style_preferences[], difficulty, duration_minutes, is_active |
| `hairstyle_reason_template` | id, hairstyle_id, factor, condition (JSON), template_text |
| `styling_guide` | id, hairstyle_id, device_id, steps[] (order, instruction, duration), tips[] |
| `dyson_device` | id, name, model, image_url, description, functions[], product_url, is_active |
| `accessory` | id, name, image_url, description, device_id, is_active |
| `hairstyle_device` | hairstyle_id, device_id, accessories[], is_primary |
| `recommendation_rule` | id, analysis_type, factor, condition (JSON), weight, threshold, is_active |
| `recommendation_result` | id, session_id, hairstyle_id, score, rank, reasons[], is_closest_alternative |
| `feedback` | id, result_id, hairstyle_id, rating (up/down), created_at |
| `favorite` (localStorage) | hairstyle_id, name, image_url, devices[{id, name}], guide{steps[], tips[]}, saved_at |

### 10.4 Kontrak API Ringkas
| Method & Endpoint | Fungsi |
|---|---|
| `POST /api/analyses` | Membuat sesi analisis: menerima `analysis_type`, preferensi, dan referensi foto yang sudah diunggah. |
| `POST /api/uploads` | Unggah foto (multipart) → validasi format/ukuran/kualitas, kembalikan `upload_id`. |
| `GET /api/analyses/{id}` | Status analisis (processing/success/failed) beserta hasil analisis atribut & confidence. |
| `POST /api/analyses/{id}/retry` | Menjalankan ulang analisis dengan input yang sama (Try Again). |
| `PATCH /api/analyses/{id}/results` | Menyimpan koreksi manual atribut hasil analisis (Apply Changes). |
| `POST /api/analyses/{id}/recommendations` | Menghitung/mengambil tiga rekomendasi berdasarkan hasil analisis terkini. |
| `GET /api/hairstyles/{slug}` | Detail hairstyle + produk Dyson + aksesori + panduan styling. |
| `GET /api/devices/{slug}` | Detail produk Dyson ( untuk View Dyson Product ). |
| `POST /api/feedback` | Mengirim umpan balik Cocok/Tidak Cocok. |
| `/api/admin/*` | CRUD katalog hairstyle, produk, aksesori, aturan bobot, dashboard (butuh autentikasi admin). |

---

## 11. Desain UX/UI

### 11.1 Prinsip Desain
- Bersih, modern, terasa premium dan ramah, selaras dengan identitas merek Dyson.
- Mobile-first; setiap layar memiliki satu aksi utama yang jelas.
- Transparan: jelaskan apa yang sedang diproses dan mengapa rekomendasi diberikan.
- Jujur: tampilkan tingkat keyakinan, label "Alternatif Terdekat", dan disclaimer; hindari klaim berlebihan.
- Dapat dipulihkan: error tidak menghapus input pengguna.

### 11.2 Ringkasan Tampilan per Layar
| Layar | Elemen Kunci | Aksi Utama |
|---|---|---|
| S-01 Homepage | Hero, 3 langkah cara kerja, 3 kartu contoh rekomendasi, FAQ singkat, footer privasi | Get Started |
| S-02 Choose Your Style | 3 kartu pilihan analisis dengan ikon & deskripsi (tanpa pemilih Wanita/Pria), banner deteksi otomatis | Pilih jenis analisis → lanjut |
| S-03 Upload Your Photo | Panduan foto, area unggah (drag & drop/kamera), pratinjau, status validasi; analisis otomatis setelah foto siap | Continue |
| S-04 Personalize Your Hairstyle (opsional) | 4 grup pilihan tanpa gender (Hair Type, Hair Length, Occasion, Style Preference), hint panjang terdeteksi | Simpan preferensi |
| S-05 AI Photo Analysis | Stepper progres; state error + Try Again; kartu Profil Rambut Terdeteksi Otomatis (koreksi gender & panjang) + panel ringkasan hasil AI yang dapat diedit (warna, gaya, confidence) + Apply Changes | Try Again / Apply Changes / lanjut |
| S-06 Hairstyle Recommendation | 3 kartu (nomor, gambar, nama, skor, alasan, badge Profil, View Details), catatan aturan ketat, kotak alternatif terdekat; modal **Hasil Akhir** Virtual Try-On terbuka otomatis setelah upload | View Details / Try Another Style / Edit Rambut Sekarang |
| S-07 Hairstyle Details | Gambar, nama, deskripsi, alasan, produk Dyson, tombol tutorial | View Styling Tutorial / Save Style |
| S-08 Dyson Styling Tutorial | Produk, aksesori, langkah bernomor, tips, disclaimer | View Dyson Product / Save Style |
| S-09 My Favorites | Daftar favorit tersimpan, kosong-state | Buka detail / hapus |
| S-10 Finish | Ringkasan aksi | Save Style / Try Another Style / Back to Home |
| S-11 Privasi & FAQ | Kebijakan privasi, FAQ | Kembali |
| S-12 Panel Admin | Tabel & form katalog, aturan, dashboard | Simpan perubahan |

### 11.3 State Utama yang Wajib Ditangani
Loading, empty (mis. belum ada favorit), error validasi, error jaringan, error AI (Try Again), hasil dengan confidence rendah (disarankan koreksi manual), alternatif terdekat, katalog tidak mencukupi, sukses, favorit tersimpan, `localStorage` tidak tersedia.

---

## 12. Rencana Rilis & Milestone

| Fase | Durasi | Deliverable |
|---|---|---|
| **Discovery & Riset** | Minggu 1–2 | Riset pengguna, benchmark, finalisasi alur & kebutuhan, arsitektur informasi. |
| **Design & Prototyping** | Minggu 2–4 | Wireframe, high-fidelity UI untuk S-01 s.d. S-12, prototipe interaktif, user testing awal. |
| **Pengembangan Backend & AI** | Minggu 4–9 | Pipeline analisis (outfit, makeup, kualitas foto), recommendation engine, API, katalog awal (≥ 30 hairstyle, 4 alat Dyson + aksesori). |
| **Pengembangan Frontend & Admin** | Minggu 6–10 | Seluruh layar pengguna, favorit localStorage, panel admin, integrasi analytics. |
| **QA & UAT** | Minggu 10–11 | Pengujian fungsional seluruh alur & percabangan, performa, keamanan, aksesibilitas, UAT. |
| **Soft Launch & Iterasi** | Minggu 12 | Rilis terbatas, pemantauan KPI, perbaikan. |
| **Public Launch** | Minggu 13 | Rilis publik + kampanye. |

---

## 13. Kriteria Penerimaan (Acceptance Criteria)

| Kode | Kriteria | Langkah Alur |
|---|---|---|
| AC-01 | Homepage menampilkan penjelasan singkat, minimal 3 contoh rekomendasi hairstyle, dan tombol **Get Started** yang membuka Choose Your Style. | 1 → 2 |
| AC-02 | Choose Your Style menampilkan tiga pilihan (Match My Outfit, Match My Makeup, Match My Complete Look) dan pilihan tersimpan serta memengaruhi langkah berikutnya. | 2 |
| AC-03 | Upload Photo menerima JPG/PNG/WEBP ≤ 10 MB, menolak file tidak valid dengan pesan spesifik, dan meminta unggah ulang. Untuk Complete Look, pengguna dapat mengunggah 1 foto gabungan atau 2 foto terpisah. | 3 |
| AC-04 | Analyze My Style tidak memproses data bila ada field wajib yang kosong; kolom yang belum diisi ditandai dengan jelas. | 4 |
| AC-05 | Setelah Analyze My Style, halaman menampilkan **tepat tiga** rekomendasi hairstyle berurutan, masing-masing dengan gambar referensi, nama, skor, minimal 2 alasan yang merujuk data pengguna, dan tombol **View Details**. | 5 → 6 |
| AC-06 | Waktu analisis dari Analyze My Style hingga rekomendasi tampil ≤ 30 detik pada 90% permintaan untuk seluruh jenis analisis. | 5 |
| AC-07 | Jika AI gagal, pengguna melihat pesan kesalahan dan tombol **Try Again** yang mengulang analisis tanpa unggah ulang; jika hasil AI kurang tepat, pengguna dapat mengoreksi atribut dan rekomendasi dihitung ulang. | 5 |
| AC-08 | Bila tidak ada hairstyle yang cocok dengan seluruh preferensi, sistem menampilkan tiga alternatif terdekat berlabel dan penjelasan keterbatasan. | 5 → 6 |
| AC-09 | View Details menampilkan nama, gambar, deskripsi, alasan kecocokan, produk Dyson, dan tombol **View Styling Tutorial**; tutorial menampilkan produk, aksesori, langkah styling, tips, dan tombol **View Dyson Product** yang membuka halaman produk di tab baru. | 7 → 8 |
| AC-10 | Save Style menyimpan hairstyle, gambar, produk Dyson, dan panduan styling ke `localStorage`; favorit tetap ada setelah browser dibuka ulang; tidak ada data pribadi yang tersimpan. | 9 |
| AC-11 | Try Another Style membuka Choose Your Style dengan preferensi sebelumnya sebagai default dan tanpa memakai ulang foto sebelumnya; Back to Home membuka Homepage. | 10 |
| AC-12 | Foto pengguna terhapus otomatis ≤ 24 jam; seluruh layar lolos audit aksesibilitas dasar (WCAG 2.1 AA) dan tampil baik pada viewport 375 px, 768 px, dan 1440 px. | Non-fungsional |
| AC-13 | Choose Your Style & Ubah preferensi tidak memiliki pemilih gender; mengunggah foto pria/wanita tanpa memilih gender menghasilkan profil yang benar (dapat dikoreksi manual), 3 rekomendasi sejenis (pria hanya pria, wanita hanya wanita), dan panjang rambut terdeteksi dipertahankan ketat di rekomendasi. | 2 → 5 → 6 |
| AC-14 | Setelah foto unggahan nyata dianalisis, modal **Hasil Akhir** terbuka sendiri dan—bila API key tersimpan serta opsi otomatis aktif—rambut di foto langsung diubah sesuai rekomendasi teratas tanpa klik tambahan; prompt memuat klausa gender & panjang; pengguna pria tidak pernah mendapat prompt/gaya rambut wanita; tanpa API key tidak ada panggilan API. | 6 |

---

## 14. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Akurasi analisis AI rendah pada foto berkualitas buruk/pencahayaan minim | Rekomendasi tidak relevan | Panduan foto, validasi kualitas, confidence score, **koreksi manual hasil analisis** (FR-49), opsi unggah ulang. |
| Waktu proses AI melebihi target | Pengguna meninggalkan halaman | Queue & paralelisasi, kompresi di klien, timeout + retry, indikator progres bertahap. |
| Kekhawatiran privasi pengguna | Rendahnya adopsi | Consent eksplisit, penjelasan privasi ringkas, TTL foto ≤ 24 jam, tidak ada data pribadi di localStorage. |
| Bias model AI (warna kulit, jenis rambut tertentu) | Ketidakadilan & reputasi | Uji coba lintas kelompok pengguna, evaluasi berkala, koreksi aturan, human review sampel. |
| Deteksi otomatis gender/panjang rambut keliru pada sebagian foto | Rekomendasi & try-on tidak sesuai | Kartu Profil menampilkan keyakinan & sumber sinyal, tombol koreksi manual (gender & panjang), aturan tidak mengarang panjang bila wajah tidak terdeteksi; kalibrasi 29 foto referensi (gender 28/29 benar). |
| Katalog terbatas sehingga sering muncul "Alternatif Terdekat" | Kepercayaan menurun | Katalog awal ≥ 30 hairstyle yang mencakup seluruh kombinasi hair type × hair length × occasion; evaluasi cakupan katalog berkala. |
| Rekomendasi produk terasa terlalu "menjual" | Kepercayaan menurun | Rekomendasi berbasis kebutuhan nyata, tampilkan alasan & disclaimer, hindari klaim berlebihan. |
| Data favorit hilang (pengguna menghapus data browser / ganti perangkat) | Pengalaman pengguna | Jelaskan bahwa favorit tersimpan di browser perangkat ini; sinkronisasi akun masuk roadmap fase berikutnya. |
| Ketergantungan pada API pihak ketiga | Biaya & ketersediaan | Abstraksi layanan AI, fallback provider, pemantauan biaya & kuota. |
| Ketidakpatuhan data pribadi | Sanksi hukum | Review legal, DPA dengan vendor, data minimization, audit keamanan. |

---

## 15. Pertanyaan Terbuka

1. Sumber teknologi AI: model internal atau API pihak ketiga (mana yang dipilih)?
2. Apakah "foto diri" boleh digunakan pada mode Match My Outfit, atau wajah akan di-blur sebelum disimpan?
3. Berapa jumlah awal hairstyle & produk yang harus tersedia saat peluncuran (usulan: ≥ 30 hairstyle, 4 alat Dyson + aksesori)?
4. Apakah konten panduan styling & tips ditulis manual oleh tim atau dibangkitkan LLM dengan review editor?
5. Apakah halaman "View Dyson Product" mengarah ke situs resmi Dyson atau halaman produk internal?
6. Apakah umpan balik "Cocok/Tidak Cocok" wajib ada di MVP atau dapat ditunda?
7. Bahasa tambahan apa yang diprioritaskan setelah Bahasa Indonesia?

---

## 16. Lampiran

### 16.1 Contoh Katalog Hairstyle Awal
| Hairstyle | Cocok untuk Analysis Type | Hair Type | Hair Length | Occasion | Style Preference | Produk Dyson Utama |
|---|---|---|---|---|---|---|
| **Soft Waves** | Outfit, Makeup, Complete Look | Wavy, Straight | Medium, Long | Daily, Dinner, Party | Natural, Elegant | Dyson Airwrap (barrel 30 mm) |
| **Sleek Straight** | Outfit, Makeup, Complete Look | Straight, Wavy | Short, Medium, Long | Work, Dinner | Natural, Elegant | Dyson Airstrait / Corrale |
| **Voluminous Blowout** | Outfit, Makeup, Complete Look | Straight, Wavy | Medium, Long | Party, Wedding, Dinner | Elegant, Glamorous | Dyson Airwrap (round volumizing brush) / Supersonic |
| **Low Bun** | Outfit, Complete Look | Straight, Wavy, Curly | Medium, Long | Work, Daily, Wedding | Natural, Elegant | Dyson Corrale / Supersonic |
| **Hollywood Waves** | Makeup, Complete Look | Straight, Wavy | Medium, Long | Wedding, Party | Glamorous, Elegant | Dyson Airwrap (barrel 40 mm) |
| **Defined Curls** | Outfit, Makeup, Complete Look | Curly | Short, Medium, Long | Daily, Party, Wedding | Natural, Glamorous | Dyson Supersonic (diffuser) |
| **Messy Bun** | Outfit, Complete Look | Wavy, Curly | Medium, Long | Daily, Work | Casual, Natural | Dyson Airwrap |
| **Slicked High Ponytail** | Makeup, Complete Look | Straight, Wavy | Medium, Long | Party, Dinner | Glamorous | Dyson Corrale |

> Catatan: daftar di atas adalah contoh untuk katalog awal; pemetaan akhir akan difinalisasi bersama tim produk & pemasaran Dyson berdasarkan spesifikasi resmi produk.

### 16.2 Contoh Produk Dyson & Aksesori
| Produk | Fungsi Utama | Contoh Hairstyle Terkait | Aksesori Umum |
|---|---|---|---|
| **Dyson Airwrap** | Menata rambut dengan udara (Coanda): curling, waving, smoothing, volumizing. | Soft Waves, Voluminous Blowout, Hollywood Waves, Messy Bun | Barrel 30 mm / 40 mm, Coanda smoothing dryer, soft smoothing brush, round volumizing brush |
| **Dyson Supersonic** | Mengeringkan rambut cepat dengan kontrol panas & pengaturan aliran udara. | Defined Curls, volume di akar rambut, blow-dry | Diffuser, concentrator nozzle, gentle air attachment |
| **Dyson Corrale** | Penata rambut dengan pelat fleksibel untuk smoothing & curling. | Sleek Straight, Slicked High Ponytail, Low Bun | — |
| **Dyson Airstrait** | Meluruskan rambut basah/kering dengan udara, tanpa pelat panas. | Sleek Straight, natural straight blowout | — |

### 16.3 Skema Data Favorit (localStorage)
```json
{
  "key": "dyson_stylematch_favorites_v1",
  "value": [
    {
      "hairstyle_id": "soft-waves",
      "name": "Soft Waves",
      "image_url": "/assets/hairstyles/soft-waves.jpg",
      "devices": [{ "id": "dyson-airwrap", "name": "Dyson Airwrap" }],
      "guide": {
        "steps": ["...", "..."],
        "tips": ["...", "..."]
      },
      "saved_at": "2026-12-22T10:00:00Z"
    }
  ]
}
```
