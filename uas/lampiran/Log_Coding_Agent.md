# Lampiran A — Log Penggunaan Coding Agent

Dokumen ini mencatat penggunaan **AI coding agent** (OpenCode — agen terminal dengan model DeepSeek V4.1 Flash) selama pengerjaan proyek UAS *AI dalam Bisnis*: **Dyson AI StyleMatch**. Seluruh kode aplikasi dikembangkan melalui percakapan dengan agen; mahasiswa berperan sebagai pemberi masalah bisnis, penentu kebutuhan, penguji, dan pemberi koreksi.

## A.1 Alat dan Lingkungan

| Komponen | Keterangan |
|---|---|
| Coding agent | OpenCode (CLI/desktop) — mode *code mode* dengan tool baca/tulis berkas, shell PowerShell, dan browser review |
| Model | DeepSeek V4.1 Flash (`deepseek-flash`) |
| Sistem operasi | Windows 11, PowerShell 5.1 |
| Perkakas pendukung | Chrome headless + Chrome DevTools Protocol (uji & tangkapan layar), pandoc + Chrome (PDF), git 2.56, Poppler `pdftotext` |
| Bahasa/framework aplikasi | HTML, CSS, JavaScript (vanilla, tanpa build step); TensorFlow.js 4.20 (MobileNet + BlazeFace) |
| Lokasi repositori | folder proyek `pakk yuda 3/` (git, branch `main`) |

## A.2 Alur Kerja Bersama Agent

1. **Memahami soal & memilih kasus** — membaca soal UAS (PDF) menggunakan `pdftotext`, memetakan luaran yang diminta (laporan 15 halaman, kode, log, slide, aplikasi berjalan).
2. **Menyusun PRD** — meminta agen menulis PRD lengkap (masalah, persona, alur, kebutuhan fungsional bernomor, arsitektur, metrik) dan mengekspornya ke PDF.
3. **Iterasi alur sistem** — memasukkan alur sistem versi dosen/pengguna (10 langkah + percabangan), meminta PRD ditulis ulang agar konsisten dengan alur.
4. **Membangun aplikasi** — meminta agen membangun website statis yang bisa dijalankan lokal: katalog, mesin rekomendasi, ilustrasi, halaman, favorit, admin.
5. **Iterasi fitur berdasarkan umpan balik** — kamera, analisis otomatis setelah foto, katalog 20 gaya (kemudian 18 gaya) + foto referensi, penghapusan FAQ, background hero.
6. **Verifikasi** — agen menulis tes otomatis (unit, end-to-end, kamera, AI) dan menjalankannya di Chrome headless; setiap kegagalan diperbaiki lalu diuji ulang.
7. **Memperkuat fitur AI** — mengganti analisis heuristik menjadi model TensorFlow.js nyata (MobileNet + BlazeFace) beserta evaluasi kuantitatif.
8. **Dokumentasi & luaran** — laporan, slide, log ini, repositori git dengan riwayat commit.

## A.3 Prompt Penting, Hasil, dan Perbaikan

