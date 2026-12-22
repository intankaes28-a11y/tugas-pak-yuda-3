# Lampiran B — Tabel Pengujian Fungsional (Black-Box)

Pengujian dijalankan otomatis di Chrome 124+ headless melalui Chrome DevTools Protocol. Ringkasan suite:

| Suite | Berkas | Jumlah | Hasil |
|---|---|---|---|
| Tes unit mesin (katalog 40 gaya, warna, analisis piksel, 17 gaya makeup, 21 gaya outfit + 21 potongan, rekomendasi, aturan panjang rambut ketat, integrasi sinyal AI) | `site/tests/engine.test.html` | 169 | 169 lulus |
| Tes end-to-end alur web (klik nyata di DOM, `file://`, model AI fallback) | `site/tests/e2e.js` | 73 | 73 lulus |
| Tes end-to-end kamera (kamera palsu Chrome) | `site/tests/e2e-camera.js` | 23 | 23 lulus |
| Tes end-to-end fitur AI dengan model TensorFlow.js nyata (`http://localhost`) | `site/tests/e2e-ai.js` | 13 | 13 lulus |
| Evaluasi model AI (40 foto referensi + kontrol negatif) | `site/tests/ai-eval.html` | — | lihat Lampiran C |
| **Total pemeriksaan otomatis** | — | **278** | **278 lulus, 0 gagal** |

## B.1 Tabel Pengujian per Fitur

