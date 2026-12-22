# Lampiran C â€” Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **20 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 20 foto | **19/20 = 95%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **504 ms** (maks. 712 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 20/20 |
| Rata-rata keyakinan analisis makeup | 0.82 |
| Gaya outfit diambil dari label MobileNet (vs heuristik piksel) | 0/20 |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 19 dari 20 foto referensi (95%); satu foto (`space-buns`) gagal karena wajah kecil dan tertutup bayangan rambut â€” sistem menandainya sebagai peringatan sehingga pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis piksel (warna bibir & area mata) memberi gaya non-natural pada 20/20 foto; ini konsisten dengan ground truth bahwa seluruh foto referensi adalah potret bergaya dengan makeup. (3) MobileNet v1 Î±0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (13) dan `hair slide` (3) â€” wajar karena objek dominan adalah rambut; karena itu sinyal gaya pakaian dari model dipakai **hanya jika label pakaian/aksesori muncul di 3 peringkat teratas**, dan untuk foto potret (bukan foto outfit) sistem memakai heuristik piksel. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | soft-glam | Terakota | bohemian (heuristic) | 600 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | soft-glam | Kuning muda | minimalist (heuristic) | 423 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | soft-glam | Cokelat | minimalist (heuristic) | 448 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | editorial | Cokelat | bohemian (heuristic) | 391 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | soft-glam | Cokelat | minimalist (heuristic) | 317 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | soft-glam | Cokelat | bohemian (heuristic) | 301 ms |
| 7 | Curly Hair | 1 | wig 0% / feather boa 0% / chain mail 0% | soft-glam | Cokelat | formal (heuristic) | 270 ms |
| 8 | Afro | 1 | wig 0% / fur coat 0% / bearskin 0% | soft-glam | Cokelat | formal (heuristic) | 359 ms |
| 9 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | soft-glam | Kuning muda | bohemian (heuristic) | 712 ms |
| 10 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | bold | Kuning muda | bohemian (heuristic) | 595 ms |
| 11 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | soft-glam | Kuning muda | minimalist (heuristic) | 598 ms |
| 12 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | soft-glam | Kuning muda | minimalist (heuristic) | 538 ms |
| 13 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | soft-glam | Cokelat | formal (heuristic) | 561 ms |
| 14 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | soft-glam | Kuning muda | minimalist (heuristic) | 595 ms |
| 15 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | soft-glam | Cokelat | minimalist (heuristic) | 668 ms |
| 16 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | soft-glam | Cokelat | elegant (heuristic) | 620 ms |
| 17 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft-glam | Cokelat | casual (heuristic) | 553 ms |
| 18 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | soft-glam | Cokelat | minimalist (heuristic) | 527 ms |
| 19 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | soft-glam | Cokelat | minimalist (heuristic) | 414 ms |
| 20 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | soft-glam | Cokelat | minimalist (heuristic) | 581 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 13, lab coat: 1, hand blower: 1, suit: 1, hair slide: 3, trilobite: 1 |
| Gaya makeup (heuristik + deteksi wajah) | soft-glam: 18, editorial: 1, bold: 1 |
| Gaya outfit (heuristik piksel karena tidak ada label pakaian di top-3) | bohemian: 5, minimalist: 10, formal: 3, elegant: 1, casual: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (13 pemeriksaan).