| # | Prompt / instruksi pengguna (ringkas) | Hasil dari agent | Perbaikan / catatan |
|---|---|---|---|
| 1 | "Nama Sistem: Dyson AI StyleMatch … buatkan saya PRD-nya" | PRD v1 lengkap (16 bagian) dalam Markdown | Iterasi berikutnya menyesuaikan dengan alur sistem yang diberikan pengguna |
| 2 | "buat pdfnya" | PDF 17 halaman dari PRD (pandoc → HTML+CSS → Chrome headless print-to-pdf) | Cover & daftar isi ditambahkan; judul ganda dirapikan |
| 3 | Alur sistem 10 langkah + percabangan + "ulang buat PRD yang benar" | PRD v2.0 (33 halaman): alur utama, alur proses, 8 percabangan (BR-01…BR-08), FR-01…FR-126, matriks ketertelusuran, kontrak API | Bobot rekomendasi per jenis analisis, aturan koreksi manual, skema favorit `localStorage` |
| 4 | "buatkan saya websitenya" | Aplikasi web statis `site/`: 14 hairstyle, mesin skoring, halaman lengkap, admin, 64 tes unit + 62 tes e2e | Bug ilustrasi SVG tidak tampil (atribut `d` path tidak dibungkus `<path>`) diperbaiki; ikon `tips-box` terlalu besar; tautan produk dirapikan |
| 5 | "buat agar dapat mengakses kamera dan tidak hanya mengunggah foto saja" | Modal kamera `getUserMedia`: pratinjau, jepret, ganti kamera, Esc/Batal, penanganan izin ditolak; 23 tes e2e kamera dengan kamera palsu Chrome | Batas resolusi hasil kamera dilonggarkan (mengikuti perangkat); stream dihentikan saat modal ditutup |
| 6 | "buat agar setelah mengunggah foto atau berfoto langsung muncul rekomendasi hairstyle-nya" | Analisis otomatis 0,7 detik setelah foto valid → langsung `#/results`; preferensi jadi opsional (skor netral 0,6); tombol Ubah preferensi & Koreksi hasil analisis di halaman hasil | Tes e2e disesuaikan (64 → 73 pemeriksaan); alur `try-another` tetap menyimpan preferensi |
| 7 | Gambar "Popular Hairstyle Names for Women" + "mana yang cocok dengan outfit atau makeup mereka" | Katalog 20 gaya awal (Bob Cut … Bangs; Curly Hair & Afro kemudian dihapus sehingga 18 gaya) dengan foto referensi per gaya, halaman Katalog berisi filter acara & label "Cocok dengan outfit / makeup", bagian "Cocok untuk" di halaman detail | Foto 300×300 diunduh dari sumber infografis (vocabineer.com) dan disimpan lokal `assets/hairstyles/`; kredit dicantumkan; SVG cadangan dipertahankan |
| 8 | "hilangkan bagian Pertanyaan yang sering diajukan" | Section FAQ dihapus dari Homepage; halaman privasi tidak lagi memuat FAQ | CSS `.faq` dibersihkan; tes tetap lulus |
| 9 | "masukkan gambar-gambar itu sesuai yang direkomendasikan AI" | Foto referensi gaya tampil di kartu rekomendasi (rasio 1:1), detail, tutorial, favorit, katalog, dan hero | 3 pemeriksaan e2e baru: foto katalog, kartu hasil, dan detail termuat |
| 10 | Gambar banner Dyson Corrale + "jadikan background… hilangkan teks Unggah foto outfit…" | Hero memakai background foto (1920×700), teks navy, kolase lama & paragraf lead dihapus | Karena lampiran chat tidak bisa dibaca sebagai berkas, banner disusun dari foto kampanye Dyson yang sama lalu latarnya diperluas; README menjelaskan cara menimpa `assets/hero-bg.jpg` |
| 11 | "lanjutkan sesuai soal UAS" | (a) Fitur AI nyata: TensorFlow.js MobileNet + BlazeFace; (b) evaluasi model; (c) laporan 15 halaman; (d) slide; (e) log ini; (f) repositori git | Lihat bagian A.4 untuk kendala teknis yang ditemukan dan solusinya |
| 12 | Gambar 17+ gaya makeup (Korean, Clean Girl, Latina, Igari, Y2K, Grunge, Doll, Vanilla, Douyin, Soft, Downtown, Latte, Coquette, Natural, Gyaru, Baddie, Dark Feminine) + "analisis rekomendasi hairstyle berdasarkan makeup dan buat akurat" | Taksonomi makeup diperluas dari 4 → **17 gaya**; analyzer makeup ditulis ulang: 11 fitur per area wajah (lipRed, lipSat, lipLight, gloss, smoke, shimmer, blush, warmth, brow, brightness, contrast) memakai kotak wajah & landmark BlazeFace; 17 profil gaya + aturan dominasi bibir; setiap gaya dipetakan ke hairstyle yang cocok; UI menampilkan chip ciri + 3 kandidat; 4 tes baru (profil ideal 17/17, noise ±0,08 = 99%, cakupan ≥ 4 hairstyle/gaya) | Kanvas analisis dinaikkan 96 → 160 px; aturan dominasi bibir ditambahkan setelah uji sintetis menunjukkan bibir merah pekat sempat terbaca "natural"; hairstyle gyaru/downtown/latina ditambah agar tiap gaya punya ≥ 4 rekomendasi; e2e disesuaikan (pilih "baddie"); 96 unit · 73 e2e · 23 kamera · 13 AI lulus |
| 13 | Gambar jenis-jenis outfit (15 potongan bawahan: wide leg pants … cargo pants; 12 aesthetic: Stockholm, Streetwear, Vintage, Gothic, Cowgirl, Rich girl, Clean girl, Coquette, Baddie, Old money, Cottage girl, Baggy; 10 Vogue inspo: City Girl, Soft Casual, Y2K Chic, Urban Edge, Sporty Luxe, Romantic Minimal, Casual Cool, Preppy Girl, Dreamy Dress, Street Style) + "buat agar macam-macam outfit ini memberikan analisis rekomendasi hairstyle yang lebih akurat" | Taksonomi outfit 9 → **21 gaya outfit** + **21 jenis potongan outfit**; analyzer outfit ditulis ulang: 13 fitur warna outfit + suara label pakaian MobileNet (35%) + profil 21 gaya; potongan outfit memberi bonus +8 poin; pemetaan 38 kelas ImageNet → 21 gaya; label/hook alasan 21 gaya; UI menampilkan 5 chip ciri outfit, 3 kandidat, dropdown gaya & potongan; 6 tes baru (profil ideal 21/21, noise ±0,08 = 97,7%, cakupan ≥ 4 hairstyle/gaya, ≥ 3 hairstyle/potongan, bonus item) | `wig` dihapus dari pemetaan agar foto potret tidak menghasilkan suara outfit palsu; label lama (formal/casual/…) diganti gaya baru; screenshot, laporan, slide, lampiran, README diperbarui; 104 unit · 73 e2e · 23 kamera · 13 AI lulus |
| 14 | "hilangkan afro dan curly hair" | Hapus hairstyle **Curly Hair** dan **Afro** dari katalog (20 → 18 gaya), ilustrasi SVG cadangan, daftar foto, aksesori `afro-pick`, serta foto `curly-hair.jpg` & `afro.jpg`; pemetaan `low-ponytail` ditambah gaya makeup *latina* & outfit *cowgirl* agar tiap gaya tetap punya ≥ 4 hairstyle; tes unit (100 lulus; expected names 18, cek tidak ada curly-hair/afro, katalog 18 foto/SVG, closest memakai Pixie Cut), e2e (73 lulus; katalog 18 kartu/foto/nama), kamera (23) & AI e2e (13) lulus; evaluasi AI dijalankan ulang pada 18 foto (17/18 wajah = 94,4%, 0 deteksi palsu, 313 ms; makeup 10 gaya, outfit 7 gaya, 10/18 memakai suara MobileNet); screenshot, laporan, slide, lampiran, README diperbarui | 18 hairstyle, 18 foto, 13 aksesori, total 209 pemeriksaan lulus |
| 15 | 3 gambar referensi hairstyle (25 Styling Short Hair: Classic Bob … Half Tuck; Velora Beauty 25 gaya panjang/kepang/updo; 1 lembar 16 gaya long/updo) + "tambahkan macam macam hair styling ini agar lebih luas lagi dan makin akurat kecocokan dan dapat membuat puas pengguna" | Katalog diperluas **18 → 72 hairstyle**: 54 gaya baru (19 short dari gambar 25 Styling Short Hair setelah gaya yang sudah ada dilewati, 19 long/kepang/updo dari Velora Beauty, 16 long/updo dari lembar ketiga); tiap gaya diberi metadata lengkap (tag 21 gaya outfit, 17 gaya makeup, 21 potongan outfit, jenis & panjang rambut, acara, preferensi, perangkat Dyson, aksesori, langkah, tips); 54 foto referensi dipotong dari gambar pengguna (300×300, JPG) dan ditambahkan ke `PHOTO_IDS`; ilustrasi SVG cadangan dibuat bervariasi & unik per id; tes diperbarui (208 unit, 73 e2e, 23 kamera, 13 AI); evaluasi AI diulang pada 72 foto (62/72 wajah = 86,1%, 0 deteksi palsu, 530 ms; makeup 11 gaya, outfit 13 gaya, 48/72 memakai suara MobileNet); screenshot, laporan, slide, lampiran, README diperbarui | 72 hairstyle, 72 foto, 13 aksesori, 317 pemeriksaan lulus |
| 16 | "perbaiki segala foto foto hasil rekomendasi menjadi HD ... seperti foto foto pada katalog awal yang nampak jelas, HD, dan bagus" | 54 foto gaya baru dipotong ulang dari sumber asli pada resolusi native, di-upscale **4× dengan Real-ESRGAN x4plus** (ncnn Vulkan, GPU AMD Radeon), lalu diturunkan ke 300×300 JPEG kualitas 92; 14 kotak crop dirapatkan agar tidak ada sisa tepi petak tetangga; foto lama 18 gaya tidak diubah; e2e 73 lulus; evaluasi AI diulang pada foto HD (62/72 wajah = 86,1%, 0 deteksi palsu, 530 ms; makeup 11 gaya, outfit 13 gaya, 48/72 memakai suara MobileNet — naik dari 60/72 dan 42/72); laporan, slide, lampiran, README diperbarui | 54 foto HD 300×300, 317 pemeriksaan lulus |
| 17 | 3 gambar referensi baru: "2026 Viral Hairstyle Ideas" (12 gaya), "Top 10 Hairstyles" (9 tile), "20 Peinados para cabello corto lacio" (20 gaya) + "ubah foto foto yang di katalog menjadi ini namun jangan hapus foto yang paling awal saya kirim, tapi ubah dan hapus foto yang tadi saya kirim ubah dengan yang saya berikan sekarang dan saat di masukkan di katalog saya mau konsep dll nya sama seperti foto yang awal saya kirimkan itu" | 54 gaya/foto dari 3 lembar sebelumnya dihapus seluruhnya; 18 gaya awal beserta foto aslinya tidak diubah; ditambahkan **32 gaya baru** dari 3 lembar referensi baru (12 dari 2026 Viral; 5 dari Top 10 yang belum ada: Soft Curls, Braided Style, Beach Waves, Side Braid, Volume Open Hair; 15 dari 20 Peinados yang belum ada; duplikat seperti Messy Bun, High Ponytail, Low Bun, Half Up Half Down, Space Buns, Top Knot, Low Ponytail dilewati karena sudah ada di 18 gaya awal). Setiap gaya baru diberi konsep dan metadata lengkap seperti gaya awal (deskripsi, tag 21 gaya outfit, 17 gaya makeup, 21 potongan, jenis & panjang rambut, acara, preferensi, perangkat Dyson, aksesori, langkah, tips). Foto diambil dari tile utuh tanpa label, di-upscale 4× Real-ESRGAN lalu ditempatkan utuh di kanvas 300×300 berlatar blur sehingga tidak ada rambut yang terpotong; generasi foto AI Pollinations untuk 54 gaya lama dihentikan. Tes diperbarui (164 unit, 73 e2e, 23 kamera, 13 AI); evaluasi AI pada 50 foto (46/50 wajah = 92%, 0 deteksi palsu, 478 ms; makeup 11 gaya, outfit 11 gaya, 38/50 memakai suara MobileNet); laporan, slide, lampiran, README diperbarui | 50 hairstyle (18 lama + 32 baru), 50 foto, 13 aksesori, 273 pemeriksaan lulus |
| 18 | "buat rekomendasinya itu agar jika pengguna memiliki rambut panjang maka yang di rekomenkan hairstyling yang rambut panjang saja jika pengguna memiliki rambut pendek maka rambut pendek saja yang di rekomenin" | Aturan **panjang rambut ketat** di `engine.js`: bila Hair Length dipilih (Short/Medium/Long), kandidat dibatasi ke `pool` hairstyle yang `hairLengths`-nya memuat panjang tersebut—berlaku juga untuk mode **Alternatif Terdekat**; tanpa pilihan panjang tetap tanpa filter. Catatan Alternatif Terdekat menyebut batas panjang. Teks bantuan di halaman Ubah preferensi (app.js) diperbarui. Tes: 540 kombinasi kini juga memverifikasi setiap item mendukung panjang terpilih; 5 tes baru (long hanya long, short hanya short, medium hanya medium, tanpa pilihan → 3 gaya, Alternatif Terdekat tetap menghormati panjang); tes closest & katalog < 3 disesuaikan | 169 unit · 73 e2e · 23 kamera · 13 AI = **278 pemeriksaan lulus**; sebaran pendukung panjang: short 19, medium 47, long 32 gaya; laporan, slide, tabel uji (TC-38), README diperbarui |