| ID | Fitur | Skenario / Langkah | Hasil yang Diharapkan | Hasil Pengujian | Status |
|---|---|---|---|---|---|
| TC-01 | Homepage | Buka `index.html` | Hero dengan background `hero-bg.jpg`, 3 langkah cara kerja, 3 pilihan mode, 3 contoh rekomendasi, CTA | Hero memuat `assets/hero-bg.jpg`; tidak ada paragraf lead/FAQ; 3 kartu langkah & 3 kartu mode | Lulus (e2e #01–02x) |
| TC-02 | Navigasi | Klik **Get Started** | Pindah ke layar Choose Your Style (`#/style`) | Hash berubah ke `#/style`, 3 pilihan analisis tampil | Lulus (e2e #03–04) |
| TC-03 | Katalog Hairstyle | Buka menu **Katalog** | 40 gaya (18 lama + 22 baru; tanpa Curly Hair & Afro) dengan foto referensi + label cocok outfit & makeup | 40 kartu, 40 foto `.jpg` termuat, ≥ 50 tag outfit & makeup, nama sesuai daftar referensi | Lulus (e2e #02a–02c) |
| TC-04 | Filter katalog | Klik filter **Wedding**, lalu **Semua** | Daftar tersaring lalu kembali lengkap | Wedding < 40 gaya dan semuanya memuat label Wedding; Semua = 40 gaya | Lulus (e2e #02d–02e) |
| TC-05 | Detail dari katalog | Klik gambar gaya di katalog | Halaman detail dengan bagian "Cocok untuk" | Hash `#/hairstyle/:id`, tag outfit & makeup ada | Lulus (e2e #02f) |
| TC-06 | Pilih mode | Klik **Match My Complete Look** | Masuk ke layar unggah mode complete | `#/upload`, 1 dropzone, tombol Unggah & Ambil Foto tersedia | Lulus (e2e #05–07) |
| TC-07 | Validasi berkas | Unggah `catatan.txt` | Ditolak dengan pesan format | Pesan "Format file tidak didukung…" | Lulus (e2e #08) |
| TC-08 | Validasi resolusi | Unggah PNG 100×100 | Ditolak dengan pesan resolusi | Pesan "Resolusi foto terlalu kecil (100×100 px)…" | Lulus (e2e #09) |
| TC-09 | Unggah valid | Unggah foto 640×640 | Pratinjau, status valid, tombol Lihat Rekomendasi muncul | Kartu foto tampil, tidak ada error, tombol tersedia | Lulus (e2e #10) |
| TC-10 | Mode 1 / 2 foto | Pilih "Dua foto terpisah" lalu kembali "Satu foto" | 2 dropzone → foto sebelumnya tetap ada | 2 dropzone lalu kembali 1 kartu foto | Lulus (e2e #11–13) |
| TC-11 | Analisis otomatis | Unggah foto valid tanpa klik apa pun | Analisis berjalan otomatis lalu rekomendasi tampil | `#/analyzing` → `#/results` 3 kartu; total ± 4–6 detik | Lulus (e2e #47–48; kamera C18) |
| TC-12 | Kamera | Klik **Ambil Foto dengan Kamera** | Modal kamera dengan pratinjau langsung, bingkai, tombol jepret | Modal `.is-live`, video 1280 px, bingkai wajah, jepret aktif | Lulus (kamera C01–C08) |
| TC-13 | Kamera batal | Klik Batal, lalu buka lagi dan tekan Esc | Modal tertutup, tidak ada foto tersimpan | Modal tertutup pada kedua kasus | Lulus (kamera C10–C11) |
| TC-14 | Jepret kamera | Klik tombol jepret | Modal tertutup, foto tampil dengan badge "Diambil dari kamera", analisis otomatis | Kartu foto berbadge kamera; rekomendasi tampil tanpa klik | Lulus (kamera C12–C19) |
| TC-15 | Umpan balik & simpan | Klik Cocok, lalu Save Style pada kartu ke-2 | Tombol aktif; favorit tersimpan di `localStorage` | 1 favorit tersimpan berisi gambar, produk, panduan; tombol "Saved" | Lulus (e2e #31–34) |
| TC-16 | Koreksi hasil analisis | Buka **Koreksi hasil analisis**; tambah/hapus warna; ubah gaya makeup; Apply Changes | Perubahan tersimpan dan rekomendasi dihitung ulang | Chip warna bertambah/berkurang; nilai select tersimpan; kembali ke `#/results` | Lulus (e2e #20–24) |
| TC-17 | Model AI pada review | Unggah foto wajah (mode makeup) lewat `http://localhost` | Baris "Model AI" menampilkan BlazeFace + MobileNet + waktu inferensi; wajah terdeteksi | "BlazeFace: 1 wajah terdeteksi · MobileNet top-3: wig, hair slide, fur coat · 1108 ms" | Lulus (AI #02–06) |
| TC-18 | Model AI mode outfit | Unggah gambar outfit | Baris "Model AI" menampilkan MobileNet top-3 & sumber gaya | Top-3 dan keterangan sumber gaya (MobileNet/heuristik piksel) tampil | Lulus (AI #09–11) |
| TC-19 | Preferensi opsional | Buka **Ubah preferensi**, pilih 4 opsi, klik ulang satu opsi (toggle), simpan | Terpilih 4 → 3 → 4; hasil dihitung ulang & ringkasan preferensi tampil | 4→3→4 pilihan; `#/results` dengan chip Hair: Wavy · Long, Occasion: Wedding, Style: Elegant | Lulus (e2e #25–30) |
| TC-20 | Hasil rekomendasi | Amati halaman hasil | Tepat 3 kartu berurutan skor, ≥ 2 alasan, foto referensi termuat, tombol View Details/Save | 3 kartu, skor menurun, foto `.jpg` termuat, alasan tanpa placeholder | Lulus (e2e #15–18, #17b) |
| TC-21 | Alternatif terdekat | Preferensi yang tidak terpenuhi / ambang 99% / katalog < 3 (unit) | Mode alternatif terdekat + label + penjelasan | `closestMode=true`, item berlabel, `note` terisi | Lulus (unit: closest 3 tes) |
| TC-22 | Hairstyle Details | Klik **View Details** | Nama, foto, deskripsi, "Cocok untuk", alasan, produk Dyson, tombol tutorial & simpan | Semua elemen ada; foto termuat; skor tampil; tautan produk `target=_blank` | Lulus (e2e #35–38) |
| TC-23 | Styling Tutorial | Klik **View Styling Tutorial** | Produk Dyson, aksesori, langkah, tips, disclaimer, View Dyson Product | Produk & aksesori tampil, ≥ 3 langkah, ≥ 2 tips, disclaimer, tautan ke dyson.co.id tab baru | Lulus (e2e #39–41) |
| TC-24 | Favorit (toggle) | Save Style di tutorial dua kali, lalu sekali lagi | Tambah → hapus → tambah | Jumlah favorit +1 → kembali → +1 | Lulus (e2e #42) |
| TC-25 | Finish | Buka halaman **Selesai** | 3 aksi (Save Style, Try Another Style, Back to Home) + ringkasan favorit | 3 kartu aksi, daftar favorit ringkas tampil | Lulus (e2e #43–44) |
| TC-26 | Try Another Style | Klik **Try Another Style** | Kembali ke `#/style`; preferensi sebelumnya tetap; foto lama tidak dipakai | `#/style`; preferensi tetap; unggah baru memicu analisis otomatis | Lulus (e2e #45–49) |
| TC-27 | My Favorites | Buka menu Favorites; buka tutorial dari favorit; hapus semua | Daftar favorit, buka tutorial, konfirmasi hapus → empty state | 2 baris favorit; tutorial terbuka; setelah hapus semua → empty state | Lulus (e2e #50–52) |
| TC-28 | Panel Admin | Login salah, login `admin123`, ubah bobot menjadi total 105%, simpan, reset, nonaktifkan gaya | Tolak sandi salah; tombol simpan nonaktif bila total ≠ 100%; simpan & reset ke `localStorage` | Sesuai harapan; konfigurasi tersimpan (threshold 61 → reset 60; 1 gaya nonaktif) | Lulus (e2e #53–60) |
| TC-29 | Privasi & guard | Buka Kebijakan Privasi; akses `#/results` tanpa hasil; `#/personalize` tanpa analisis | Halaman privasi tampil; rute tanpa state dialihkan ke `#/style` | Halaman tampil; pengalihan benar | Lulus (e2e #61–63) |
| TC-30 | Regresi & error | Seluruh suite dijalankan ulang | Tidak ada error JavaScript | 0 error di semua suite | Lulus |
| TC-31 | Klasifikasi 17 gaya makeup | Uji profil ideal tiap gaya + 40 variasi noise ±0,08 per gaya (680 uji) | Semua gaya dikenali; akurasi noise tinggi | Profil ideal 17/17; noise ±0,08 = 673/680 (99%); setiap gaya punya ≥ 4 hairstyle | Lulus (unit: 4 tes makeup) |
| TC-32 | Dominasi bibir | Foto sintetis bibir merah pekat tanpa riasan mata | Tidak boleh disebut "natural"; dipilih gaya yang mengutamakan bibir tegas | Terpilih Douyin (kandidat: Douyin, Coquette, Y2K, …) | Lulus (unit) |
| TC-33 | Klasifikasi 21 gaya outfit | Uji profil ideal tiap gaya + 40 variasi noise ±0,08 per gaya (840 uji) | Semua gaya dikenali; akurasi noise tinggi | Profil ideal 21/21; noise ±0,08 = 821/840 (97,7%); tiap gaya punya ≥ 4 hairstyle | Lulus (unit: 6 tes outfit) |
| TC-34 | Potongan outfit | Pilih potongan Cargo Pants vs tanpa potongan | Hairstyle yang cocok (Space Buns) naik +8 poin; yang tidak cocok tetap | Space Buns +8; Bob Cut & Straight Hair tetap | Lulus (unit) |
| TC-35 | Review outfit (UI) | Mode Match My Outfit → halaman Koreksi hasil analisis | Tampil chip ciri outfit, 3 kandidat, dropdown 21 gaya outfit, dropdown 21 potongan, warna dominan | Semua kontrol tampil; mengubah dropdown menghitung ulang rekomendasi | Lulus (e2e + AI e2e) |
| TC-36 | Penghapusan hairstyle | Buka Katalog & halaman admin setelah Curly Hair dan Afro dihapus | Tidak ada kartu/foto/opsi Curly Hair & Afro; katalog berisi 40 gaya; hasil rekomendasi & analisis tetap benar | 40 kartu, 40 foto termuat, 40 nama sesuai; unit test memeriksa `curly-hair`/`afro` tidak ada di katalog; evaluasi AI 37/40 wajah (92.5%), 0 deteksi palsu | Lulus (unit 169, e2e 73, kamera 23, AI 13) |
| TC-37 | Hairstyle baru dari 3 lembar referensi 2026 | Buka Katalog setelah menambahkan gaya dari 3 lembar referensi baru (2026 Viral Hairstyle Ideas, Top 10 Hairstyles, 20 Peinados) lalu menghapus 10 gaya di TC-39 | 22 gaya baru (12 dari 2026 Viral, 3 dari Top 10, 5 dari 20 Peinados) tampil dengan foto HD utuh 300×300 (latar blur, tidak ada rambut terpotong), label outfit/makeup, langkah & tips; tidak ada duplikat; rekomendasi tetap 3 kartu valid untuk 540 kombinasi | 40 kartu & 40 foto termuat; 40 nama unik; 540 kombinasi rekomendasi valid; evaluasi AI pada 40 foto (37/40 wajah, 92,5%) | Lulus (unit 149 + e2e 73) |
| TC-38 | Aturan panjang rambut ketat | Pilih Hair Length = Long/Short/Medium di Ubah preferensi atau uji 540 kombinasi preferensi (3 mode × 3 jenis rambut × 3 panjang × 5 acara × 4 preferensi gaya) | Jika Long → hanya gaya bertag long; Short → hanya short; Medium → hanya medium; termasuk saat mode Alternatif Terdekat; tanpa pilihan panjang → semua panjang | 540/540 kombinasi: 3 item valid & semuanya mendukung panjang terpilih; rambut panjang tidak pernah menampilkan gaya short-only (mis. Pixie Cut), rambut pendek tidak pernah menampilkan gaya long-only; jumlah gaya per panjang: short 9, medium 37, long 32; catatan Alternatif Terdekat menyebut batas panjang | Lulus (unit: 5 tes baru, total 149) |
| TC-39 | Penghapusan 10 hairstyle | Buka Katalog setelah menghapus High Half Ponytail, Low Pigtails, Half Ponytail, Side Clip, Crown Braid, Headscarf Style, Knotted Half Ponytail, Decorative Clip, Mini Braid, Side Part Bob | Ke-10 gaya tidak muncul di katalog, pencarian, dan tidak pernah direkomendasikan; 40 gaya tersisa tetap tampil dengan foto & metadata lengkap; cakupan tiap gaya makeup/outfit tetap ≥ 4 hairstyle | 40 kartu, 40 foto termuat, 40 nama unik; 10 id terhapus tidak ada di katalog/foto; 540 kombinasi rekomendasi valid; evaluasi AI 37/40 wajah (92,5%) | Lulus (unit 149 + e2e 73) |

## B.2 Catatan Pengujian

- Pengujian `e2e.js` dan `e2e-camera.js` dijalankan dari `file://` sehingga **model AI tidak dimuat** (fetch lokal dibatasi browser); aplikasi otomatis memakai heuristik piksel cadangan dan menampilkan pemberitahuan di halaman review — alur tetap berjalan.
- Pengujian `e2e-ai.js` dijalankan dari `http://localhost:8080` (server `serve.ps1`) sehingga model TensorFlow.js dimuat dari folder `vendor/`.
- Waktu inferensi pada pengujian memakai backend **CPU** (Chrome headless tanpa GPU). Pada browser pengguna dengan WebGL, inferensi berjalan lebih cepat.
