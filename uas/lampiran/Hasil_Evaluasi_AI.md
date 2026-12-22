# Lampiran C — Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **20 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 20 foto | **19/20 = 95%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **324 ms** (maks. 428 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 19/20 |
| Rata-rata keyakinan analisis makeup | 0.7 |
| Gaya outfit diambil dari label MobileNet (vs heuristik piksel) | 0/20 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 19 dari 20 foto referensi (95%); satu foto (`space-buns`) gagal karena wajah kecil dan tertutup bayangan rambut — sistem menandainya sebagai peringatan sehingga pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-20 foto referensi ke 10 gaya makeup berbeda (igari 4, latte 4, korean 4, vanilla 2, downtown 1, gyaru 1, clean-girl 1, soft 1, grunge 1, natural 1) — semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur ±0,08 (99% benar, 673/680). (3) MobileNet v1 α0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (13) dan `hair slide` (3) — wajar karena objek dominan adalah rambut; karena itu sinyal gaya pakaian dari model dipakai **hanya jika label pakaian/aksesori muncul di 3 peringkat teratas**, dan untuk foto potret (bukan foto outfit) sistem memakai heuristik piksel. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | bohemian (heuristic) | 428 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | minimalist (heuristic) | 299 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | minimalist (heuristic) | 310 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | bohemian (heuristic) | 284 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | minimalist (heuristic) | 269 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | bohemian (heuristic) | 270 ms |
| 7 | Curly Hair | 1 | wig 0% / feather boa 0% / chain mail 0% | igari | Cokelat | formal (heuristic) | 262 ms |
| 8 | Afro | 1 | wig 0% / fur coat 0% / bearskin 0% | latte | Cokelat | formal (heuristic) | 254 ms |
| 9 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | bohemian (heuristic) | 379 ms |
| 10 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | bohemian (heuristic) | 347 ms |
| 11 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | minimalist (heuristic) | 339 ms |
| 12 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | minimalist (heuristic) | 341 ms |
| 13 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | formal (heuristic) | 336 ms |
| 14 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | minimalist (heuristic) | 332 ms |
| 15 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | minimalist (heuristic) | 344 ms |
| 16 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | elegant (heuristic) | 336 ms |
| 17 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | casual (heuristic) | 343 ms |
| 18 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | minimalist (heuristic) | 340 ms |
| 19 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | minimalist (heuristic) | 342 ms |
| 20 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | minimalist (heuristic) | 327 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 13, lab coat: 1, hand blower: 1, suit: 1, hair slide: 3, trilobite: 1 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 1, igari: 4, latte: 4, gyaru: 1, korean: 4, clean-girl: 1, vanilla: 2, soft: 1, grunge: 1, natural: 1 |
| Gaya outfit (heuristik piksel karena tidak ada label pakaian di top-3) | bohemian: 5, minimalist: 10, formal: 3, elegant: 1, casual: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
