# Lampiran C - Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **18 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Katalog kini berisi 18 hairstyle (Curly Hair dan Afro dihapus). Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 18 foto | **17/18 = 94.4%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **313 ms** (maks. 391 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 17/18 |
| Rata-rata keyakinan analisis makeup | 0.7 |
| Gaya outfit memakai suara label pakaian MobileNet (vs profil warna saja) | 10/18 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 17 dari 18 foto referensi (94.4%); foto yang gagal: `Space Buns` (space-buns) - wajah kecil dan tertutup bayangan rambut, sehingga sistem menandainya sebagai peringatan dan pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-18 foto referensi ke 10 gaya makeup berbeda (korean 4, latte 3, igari 3, vanilla 2, natural 1, soft 1, grunge 1, gyaru 1, downtown 1, clean-girl 1) - semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur +-0,08 (99% benar, 673/680). (3) MobileNet v1 alpha 0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (11) dan `hair slide` (3) - wajar karena objek dominan adalah rambut; label `wig` tidak dipetakan ke gaya outfit; label pakaian/aksesori yang muncul di 5 peringkat teratas tetap memberi suara pada 10 dari 18 foto (sumber profile+mobilenet), sisanya 8 foto memakai profil warna saja. Hasil akhir: 7 gaya outfit berbeda pada 18 potret (romantic-minimal 7, old-money 3, baddie 3, preppy 2, soft-casual 1, city-girl 1, vintage 1). Untuk 21 gaya outfit, klasifikasi profil diuji terpisah: profil ideal 21/21 benar; noise fitur +-0,08 -> 97,7% (821/840); noise +-0,10 -> 95,8%. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | city-girl (profile+mobilenet) | 391 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | romantic-minimal (profile) | 300 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | romantic-minimal (profile) | 267 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | baddie (profile+mobilenet) | 256 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | vintage (profile+mobilenet) | 261 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | preppy (profile) | 246 ms |
| 7 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | old-money (profile+mobilenet) | 249 ms |
| 8 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | preppy (profile) | 261 ms |
| 9 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | romantic-minimal (profile) | 375 ms |
| 10 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | old-money (profile+mobilenet) | 349 ms |
| 11 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | baddie (profile+mobilenet) | 342 ms |
| 12 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | romantic-minimal (profile) | 340 ms |
| 13 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | romantic-minimal (profile+mobilenet) | 333 ms |
| 14 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | soft-casual (profile+mobilenet) | 332 ms |
| 15 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | old-money (profile+mobilenet) | 340 ms |
| 16 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | baddie (profile+mobilenet) | 337 ms |
| 17 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | romantic-minimal (profile) | 332 ms |
| 18 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | romantic-minimal (profile) | 329 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 11, lab coat: 1, hand blower: 1, suit: 1, hair slide: 3, trilobite: 1 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 1, igari: 3, latte: 3, gyaru: 1, korean: 4, clean-girl: 1, vanilla: 2, soft: 1, grunge: 1, natural: 1 |
| Gaya outfit (profil warna; tidak ada label pakaian di top-3) | city-girl: 1, romantic-minimal: 7, baddie: 3, vintage: 1, preppy: 2, old-money: 3, soft-casual: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
