# Lampiran C - Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **50 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Katalog kini berisi 50 hairstyle (18 gaya awal + 32 gaya baru dari 3 lembar referensi pengguna: 2026 Viral Hairstyle Ideas, Top 10 Hairstyles, dan 20 Peinados para cabello corto lacio; Curly Hair dan Afro tidak termasuk). Foto 32 gaya baru diproses dari tile utuh (di-upscale 4x Real-ESRGAN lalu ditempatkan di kanvas 300x300 dengan latar blur) sehingga tidak ada bagian rambut yang terpotong. Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 50 foto | **46/50 = 92%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **478 ms** (maks. 594 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 44/50 |
| Rata-rata keyakinan analisis makeup | 0.72 |
| Gaya outfit memakai suara label pakaian MobileNet (vs profil warna saja) | 38/50 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 46 dari 50 foto referensi (92%); foto yang gagal: `Space Buns` (space-buns), `Korean Low Ponytail` (korean-low-ponytail), `Claw Clip` (claw-clip), `Knotted Half Ponytail` (knotted-half-ponytail) - wajah kecil dan tertutup bayangan rambut, sehingga sistem menandainya sebagai peringatan dan pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-50 foto referensi ke 11 gaya makeup berbeda (igari 19, latte 11, natural 6, korean 4, vanilla 4, latina 1, grunge 1, soft 1, downtown 1, gyaru 1, clean-girl 1) - semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur +-0,08 (99% benar, 673/680). (3) MobileNet v1 alpha 0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (26) dan `hair slide` (5) - wajar karena objek dominan adalah rambut; label `wig` tidak dipetakan ke gaya outfit; label pakaian/aksesori yang muncul di 5 peringkat teratas tetap memberi suara pada 38 dari 50 foto (sumber profile+mobilenet), sisanya 12 foto memakai profil warna saja. Hasil akhir: 11 gaya outfit berbeda pada 50 potret (old-money 10, romantic-minimal 8, baddie 7, y2k 6, preppy 5, city-girl 4, vintage 4, stockholm 3, cottage-girl 1, sporty-luxe 1, soft-casual 1). Untuk 21 gaya outfit, klasifikasi profil diuji terpisah: profil ideal 21/21 benar; noise fitur +-0,08 -> 97,7% (821/840); noise +-0,10 -> 95,8%. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | city-girl (profile+mobilenet) | 462 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | romantic-minimal (profile) | 391 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | romantic-minimal (profile) | 333 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | baddie (profile+mobilenet) | 356 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | vintage (profile+mobilenet) | 340 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | preppy (profile) | 324 ms |
| 7 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | old-money (profile+mobilenet) | 347 ms |
| 8 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | preppy (profile) | 380 ms |
| 9 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | romantic-minimal (profile) | 594 ms |
| 10 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | old-money (profile+mobilenet) | 569 ms |
| 11 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | baddie (profile+mobilenet) | 535 ms |
| 12 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | romantic-minimal (profile) | 517 ms |
| 13 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | romantic-minimal (profile+mobilenet) | 505 ms |
| 14 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | soft-casual (profile+mobilenet) | 508 ms |
| 15 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | old-money (profile+mobilenet) | 546 ms |
| 16 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | baddie (profile+mobilenet) | 582 ms |
| 17 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | romantic-minimal (profile) | 545 ms |
| 18 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | romantic-minimal (profile) | 509 ms |
| 19 | Soft Curtain Bangs | 1 | wig 0% / brassiere 0% / jersey 0% | latte | Merah bata | sporty-luxe (profile+mobilenet) | 532 ms |
| 20 | Long Layered Waves | 1 | wig 0% / stethoscope 0% / trench coat 0% | vanilla | Merah bata | old-money (profile+mobilenet) | 509 ms |
| 21 | Glass Hair Straight | 1 | abaya 0% / cloak 0% / gown 0% | latte | Merah bata | old-money (profile+mobilenet) | 495 ms |
| 22 | Korean Low Ponytail | 0 | lab coat 0% / groom 0% / wig 0% | natural | Kuning muda | old-money (profile+mobilenet) | 532 ms |
| 23 | Messy Luxury Bun | 1 | dumbbell 0% / hand blower 0% / gasmask 0% | latte | Cokelat | romantic-minimal (profile) | 544 ms |
| 24 | Half-Up Claw Clip | 1 | wig 0% / gasmask 0% / trench coat 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 539 ms |
| 25 | Butterfly Haircut | 1 | sunglass 0% / sunglasses 0% / wig 0% | latte | Merah bata | y2k (profile+mobilenet) | 503 ms |
| 26 | Face Framing Layers | 1 | groom 0% / hand blower 0% / suit 0% | vanilla | Merah bata | city-girl (profile+mobilenet) | 518 ms |
| 27 | Loose Curls | 1 | abaya 0% / trench coat 0% / wig 0% | latte | Merah bata | stockholm (profile+mobilenet) | 564 ms |
| 28 | Silk Ribbon Ponytail | 1 | lab coat 0% / sunglass 0% / groom 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 566 ms |
| 29 | Natural Black Glossy Hair | 1 | wig 0% / brassiere 0% / fur coat 0% | latte | Merah bata | baddie (profile+mobilenet) | 465 ms |
| 30 | Minimal Rich-Girl Hairstyle | 1 | groom 0% / sunglass 0% / sunglasses 0% | natural | Cokelat | y2k (profile+mobilenet) | 461 ms |
| 31 | Soft Curls | 1 | brassiere 0% / wig 0% / stole 0% | igari | Merah bata | baddie (profile+mobilenet) | 468 ms |
| 32 | Braided Style | 1 | brassiere 0% / wig 0% / hand blower 0% | igari | Merah bata | baddie (profile+mobilenet) | 446 ms |
| 33 | Beach Waves | 1 | wig 0% / brassiere 0% / lipstick 0% | igari | Merah bata | y2k (profile+mobilenet) | 478 ms |
| 34 | Side Braid | 1 | sunglass 0% / groom 0% / neck brace 0% | igari | Terakota | city-girl (profile+mobilenet) | 457 ms |
| 35 | Volume Open Hair | 1 | wig 0% / brassiere 0% / lipstick 0% | igari | Merah bata | baddie (profile+mobilenet) | 451 ms |
| 36 | Natural Straight | 1 | wig 0% / abaya 0% / neck brace 0% | igari | Merah bata | preppy (profile+mobilenet) | 461 ms |
| 37 | Half Ponytail | 1 | wig 0% / academic gown 0% / neck brace 0% | igari | Cokelat | preppy (profile+mobilenet) | 469 ms |
| 38 | Claw Clip | 0 | wig 0% / hair slide 0% / academic gown 0% | igari | Cokelat | old-money (profile+mobilenet) | 565 ms |
| 39 | High Half Ponytail | 1 | wig 0% / academic gown 0% / neck brace 0% | igari | Cokelat | old-money (profile+mobilenet) | 498 ms |
| 40 | Low Pigtails | 1 | neck brace 0% / wig 0% / groom 0% | igari | Merah bata | y2k (profile+mobilenet) | 453 ms |
| 41 | Short Side Braid | 1 | wig 0% / hair slide 0% / stethoscope 0% | igari | Merah bata | old-money (profile+mobilenet) | 442 ms |
| 42 | Soft Waves | 1 | wig 0% / brassiere 0% / hair slide 0% | igari | Merah bata | y2k (profile+mobilenet) | 444 ms |
| 43 | Side Clip | 1 | wig 0% / hair slide 0% / sunglass 0% | igari | Terakota | city-girl (profile+mobilenet) | 466 ms |
| 44 | Crown Braid | 1 | wig 0% / sunglass 0% / neck brace 0% | igari | Merah bata | preppy (profile+mobilenet) | 466 ms |
| 45 | Headscarf Style | 1 | sunglass 0% / sunglasses 0% / brassiere 0% | latina | Merah bata | y2k (profile+mobilenet) | 461 ms |
| 46 | Knotted Half Ponytail | 0 | hair slide 0% / wig 0% / quill 0% | latte | Cokelat tua | vintage (profile) | 460 ms |
| 47 | Wet Look Bob | 1 | wig 0% / hand blower 0% / groom 0% | igari | Merah bata | cottage-girl (profile) | 498 ms |
| 48 | Decorative Clip | 1 | hair slide 0% / wig 0% / stethoscope 0% | igari | Terakota | vintage (profile) | 433 ms |
| 49 | Mini Braid | 1 | bald eagle 0% / fur coat 0% / Persian cat 0% | natural | Nude rosy | vintage (profile+mobilenet) | 445 ms |
| 50 | Side Part Bob | 1 | abaya 0% / lab coat 0% / lipstick 0% | latte | Merah bata | old-money (profile+mobilenet) | 451 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 26, lab coat: 3, hand blower: 1, suit: 1, hair slide: 5, trilobite: 1, abaya: 3, dumbbell: 1, sunglass: 3, groom: 2, brassiere: 2, neck brace: 1, bald eagle: 1 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 1, igari: 19, latte: 11, gyaru: 1, korean: 4, clean-girl: 1, vanilla: 4, soft: 1, grunge: 1, natural: 6, latina: 1 |
| Gaya outfit (profil warna; tidak ada label pakaian di top-3) | city-girl: 4, romantic-minimal: 8, baddie: 7, vintage: 4, preppy: 5, old-money: 10, soft-casual: 1, sporty-luxe: 1, stockholm: 3, y2k: 6, cottage-girl: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
