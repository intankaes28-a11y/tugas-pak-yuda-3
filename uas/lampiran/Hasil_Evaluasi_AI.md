# Lampiran C - Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **72 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Katalog kini berisi 72 hairstyle (18 gaya lama + 54 gaya baru dari referensi pengguna; Curly Hair dan Afro tidak termasuk). Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 72 foto | **60/72 = 83.3%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **328 ms** (maks. 374 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 29/72 |
| Rata-rata keyakinan analisis makeup | 0.69 |
| Gaya outfit memakai suara label pakaian MobileNet (vs profil warna saja) | 42/72 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 60 dari 72 foto referensi (83.3%); foto yang gagal: `Space Buns` (space-buns), `Mini Ponytail` (mini-ponytail), `Retro Style` (retro-style), `Bow Half-Up` (bow-half-up), `Swept Side Braid` (swept-side-braid), `Wavy High Ponytail` (wavy-high-ponytail), `Star Pin Waves` (star-pin-waves), `Braided Halo Half-Up` (braided-halo-half-up), `Star Pin Low Updo` (star-pin-low-updo), `Twisted Half-Up Waves` (twisted-half-up-waves), `Long Side-Swept Layers` (long-side-swept-layers), `Side Braid` (side-braid) - wajah kecil dan tertutup bayangan rambut, sehingga sistem menandainya sebagai peringatan dan pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-72 foto referensi ke 11 gaya makeup berbeda (natural 43, latte 6, korean 5, clean-girl 4, grunge 3, igari 3, vanilla 2, gyaru 2, y2k 2, downtown 1, soft 1) - semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur +-0,08 (99% benar, 673/680). (3) MobileNet v1 alpha 0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (38) dan `hair slide` (10) - wajar karena objek dominan adalah rambut; label `wig` tidak dipetakan ke gaya outfit; label pakaian/aksesori yang muncul di 5 peringkat teratas tetap memberi suara pada 42 dari 72 foto (sumber profile+mobilenet), sisanya 30 foto memakai profil warna saja. Hasil akhir: 14 gaya outfit berbeda pada 72 potret (romantic-minimal 17, vintage 11, old-money 10, baddie 8, cowgirl 6, dreamy-dress 6, y2k 4, city-girl 2, preppy 2, soft-casual 2, stockholm 1, rich-girl 1, coquette 1, cottage-girl 1). Untuk 21 gaya outfit, klasifikasi profil diuji terpisah: profil ideal 21/21 benar; noise fitur +-0,08 -> 97,7% (821/840); noise +-0,10 -> 95,8%. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | city-girl (profile+mobilenet) | 327 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | romantic-minimal (profile) | 263 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | romantic-minimal (profile) | 252 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | baddie (profile+mobilenet) | 252 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | vintage (profile+mobilenet) | 248 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | preppy (profile) | 248 ms |
| 7 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | old-money (profile+mobilenet) | 256 ms |
| 8 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | preppy (profile) | 263 ms |
| 9 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | romantic-minimal (profile) | 374 ms |
| 10 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | old-money (profile+mobilenet) | 355 ms |
| 11 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | baddie (profile+mobilenet) | 334 ms |
| 12 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | romantic-minimal (profile) | 329 ms |
| 13 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | romantic-minimal (profile+mobilenet) | 327 ms |
| 14 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | soft-casual (profile+mobilenet) | 330 ms |
| 15 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | old-money (profile+mobilenet) | 357 ms |
| 16 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | baddie (profile+mobilenet) | 334 ms |
| 17 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | romantic-minimal (profile) | 344 ms |
| 18 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | romantic-minimal (profile) | 338 ms |
| 19 | Textured Bob | 1 | wig 0% / hair slide 0% / head cabbage 0% | natural | Nude rosy | cowgirl (profile) | 333 ms |
| 20 | Layered Short Cut | 1 | wig 0% / hair slide 0% / hand blower 0% | natural | Nude rosy | y2k (profile+mobilenet) | 330 ms |
| 21 | Soft Pixie | 1 | wig 0% / hair slide 0% / brassiere 0% | natural | Nude rosy | y2k (profile+mobilenet) | 331 ms |
| 22 | Blunt Bob | 1 | frying pan 0% / soap dispenser 0% / hair slide 0% | natural | Cokelat | cowgirl (profile) | 328 ms |
| 23 | Side Part Bob | 1 | wig 0% / hair slide 0% / head cabbage 0% | clean-girl | Krem | old-money (profile) | 333 ms |
| 24 | Tucked Bob | 1 | head cabbage 0% / piggy bank 0% / frying pan 0% | natural | Nude rosy | old-money (profile) | 327 ms |
| 25 | Hair Clip Style | 1 | hair slide 0% / wig 0% / bolo tie 0% | natural | Nude rosy | cowgirl (profile) | 335 ms |
| 26 | Headband Style | 1 | loupe 0% / sunglass 0% / sunglasses 0% | natural | Krem | city-girl (profile+mobilenet) | 351 ms |
| 27 | Twist Back | 1 | wig 0% / brassiere 0% / breastplate 0% | natural | Nude rosy | y2k (profile+mobilenet) | 343 ms |
| 28 | Mini Ponytail | 0 | neck brace 0% / hair slide 0% / brassiere 0% | natural | Cokelat | baddie (profile+mobilenet) | 332 ms |
| 29 | Pinned Back | 1 | head cabbage 0% / wig 0% / hair slide 0% | natural | Krem | baddie (profile+mobilenet) | 347 ms |
| 30 | Loose Waves | 1 | wig 0% / knot 0% / hair slide 0% | natural | Nude rosy | cowgirl (profile) | 337 ms |
| 31 | Side Swept | 1 | hair slide 0% / wig 0% / head cabbage 0% | natural | Nude rosy | old-money (profile) | 355 ms |
| 32 | Feathered Cut | 1 | wig 0% / hair slide 0% / brassiere 0% | korean | Krem | baddie (profile+mobilenet) | 334 ms |
| 33 | Curled Ends | 1 | wig 0% / hair slide 0% / head cabbage 0% | y2k | Krem | cowgirl (profile) | 329 ms |
| 34 | Choppy Layers | 1 | wig 0% / hair slide 0% / hand blower 0% | natural | Nude rosy | cowgirl (profile) | 331 ms |
| 35 | Retro Style | 0 | soap dispenser 0% / chain 0% / gasmask 0% | latte | Cokelat | old-money (profile) | 331 ms |
| 36 | Half Tuck | 1 | wig 0% / Sussex spaniel 0% / chambered nautilus 0% | natural | Nude rosy | old-money (profile) | 326 ms |
| 37 | Boho Braided Headband | 2 | overskirt 0% / velvet 0% / hoopskirt 0% | natural | Krem | romantic-minimal (profile+mobilenet) | 371 ms |
| 38 | High Tousled Updo | 1 | hair slide 0% / affenpinscher 0% / Brabancon griffon 0% | natural | Kuning muda | vintage (profile) | 331 ms |
| 39 | Long Straight Hair | 1 | cloak 0% / abaya 0% / overskirt 0% | gyaru | Kuning muda | romantic-minimal (profile+mobilenet) | 331 ms |
| 40 | Bow Half-Up | 0 | velvet 0% / neck brace 0% / mask 0% | grunge | Cokelat tua | romantic-minimal (profile+mobilenet) | 332 ms |
| 41 | Swept Side Braid | 0 | wig 0% / neck brace 0% / oxygen mask 0% | natural | Cokelat | vintage (profile+mobilenet) | 330 ms |
| 42 | Double Braided Headband | 2 | overskirt 0% / wig 0% / hoopskirt 0% | natural | Krem | romantic-minimal (profile+mobilenet) | 337 ms |
| 43 | Wavy High Ponytail | 0 | wig 0% / hair slide 0% / potter's wheel 0% | latte | Cokelat | vintage (profile) | 330 ms |
| 44 | Long Wavy Half-Up | 1 | head cabbage 0% / hair slide 0% / hen-of-the-woods 0% | natural | Cokelat tua | vintage (profile) | 330 ms |
| 45 | Curtain Bangs Waves | 1 | wig 0% / hair slide 0% / overskirt 0% | natural | Krem | romantic-minimal (profile+mobilenet) | 352 ms |
| 46 | Voluminous Side Waves | 1 | wig 0% / hair slide 0% / neck brace 0% | y2k | Krem | vintage (profile) | 341 ms |
| 47 | Crown Braid Waves | 2 | wig 0% / overskirt 0% / brassiere 0% | clean-girl | Krem | romantic-minimal (profile+mobilenet) | 335 ms |
| 48 | Floral Half-Up | 1 | hair slide 0% / chambered nautilus 0% / wig 0% | natural | Cokelat tua | vintage (profile) | 328 ms |
| 49 | Double French Braids | 1 | overskirt 0% / cloak 0% / velvet 0% | natural | Krem | romantic-minimal (profile+mobilenet) | 345 ms |
| 50 | Curly High Updo | 1 | overskirt 0% / trench coat 0% / velvet 0% | natural | Krem | romantic-minimal (profile+mobilenet) | 334 ms |
| 51 | Claw Clip Bun | 2 | hair slide 0% / panpipe 0% / wool 0% | latte | Cokelat | vintage (profile) | 330 ms |
| 52 | Braided Half-Up | 1 | wig 0% / fur coat 0% / pedestal 0% | natural | Marun | vintage (profile+mobilenet) | 327 ms |
| 53 | Star Pin Waves | 0 | wig 0% / velvet 0% / overskirt 0% | natural | Cokelat tua | romantic-minimal (profile+mobilenet) | 336 ms |
| 54 | Bow Braided Pigtails | 1 | wig 0% / knot 0% / hair slide 0% | natural | Kuning muda | vintage (profile) | 334 ms |
| 55 | Boho Headband Waves | 1 | overskirt 0% / wig 0% / cloak 0% | natural | Krem | romantic-minimal (profile+mobilenet) | 343 ms |
| 56 | Pearl Headband Updo | 1 | quill 0% / hair slide 0% / wig 0% | grunge | Nude rosy | dreamy-dress (profile) | 329 ms |
| 57 | Braided Halo Half-Up | 0 | wig 0% / pedestal 0% / overskirt 0% | natural | Nude rosy | coquette (profile+mobilenet) | 337 ms |
| 58 | Twisted Front Braids | 1 | gasmask 0% / wig 0% / stole 0% | natural | Nude rosy | old-money (profile+mobilenet) | 345 ms |
| 59 | Floral Braided Updo | 1 | wig 0% / chambered nautilus 0% / hair slide 0% | natural | Cokelat tua | cottage-girl (profile) | 335 ms |
| 60 | High Half-Up Bun | 1 | wig 0% / brassiere 0% / hoopskirt 0% | natural | Nude rosy | dreamy-dress (profile+mobilenet) | 330 ms |
| 61 | Half-Up Side Braid | 1 | king penguin 0% / Windsor tie 0% / suit 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 333 ms |
| 62 | Over-Shoulder Braid | 1 | wig 0% / papillon 0% / brassiere 0% | natural | Nude rosy | y2k (profile+mobilenet) | 331 ms |
| 63 | Soft Waves Half-Up | 1 | wig 0% / overskirt 0% / hoopskirt 0% | natural | Nude rosy | dreamy-dress (profile+mobilenet) | 333 ms |
| 64 | Long Loose Waves | 1 | wig 0% / gasmask 0% / neck brace 0% | natural | Nude rosy | dreamy-dress (profile+mobilenet) | 342 ms |
| 65 | Star Pin Low Updo | 0 | hair slide 0% / brassiere 0% / wig 0% | natural | Cokelat | baddie (profile+mobilenet) | 329 ms |
| 66 | Boho Side Braid | 1 | wig 0% / brassiere 0% / neck brace 0% | natural | Nude rosy | soft-casual (profile+mobilenet) | 327 ms |
| 67 | Twisted Half-Up Waves | 0 | overskirt 0% / wig 0% / hoopskirt 0% | natural | Cokelat | dreamy-dress (profile+mobilenet) | 329 ms |
| 68 | Sleek Front Braids | 1 | overskirt 0% / hoopskirt 0% / wig 0% | natural | Nude rosy | dreamy-dress (profile+mobilenet) | 368 ms |
| 69 | Long Side-Swept Layers | 0 | wig 0% / hair slide 0% / head cabbage 0% | natural | Kuning muda | vintage (profile) | 330 ms |
| 70 | Accent Braid Waves | 1 | wig 0% / brassiere 0% / neck brace 0% | clean-girl | Krem | baddie (profile+mobilenet) | 327 ms |
| 71 | Beaded Double Braids | 1 | cloak 0% / overskirt 0% / fur coat 0% | natural | Kuning muda | rich-girl (profile+mobilenet) | 326 ms |
| 72 | Side Braid | 0 | hair slide 0% / head cabbage 0% / bolo tie 0% | natural | Cokelat | old-money (profile) | 327 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 38, lab coat: 1, hand blower: 1, suit: 1, hair slide: 10, trilobite: 1, frying pan: 1, head cabbage: 3, loupe: 1, neck brace: 1, soap dispenser: 1, overskirt: 7, cloak: 2, velvet: 1, quill: 1, gasmask: 1, king penguin: 1 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 1, igari: 3, latte: 6, gyaru: 2, korean: 5, clean-girl: 4, vanilla: 2, soft: 1, grunge: 3, natural: 43, y2k: 2 |
| Gaya outfit (profil warna; tidak ada label pakaian di top-3) | city-girl: 2, romantic-minimal: 17, baddie: 8, vintage: 11, preppy: 2, old-money: 10, soft-casual: 2, cowgirl: 6, y2k: 4, dreamy-dress: 6, coquette: 1, cottage-girl: 1, stockholm: 1, rich-girl: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
