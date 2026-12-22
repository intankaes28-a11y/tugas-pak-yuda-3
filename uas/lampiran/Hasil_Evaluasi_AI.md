# Lampiran C - Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **72 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Katalog kini berisi 72 hairstyle (18 gaya lama + 54 gaya baru dari referensi pengguna; Curly Hair dan Afro tidak termasuk). Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 72 foto | **62/72 = 86.1%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **530 ms** (maks. 846 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 28/72 |
| Rata-rata keyakinan analisis makeup | 0.7 |
| Gaya outfit memakai suara label pakaian MobileNet (vs profil warna saja) | 48/72 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 62 dari 72 foto referensi (86.1%); foto yang gagal: `Space Buns` (space-buns), `Mini Ponytail` (mini-ponytail), `Retro Style` (retro-style), `Swept Side Braid` (swept-side-braid), `Wavy High Ponytail` (wavy-high-ponytail), `Long Wavy Half-Up` (long-wavy-half-up), `Braided Halo Half-Up` (braided-halo-half-up), `Over-Shoulder Braid` (over-shoulder-braid), `Star Pin Low Updo` (star-pin-low-updo), `Twisted Half-Up Waves` (twisted-half-up-waves) - wajah kecil dan tertutup bayangan rambut, sehingga sistem menandainya sebagai peringatan dan pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-72 foto referensi ke 11 gaya makeup berbeda (natural 44, latte 5, korean 4, igari 4, vanilla 3, downtown 3, grunge 3, y2k 2, clean-girl 2, gyaru 1, soft 1) - semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur +-0,08 (99% benar, 673/680). (3) MobileNet v1 alpha 0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (40) dan `hair slide` (14) - wajar karena objek dominan adalah rambut; label `wig` tidak dipetakan ke gaya outfit; label pakaian/aksesori yang muncul di 5 peringkat teratas tetap memberi suara pada 48 dari 72 foto (sumber profile+mobilenet), sisanya 24 foto memakai profil warna saja. Hasil akhir: 13 gaya outfit berbeda pada 72 potret (baddie 22, old-money 12, romantic-minimal 9, urban-edge 6, y2k 5, city-girl 4, preppy 3, cottage-girl 2, dreamy-dress 2, vintage 2, soft-casual 2, cowgirl 2, stockholm 1). Untuk 21 gaya outfit, klasifikasi profil diuji terpisah: profil ideal 21/21 benar; noise fitur +-0,08 -> 97,7% (821/840); noise +-0,10 -> 95,8%. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | city-girl (profile+mobilenet) | 846 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | romantic-minimal (profile) | 492 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | romantic-minimal (profile) | 481 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | baddie (profile+mobilenet) | 440 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | vintage (profile+mobilenet) | 407 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | preppy (profile) | 373 ms |
| 7 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | old-money (profile+mobilenet) | 367 ms |
| 8 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | preppy (profile) | 373 ms |
| 9 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | romantic-minimal (profile) | 608 ms |
| 10 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | old-money (profile+mobilenet) | 588 ms |
| 11 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | baddie (profile+mobilenet) | 550 ms |
| 12 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | romantic-minimal (profile) | 562 ms |
| 13 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | romantic-minimal (profile+mobilenet) | 519 ms |
| 14 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | soft-casual (profile+mobilenet) | 564 ms |
| 15 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | old-money (profile+mobilenet) | 523 ms |
| 16 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | baddie (profile+mobilenet) | 538 ms |
| 17 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | romantic-minimal (profile) | 547 ms |
| 18 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | romantic-minimal (profile) | 539 ms |
| 19 | Textured Bob | 1 | hair slide 0% / wig 0% / brassiere 0% | natural | Nude rosy | baddie (profile+mobilenet) | 511 ms |
| 20 | Layered Short Cut | 1 | wig 0% / brassiere 0% / hair slide 0% | natural | Nude rosy | y2k (profile+mobilenet) | 522 ms |
| 21 | Soft Pixie | 1 | wig 0% / mask 0% / hand blower 0% | natural | Nude rosy | old-money (profile) | 525 ms |
| 22 | Blunt Bob | 1 | wig 0% / soap dispenser 0% / sunglass 0% | natural | Cokelat | cowgirl (profile) | 546 ms |
| 23 | Side Part Bob | 1 | wig 0% / hair slide 0% / sunglass 0% | natural | Nude rosy | old-money (profile) | 534 ms |
| 24 | Tucked Bob | 1 | piggy bank 0% / ladle 0% / wig 0% | y2k | Cokelat | old-money (profile) | 529 ms |
| 25 | Hair Clip Style | 1 | hair slide 0% / wig 0% / stethoscope 0% | natural | Nude rosy | baddie (profile+mobilenet) | 567 ms |
| 26 | Headband Style | 1 | sunglasses 0% / sunglass 0% / hair slide 0% | natural | Nude rosy | city-girl (profile+mobilenet) | 513 ms |
| 27 | Twist Back | 1 | wig 0% / gasmask 0% / brassiere 0% | natural | Terakota | y2k (profile+mobilenet) | 551 ms |
| 28 | Mini Ponytail | 0 | brassiere 0% / gasmask 0% / wig 0% | natural | Cokelat | baddie (profile+mobilenet) | 585 ms |
| 29 | Pinned Back | 1 | wig 0% / brassiere 0% / hair slide 0% | natural | Kuning muda | baddie (profile+mobilenet) | 543 ms |
| 30 | Loose Waves | 1 | hair slide 0% / wig 0% / knot 0% | natural | Nude rosy | baddie (profile+mobilenet) | 532 ms |
| 31 | Side Swept | 1 | hair slide 0% / wig 0% / face powder 0% | natural | Nude rosy | old-money (profile) | 527 ms |
| 32 | Feathered Cut | 1 | wig 0% / hair slide 0% / brassiere 0% | natural | Krem | baddie (profile+mobilenet) | 540 ms |
| 33 | Curled Ends | 1 | hair slide 0% / wig 0% / head cabbage 0% | natural | Cokelat | cowgirl (profile) | 499 ms |
| 34 | Choppy Layers | 1 | wig 0% / hair slide 0% / mask 0% | natural | Krem | old-money (profile) | 548 ms |
| 35 | Retro Style | 0 | soap dispenser 0% / gasmask 0% / chain 0% | latte | Cokelat | old-money (profile) | 588 ms |
| 36 | Half Tuck | 1 | wig 0% / brassiere 0% / gasmask 0% | natural | Nude rosy | baddie (profile+mobilenet) | 523 ms |
| 37 | Boho Braided Headband | 2 | wig 0% / cuirass 0% / brassiere 0% | natural | Krem | baddie (profile+mobilenet) | 533 ms |
| 38 | High Tousled Updo | 1 | hair slide 0% / wig 0% / head cabbage 0% | natural | Nude rosy | baddie (profile+mobilenet) | 544 ms |
| 39 | Long Straight Hair | 1 | cloak 0% / abaya 0% / wig 0% | y2k | Kuning muda | preppy (profile+mobilenet) | 509 ms |
| 40 | Bow Half-Up | 1 | mask 0% / hair slide 0% / gasmask 0% | natural | Cokelat tua | baddie (profile+mobilenet) | 513 ms |
| 41 | Swept Side Braid | 0 | stethoscope 0% / oxygen mask 0% / wig 0% | natural | Cokelat | vintage (profile) | 516 ms |
| 42 | Double Braided Headband | 2 | wig 0% / overskirt 0% / hoopskirt 0% | natural | Cokelat | romantic-minimal (profile+mobilenet) | 524 ms |
| 43 | Wavy High Ponytail | 0 | wig 0% / hair slide 0% / potter's wheel 0% | latte | Cokelat | urban-edge (profile) | 524 ms |
| 44 | Long Wavy Half-Up | 0 | head cabbage 0% / hair slide 0% / hen-of-the-woods 0% | downtown | Cokelat | urban-edge (profile) | 540 ms |
| 45 | Curtain Bangs Waves | 1 | wig 0% / hair slide 0% / lipstick 0% | natural | Krem | baddie (profile+mobilenet) | 512 ms |
| 46 | Voluminous Side Waves | 1 | wig 0% / hair slide 0% / quill 0% | clean-girl | Krem | urban-edge (profile+mobilenet) | 550 ms |
| 47 | Crown Braid Waves | 2 | wig 0% / brassiere 0% / sunglasses 0% | natural | Krem | baddie (profile+mobilenet) | 526 ms |
| 48 | Floral Half-Up | 1 | hair slide 0% / chambered nautilus 0% / daisy 0% | natural | Cokelat tua | urban-edge (profile) | 531 ms |
| 49 | Double French Braids | 1 | wig 0% / cuirass 0% / brassiere 0% | natural | Kuning muda | baddie (profile+mobilenet) | 522 ms |
| 50 | Curly High Updo | 1 | brassiere 0% / trench coat 0% / wig 0% | natural | Krem | baddie (profile+mobilenet) | 525 ms |
| 51 | Claw Clip Bun | 1 | hair slide 0% / wig 0% / oxygen mask 0% | igari | Cokelat | baddie (profile) | 500 ms |
| 52 | Braided Half-Up | 1 | wig 0% / hair slide 0% / velvet 0% | grunge | Marun | city-girl (profile+mobilenet) | 493 ms |
| 53 | Star Pin Waves | 1 | wig 0% / hair slide 0% / cello 0% | downtown | Cokelat tua | baddie (profile) | 516 ms |
| 54 | Bow Braided Pigtails | 1 | wig 0% / brassiere 0% / knot 0% | natural | Kuning muda | baddie (profile+mobilenet) | 510 ms |
| 55 | Boho Headband Waves | 1 | hair slide 0% / wig 0% / sunglasses 0% | natural | Krem | urban-edge (profile+mobilenet) | 495 ms |
| 56 | Pearl Headband Updo | 1 | quill 0% / wig 0% / hand blower 0% | grunge | Nude rosy | cottage-girl (profile+mobilenet) | 564 ms |
| 57 | Braided Halo Half-Up | 0 | wig 0% / hand blower 0% / stole 0% | natural | Nude rosy | old-money (profile+mobilenet) | 577 ms |
| 58 | Twisted Front Braids | 1 | gasmask 0% / wig 0% / sunglasses 0% | natural | Nude rosy | city-girl (profile+mobilenet) | 556 ms |
| 59 | Floral Braided Updo | 1 | hair slide 0% / wig 0% / microphone 0% | natural | Cokelat tua | cottage-girl (profile) | 563 ms |
| 60 | High Half-Up Bun | 1 | wig 0% / brassiere 0% / breastplate 0% | natural | Nude rosy | baddie (profile+mobilenet) | 518 ms |
| 61 | Half-Up Side Braid | 1 | suit 0% / gasmask 0% / brassiere 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 506 ms |
| 62 | Over-Shoulder Braid | 0 | wig 0% / hand blower 0% / papillon 0% | natural | Nude rosy | y2k (profile+mobilenet) | 565 ms |
| 63 | Soft Waves Half-Up | 1 | wig 0% / overskirt 0% / hoopskirt 0% | natural | Nude rosy | dreamy-dress (profile+mobilenet) | 548 ms |
| 64 | Long Loose Waves | 1 | wig 0% / sunglass 0% / gasmask 0% | natural | Nude rosy | y2k (profile+mobilenet) | 517 ms |
| 65 | Star Pin Low Updo | 0 | brassiere 0% / wig 0% / hand blower 0% | natural | Cokelat | y2k (profile+mobilenet) | 535 ms |
| 66 | Boho Side Braid | 1 | wig 0% / gasmask 0% / brassiere 0% | natural | Nude rosy | soft-casual (profile+mobilenet) | 579 ms |
| 67 | Twisted Half-Up Waves | 0 | wig 0% / gasmask 0% / overskirt 0% | natural | Cokelat | dreamy-dress (profile+mobilenet) | 546 ms |
| 68 | Sleek Front Braids | 1 | wig 0% / overskirt 0% / gasmask 0% | natural | Nude rosy | romantic-minimal (profile+mobilenet) | 546 ms |
| 69 | Long Side-Swept Layers | 1 | wig 0% / hair slide 0% / sunglasses 0% | natural | Kuning muda | urban-edge (profile+mobilenet) | 547 ms |
| 70 | Accent Braid Waves | 1 | wig 0% / brassiere 0% / hair slide 0% | vanilla | Kuning muda | baddie (profile+mobilenet) | 498 ms |
| 71 | Beaded Double Braids | 1 | cloak 0% / abaya 0% / fur coat 0% | natural | Kuning muda | old-money (profile+mobilenet) | 536 ms |
| 72 | Side Braid | 1 | hair slide 0% / wig 0% / perfume 0% | natural | Nude rosy | old-money (profile) | 574 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 40, lab coat: 1, hand blower: 1, suit: 2, hair slide: 14, trilobite: 1, piggy bank: 1, sunglasses: 1, brassiere: 3, soap dispenser: 1, cloak: 2, mask: 1, stethoscope: 1, head cabbage: 1, quill: 1, gasmask: 1 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 3, igari: 4, latte: 5, gyaru: 1, korean: 4, clean-girl: 2, vanilla: 3, soft: 1, grunge: 3, natural: 44, y2k: 2 |
| Gaya outfit (profil warna; tidak ada label pakaian di top-3) | city-girl: 4, romantic-minimal: 9, baddie: 22, vintage: 2, preppy: 3, old-money: 12, soft-casual: 2, y2k: 5, cowgirl: 2, urban-edge: 6, cottage-girl: 2, stockholm: 1, dreamy-dress: 2 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
