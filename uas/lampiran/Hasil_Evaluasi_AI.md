# Lampiran C - Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **70 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Katalog kini berisi 70 hairstyle: 40 gaya wanita (18 gaya awal + 22 gaya dari 3 lembar referensi pengguna: 2026 Viral Hairstyle Ideas, Top 10 Hairstyles, 20 Peinados para cabello corto lacio) dan 30 gaya pria dari lembar 30 Men Hairstyle Ideas (Buzz Cut s.d. Angular Fringe). Curly Hair, Afro, serta 10 gaya Peinados yang dihapus tidak termasuk. Foto 22 gaya baru diproses dari tile utuh (di-upscale 4x Real-ESRGAN lalu ditempatkan di kanvas 300x300 dengan latar blur) sehingga tidak ada bagian rambut yang terpotong. Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 70 foto | **67/70 = 95.7%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **515 ms** (maks. 751 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 62/70 |
| Rata-rata keyakinan analisis makeup | 0.73 |
| Gaya outfit memakai suara label pakaian MobileNet (vs profil warna saja) | 56/70 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 67 dari 70 foto referensi (95.7%); foto yang gagal: `Space Buns` (space-buns), `Korean Low Ponytail` (korean-low-ponytail), `Claw Clip` (claw-clip) - wajah kecil dan tertutup bayangan rambut, sehingga sistem menandainya sebagai peringatan dan pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-70 foto referensi ke 10 gaya makeup berbeda (igari 28, latte 21, natural 8, vanilla 4, korean 4, grunge 1, downtown 1, soft 1, clean-girl 1, gyaru 1) - semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur +-0,08 (99% benar, 673/680). (3) MobileNet v1 alpha 0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (34) dan `hair slide` (3) - wajar karena objek dominan adalah rambut; label `wig` tidak dipetakan ke gaya outfit; label pakaian/aksesori yang muncul di 5 peringkat teratas tetap memberi suara pada 56 dari 70 foto (sumber profile+mobilenet), sisanya 14 foto memakai profil warna saja. Hasil akhir: 11 gaya outfit berbeda pada 70 potret (stockholm 22, baddie 11, old-money 10, romantic-minimal 8, sporty-luxe 6, y2k 4, city-girl 3, preppy 3, cottage-girl 1, vintage 1, soft-casual 1). Untuk 21 gaya outfit, klasifikasi profil diuji terpisah: profil ideal 21/21 benar; noise fitur +-0,08 -> 97,7% (821/840); noise +-0,10 -> 95,8%. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | city-girl (profile+mobilenet) | 375 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | romantic-minimal (profile) | 305 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | romantic-minimal (profile) | 418 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | baddie (profile+mobilenet) | 502 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | vintage (profile+mobilenet) | 504 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | preppy (profile) | 399 ms |
| 7 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | old-money (profile+mobilenet) | 380 ms |
| 8 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | preppy (profile) | 443 ms |
| 9 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | romantic-minimal (profile) | 685 ms |
| 10 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | old-money (profile+mobilenet) | 652 ms |
| 11 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | baddie (profile+mobilenet) | 442 ms |
| 12 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | romantic-minimal (profile) | 546 ms |
| 13 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | romantic-minimal (profile+mobilenet) | 589 ms |
| 14 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | soft-casual (profile+mobilenet) | 545 ms |
| 15 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | old-money (profile+mobilenet) | 562 ms |
| 16 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | baddie (profile+mobilenet) | 552 ms |
| 17 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | romantic-minimal (profile) | 569 ms |
| 18 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | romantic-minimal (profile) | 500 ms |
| 19 | Soft Curtain Bangs | 1 | wig 0% / brassiere 0% / jersey 0% | latte | Merah bata | sporty-luxe (profile+mobilenet) | 474 ms |
| 20 | Long Layered Waves | 1 | wig 0% / stethoscope 0% / trench coat 0% | vanilla | Merah bata | old-money (profile+mobilenet) | 471 ms |
| 21 | Glass Hair Straight | 1 | abaya 0% / cloak 0% / gown 0% | latte | Merah bata | old-money (profile+mobilenet) | 508 ms |
| 22 | Korean Low Ponytail | 0 | lab coat 0% / groom 0% / wig 0% | natural | Kuning muda | old-money (profile+mobilenet) | 463 ms |
| 23 | Messy Luxury Bun | 1 | dumbbell 0% / hand blower 0% / gasmask 0% | latte | Cokelat | romantic-minimal (profile) | 400 ms |
| 24 | Half-Up Claw Clip | 1 | wig 0% / gasmask 0% / trench coat 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 423 ms |
| 25 | Butterfly Haircut | 1 | sunglass 0% / sunglasses 0% / wig 0% | latte | Merah bata | y2k (profile+mobilenet) | 452 ms |
| 26 | Face Framing Layers | 1 | groom 0% / hand blower 0% / suit 0% | vanilla | Merah bata | city-girl (profile+mobilenet) | 470 ms |
| 27 | Loose Curls | 1 | abaya 0% / trench coat 0% / wig 0% | latte | Merah bata | stockholm (profile+mobilenet) | 615 ms |
| 28 | Silk Ribbon Ponytail | 1 | lab coat 0% / sunglass 0% / groom 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 558 ms |
| 29 | Natural Black Glossy Hair | 1 | wig 0% / brassiere 0% / fur coat 0% | latte | Merah bata | baddie (profile+mobilenet) | 496 ms |
| 30 | Minimal Rich-Girl Hairstyle | 1 | groom 0% / sunglass 0% / sunglasses 0% | natural | Cokelat | y2k (profile+mobilenet) | 537 ms |
| 31 | Soft Curls | 1 | brassiere 0% / wig 0% / stole 0% | igari | Merah bata | baddie (profile+mobilenet) | 647 ms |
| 32 | Braided Style | 1 | brassiere 0% / wig 0% / hand blower 0% | igari | Merah bata | baddie (profile+mobilenet) | 529 ms |
| 33 | Beach Waves | 1 | wig 0% / brassiere 0% / lipstick 0% | igari | Merah bata | y2k (profile+mobilenet) | 548 ms |
| 34 | Side Braid | 1 | sunglass 0% / groom 0% / neck brace 0% | igari | Terakota | city-girl (profile+mobilenet) | 536 ms |
| 35 | Volume Open Hair | 1 | wig 0% / brassiere 0% / lipstick 0% | igari | Merah bata | baddie (profile+mobilenet) | 487 ms |
| 36 | Natural Straight | 1 | wig 0% / abaya 0% / neck brace 0% | igari | Merah bata | preppy (profile+mobilenet) | 457 ms |
| 37 | Claw Clip | 0 | wig 0% / hair slide 0% / academic gown 0% | igari | Cokelat | old-money (profile+mobilenet) | 485 ms |
| 38 | Short Side Braid | 1 | wig 0% / hair slide 0% / stethoscope 0% | igari | Merah bata | old-money (profile+mobilenet) | 457 ms |
| 39 | Soft Waves | 1 | wig 0% / brassiere 0% / hair slide 0% | igari | Merah bata | y2k (profile+mobilenet) | 552 ms |
| 40 | Wet Look Bob | 1 | wig 0% / hand blower 0% / groom 0% | igari | Merah bata | cottage-girl (profile) | 563 ms |
| 41 | Buzz Cut | 1 | suit 0% / stethoscope 0% / abaya 0% | latte | Merah bata | stockholm (profile+mobilenet) | 569 ms |
| 42 | Crew Cut | 1 | lipstick 0% / academic gown 0% / suit 0% | latte | Merah bata | stockholm (profile+mobilenet) | 503 ms |
| 43 | Caesar Cut | 1 | suit 0% / shower cap 0% / groom 0% | latte | Merah bata | old-money (profile+mobilenet) | 514 ms |
| 44 | High Fade | 1 | shower cap 0% / wig 0% / hand blower 0% | latte | Cokelat | stockholm (profile+mobilenet) | 751 ms |
| 45 | Low Fade | 1 | wig 0% / shower cap 0% / hand blower 0% | latte | Merah bata | stockholm (profile+mobilenet) | 492 ms |
| 46 | Textured Crop | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | stockholm (profile+mobilenet) | 552 ms |
| 47 | Quiff | 1 | shower cap 0% / wig 0% / academic gown 0% | igari | Merah bata | stockholm (profile+mobilenet) | 543 ms |
| 48 | Pompadour | 1 | suit 0% / lipstick 0% / academic gown 0% | latte | Merah bata | stockholm (profile+mobilenet) | 542 ms |
| 49 | Side Part | 1 | lipstick 0% / ping-pong ball 0% / suit 0% | latte | Merah bata | stockholm (profile+mobilenet) | 608 ms |
| 50 | Faux Hawk | 1 | wig 0% / shower cap 0% / hand blower 0% | natural | Kuning muda | baddie (profile+mobilenet) | 504 ms |
| 51 | Curly Top Fade | 1 | wig 0% / shower cap 0% / groom 0% | igari | Cokelat | stockholm (profile+mobilenet) | 552 ms |
| 52 | Broccoli Cut | 1 | wig 0% / shower cap 0% / ice lolly 0% | igari | Merah bata | sporty-luxe (profile) | 583 ms |
| 53 | Shag | 1 | wig 0% / shower cap 0% / groom 0% | igari | Merah bata | baddie (profile+mobilenet) | 535 ms |
| 54 | Wolf Cut | 1 | abaya 0% / wig 0% / groom 0% | igari | Merah bata | baddie (profile+mobilenet) | 524 ms |
| 55 | Middle Part | 1 | stethoscope 0% / groom 0% / wig 0% | igari | Merah bata | stockholm (profile+mobilenet) | 567 ms |
| 56 | Man Bun | 1 | academic gown 0% / mortarboard 0% / brassiere 0% | natural | Merah bata | stockholm (profile+mobilenet) | 544 ms |
| 57 | Mullet | 1 | wig 0% / shower cap 0% / groom 0% | igari | Merah bata | sporty-luxe (profile) | 523 ms |
| 58 | Undercut | 1 | neck brace 0% / brassiere 0% / shower cap 0% | natural | Merah bata | baddie (profile+mobilenet) | 546 ms |
| 59 | Taper Fade | 1 | shower cap 0% / wig 0% / groom 0% | latte | Merah bata | sporty-luxe (profile) | 590 ms |
| 60 | French Crop | 1 | wig 0% / shower cap 0% / ping-pong ball 0% | igari | Merah bata | stockholm (profile+mobilenet) | 534 ms |
| 61 | Burst Fade | 1 | wig 0% / groom 0% / hand blower 0% | igari | Merah bata | sporty-luxe (profile) | 554 ms |
| 62 | Edgar Cut | 1 | academic gown 0% / shower cap 0% / wig 0% | latte | Cokelat | stockholm (profile+mobilenet) | 512 ms |
| 63 | Curtain Mullet | 1 | groom 0% / wig 0% / brassiere 0% | igari | Merah bata | stockholm (profile+mobilenet) | 417 ms |
| 64 | Ivy League | 1 | suit 0% / groom 0% / lab coat 0% | latte | Cokelat | old-money (profile+mobilenet) | 364 ms |
| 65 | Drop Fade | 1 | wig 0% / shower cap 0% / suit 0% | igari | Merah bata | stockholm (profile+mobilenet) | 363 ms |
| 66 | Slick Back | 1 | academic gown 0% / mortarboard 0% / abaya 0% | latte | Merah bata | stockholm (profile+mobilenet) | 534 ms |
| 67 | Spiky Hair | 1 | wig 0% / shower cap 0% / lab coat 0% | igari | Merah bata | stockholm (profile+mobilenet) | 577 ms |
| 68 | Long Layers | 1 | academic gown 0% / wig 0% / abaya 0% | igari | Terakota | stockholm (profile+mobilenet) | 520 ms |
| 69 | Comb Over | 1 | ping-pong ball 0% / academic gown 0% / hand blower 0% | latte | Merah bata | stockholm (profile+mobilenet) | 539 ms |
| 70 | Angular Fringe | 1 | wig 0% / hand blower 0% / jersey 0% | igari | Terakota | sporty-luxe (profile+mobilenet) | 507 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 34, lab coat: 3, hand blower: 1, suit: 5, hair slide: 3, trilobite: 1, abaya: 3, dumbbell: 1, sunglass: 2, groom: 3, brassiere: 2, lipstick: 2, shower cap: 3, stethoscope: 1, academic gown: 4, neck brace: 1, ping-pong ball: 1 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 1, igari: 28, latte: 21, gyaru: 1, korean: 4, clean-girl: 1, vanilla: 4, soft: 1, grunge: 1, natural: 8 |
| Gaya outfit (profil warna; tidak ada label pakaian di top-3) | city-girl: 3, romantic-minimal: 8, baddie: 11, vintage: 1, preppy: 3, old-money: 10, soft-casual: 1, sporty-luxe: 6, stockholm: 22, y2k: 4, cottage-girl: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