## A.4 Kendala Teknis dan Solusinya

| Kendala | Penyebab | Solusi |
|---|---|---|
| Ilustrasi hairstyle tidak tampil di hero (hanya wajah) | Nilai `back/front` di `art.js` berupa data path (`M200 …`) yang dicetak langsung tanpa elemen `<path>` | Fungsi `hairShape()` membungkus data path menjadi `<path d="…" fill="url(#hair)"/>`; diperiksa lewat halaman galeri tangkapan layar |
| Ikon informasi raksasa di kotak "Pengaruh koreksi Anda" | SVG inline tanpa ukuran di dalam `.tips-box` | Aturan CSS `.tips-box svg { width:18px; height:18px }` dan `.field-error-msg svg` |
| Tangkapan layar mobile tampak terpotong | Jendela headless Chrome memiliki lebar minimum ±500 px saat `--window-size=390` | Pengujian mobile memakai emulasi perangkat CDP (`Emulation.setDeviceMetricsOverride`, `mobile=true`); hasil: `scrollWidth = 390` tanpa overflow |
| Foto katalog bawah tidak termuat pada tes | Atribut `loading="lazy"` menunda pemuatan gambar di luar viewport | `loading="lazy"` dihapus untuk 20 foto katalog (± 20 KB per foto) |
| Validasi resolusi menolak foto kamera 640×480 | Aturan unggahan minimum 512×512 px | Aturan terpisah untuk hasil kamera (sisi terpanjang ≥ 640, sisi terpendek ≥ 240) |
| Tes kamera gagal setelah flag GPU diubah | `--use-fake-device-for-media-stream` tidak stabil dengan SwiftShader | Tes kamera dijalankan dengan `--disable-gpu` tambahan; 23/23 lulus |
| Pemuatan model MobileNet macet di Chrome headless | Model GraphDef tanpa `"format":"graph-model"`; model besar lambat pada backend WebGL perangkat lunak (SwiftShader) | Model diganti ke MobileNet v1 α0.25 format **Layers** (1,8 MB, 55 shard) dan dimuat via `tf.loadLayersModel`; backend otomatis `cpu` bila renderer terdeteksi perangkat lunak/headless |
| Probabilitas MobileNet α0.25 sangat tersebar (top-1 < 1%) | Kapasitas model kecil (α = 0,25) | Sinyal gaya diambil dari **label pakaian pada 3 peringkat teratas** (bukan ambang probabilitas); bila tidak ada, sistem memakai heuristik piksel dan menuliskannya di UI |
| `web_search`/situs Dyson memblokir PowerShell (403) | Proteksi bot | Halaman Dyson diambil lewat alat `webfetch`; aset gambar dari `dyson-h.assetsadobe2.com` diunduh langsung |
| Git dan Node.js belum terpasang | Lingkungan bersih | Git dipasang via `winget` (berhasil). Instalasi Node.js dibatalkan oleh UAC, sehingga server tetap memakai `serve.ps1` (HttpListener). Buffer berlebih dihindari—server terbukti melayani 4 shard paralel dalam 308 ms |
| PDF soal UAS tidak bisa dibaca langsung oleh model | Keterbatasan input PDF | Soal diekstrak dengan `pdftotext -layout` |

## A.5 Contoh Prompt yang Terstruktur (pola yang dipakai)

Pola instruksi yang paling efektif selama proyek:

```
Konteks : Aplikasi web statis di folder site/ (index.html, js/app.js, js/engine.js, js/catalog.js, js/art.js).
Tugas   : <perubahan yang diinginkan, satu kalimat>
Batasan : Jangan ubah alur lain; pertahankan kompatibilitas file://; jangan tambah dependensi.
Kriteria selesai : <perilaku yang bisa diuji> + jalankan tests\run-tests.ps1 dan tests\run-e2e.ps1.
```

Contoh nyata (diringkas): *"Setelah unggah/berfoto, analisis berjalan otomatis dan rekomendasi langsung tampil; preferensi jadi opsional; tes e2e diperbarui."* Hasil: agent mengubah `app.js` (timer otomatis, `save-prefs`), `engine.js` (skor netral 0,6 untuk preferensi kosong), dan memperbarui 73 pemeriksaan e2e.

## A.6 Peran Mahasiswa vs Agent

| Aspek | Mahasiswa | Coding agent |
|---|---|---|
| Pemilihan perusahaan & masalah bisnis | ✔ | — |
| Keputusan fitur (kamera, rekomendasi otomatis, 18 gaya, hero, hapus FAQ) | ✔ | — |
| Penulisan PRD, kode, tes, laporan awal | mengarahkan & mereview | ✔ |
| Verifikasi terhadap soal UAS & rubrik | ✔ | membantu (checklist, tes otomatis) |
| Pemahaman kode untuk tanya jawab | ✔ (wajib) | menjelaskan struktur kode saat diminta |

> Catatan integritas: seluruh penggunaan agent didokumentasikan apa adanya. Tidak ada kode dari proyek mahasiswa lain yang disalin; pustaka pihak ketiga yang dipakai (TensorFlow.js, model MobileNet & BlazeFace, foto referensi vocabineer.com, foto kampanye Dyson) disebutkan sumbernya di laporan dan README.
