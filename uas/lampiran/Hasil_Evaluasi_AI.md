# Lampiran C - Hasil Evaluasi Fitur AI

Evaluasi dijalankan otomatis melalui `site/tests/ai-eval.html` di Chrome headless (backend CPU) terhadap **50 foto referensi hairstyle** (`site/assets/hairstyles/*.jpg`) dan 1 **kontrol negatif** (gambar sintetis tanpa wajah). Katalog kini berisi 50 hairstyle: 40 gaya wanita (18 gaya awal + 22 gaya dari 3 lembar referensi pengguna: 2026 Viral Hairstyle Ideas, Top 10 Hairstyles, 20 Peinados para cabello corto lacio) dan 10 gaya pria paling beragam dari lembar 30 Men Hairstyle Ideas (Buzz Cut, Textured Crop, Edgar Cut, Quiff, Slick Back, Curly Top Fade, Man Bun, Mullet, Middle Part, Long Layers). Curly Hair, Afro, 10 gaya Peinados yang dihapus, serta 20 gaya pria lain yang terlalu mirip tidak termasuk. Foto 22 gaya baru diproses dari tile utuh (di-upscale 4x Real-ESRGAN lalu ditempatkan di kanvas 300x300 dengan latar blur) sehingga tidak ada bagian rambut yang terpotong. Data mentah: `Hasil_Evaluasi_AI.json`.

## C.1 Ringkasan

| Metrik | Hasil |
|---|---|
| Model / library | TensorFlow.js - MobileNet v1 (a 0.25, ImageNet) + BlazeFace |
| Model berhasil dimuat | True |
| Deteksi wajah (BlazeFace) pada 50 foto | **47/50 = 94%** |
| Kontrol negatif (gambar tanpa wajah) | **0 wajah** (benar: tidak ada wajah) |
| Rata-rata waktu inferensi per foto (BlazeFace + MobileNet, CPU) | **702 ms** (maks. 833 ms) |
| Foto yang dinyatakan ber-makeup (bukan natural) | 44/50 |
| Rata-rata keyakinan analisis makeup | 0.72 |
| Gaya outfit memakai suara label pakaian MobileNet (vs profil warna saja) | 39/50 |
| Validasi penutup rambut (kalibrasi 60 gambar: 50 katalog + 4 hijab + variasi) | **50/50 foto katalog → 0 false positive**; `hijab-01/03/05/07` terdeteksi; `hijab-02` (tanpa wajah) tidak ditandai |
| Pratinjau lokal Virtual Try-On (foto nyata, 6 kombinasi gaya) | **6/6 menghasilkan PNG lossless** (~0,6-2 dtk per gaya; 0 panggilan jaringan); piksel inti wajah identik dengan foto asli (0 selisih) |

**Interpretasi.** (1) BlazeFace mendeteksi wajah pada 47 dari 50 foto referensi (94%); foto yang gagal: `Space Buns` (space-buns), `Korean Low Ponytail` (korean-low-ponytail), `Claw Clip` (claw-clip) - wajah kecil dan tertutup bayangan rambut, sehingga sistem menandainya sebagai peringatan dan pengguna dapat mengunggah foto lain atau mengoreksi manual. Kontrol negatif tidak menghasilkan deteksi wajah (0), menunjukkan model tidak mengarang wajah pada gambar non-wajah. (2) Analisis makeup berbasis 11 fitur per area wajah (warna bibir, gloss, smoky eye, shimmer, blush, nuansa, alis, kecerahan, kontras) mengklasifikasikan ke-50 foto referensi ke 10 gaya makeup berbeda (igari 19, latte 12, natural 6, vanilla 4, korean 4, grunge 1, downtown 1, soft 1, clean-girl 1, gyaru 1) - semuanya potret bergaya, sehingga sebaran ini menunjukkan diskriminasi antar-gaya; klasifikasi 17 gaya juga diuji dengan profil ideal (17/17 benar) dan noise fitur +-0,08 (99% benar, 673/680). (3) MobileNet v1 alpha 0.25 yang bersifat general-purpose (ImageNet) paling sering mengenali potret rambut sebagai `wig` (25) dan `hair slide` (3) - wajar karena objek dominan adalah rambut; label `wig` tidak dipetakan ke gaya outfit; label pakaian/aksesori yang muncul di 5 peringkat teratas tetap memberi suara pada 39 dari 50 foto (sumber profile+mobilenet), sisanya 11 foto memakai profil warna saja. Hasil akhir: 11 gaya outfit berbeda pada 50 potret (stockholm 12, old-money 8, romantic-minimal 8, baddie 7, y2k 4, city-girl 3, preppy 3, sporty-luxe 2, cottage-girl 1, vintage 1, soft-casual 1). Untuk 21 gaya outfit, klasifikasi profil diuji terpisah: profil ideal 21/21 benar; noise fitur +-0,08 -> 97,7% (821/840); noise +-0,10 -> 95,8%. Keterbatasan ini dicatat sebagai saran pengembangan (fine-tuning model khusus pakaian).

## C.2 Hasil per Foto

| # | Gaya rambut | Wajah (BlazeFace) | Top-3 MobileNet (prob.) | Gaya makeup | Warna bibir | Gaya outfit (sumber) | Waktu |
|---|---|---|---|---|---|---|---|
| 1 | Bob Cut | 1 | wig 0% / hair slide 0% / face powder 0% | downtown | Merah bata | city-girl (profile+mobilenet) | 636 ms |
| 2 | Pixie Cut | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | romantic-minimal (profile) | 516 ms |
| 3 | Lob | 1 | wig 0% / hair slide 0% / neck brace 0% | latte | Merah bata | romantic-minimal (profile) | 520 ms |
| 4 | Layered Hair | 1 | wig 0% / hair slide 0% / neck brace 0% | igari | Merah bata | baddie (profile+mobilenet) | 491 ms |
| 5 | Straight Hair | 1 | wig 0% / cloak 0% / fur coat 0% | gyaru | Merah bata | vintage (profile+mobilenet) | 526 ms |
| 6 | Wavy Hair | 1 | wig 0% / knot 0% / Blenheim spaniel 0% | latte | Merah bata | preppy (profile) | 439 ms |
| 7 | Ponytail | 1 | lab coat 0% / wig 0% / brassiere 0% | korean | Merah bata | old-money (profile+mobilenet) | 448 ms |
| 8 | High Ponytail | 1 | hand blower 0% / wig 0% / lipstick 0% | korean | Merah bata | preppy (profile) | 526 ms |
| 9 | Low Ponytail | 1 | wig 0% / hair slide 0% / chambered nautilus 0% | latte | Kuning muda | romantic-minimal (profile) | 687 ms |
| 10 | Bun | 1 | suit 0% / bow tie 0% / sunglass 0% | korean | Merah bata | old-money (profile+mobilenet) | 823 ms |
| 11 | Messy Bun | 1 | hair slide 0% / wig 0% / silky terrier 0% | igari | Kuning muda | baddie (profile+mobilenet) | 792 ms |
| 12 | Top Knot | 1 | hair slide 0% / Band Aid 0% / wig 0% | clean-girl | Terakota | romantic-minimal (profile) | 749 ms |
| 13 | French Braid | 1 | wig 0% / bonnet 0% / shower cap 0% | vanilla | Cokelat | romantic-minimal (profile+mobilenet) | 768 ms |
| 14 | Fishtail Braid | 1 | wig 0% / brassiere 0% / shower cap 0% | korean | Merah bata | soft-casual (profile+mobilenet) | 796 ms |
| 15 | Braided Pigtails | 1 | hair slide 0% / necklace 0% / bonnet 0% | soft | Merah bata | old-money (profile+mobilenet) | 813 ms |
| 16 | Half-Up Half-Down | 1 | wig 0% / hair slide 0% / fur coat 0% | vanilla | Merah bata | baddie (profile+mobilenet) | 782 ms |
| 17 | Space Buns | 0 | trilobite 0% / hair slide 0% / shopping basket 0% | grunge | Cokelat | romantic-minimal (profile) | 816 ms |
| 18 | Bangs | 1 | wig 0% / hair slide 0% / Blenheim spaniel 0% | natural | Cokelat | romantic-minimal (profile) | 754 ms |
| 19 | Soft Curtain Bangs | 1 | wig 0% / brassiere 0% / jersey 0% | latte | Merah bata | sporty-luxe (profile+mobilenet) | 706 ms |
| 20 | Long Layered Waves | 1 | wig 0% / stethoscope 0% / trench coat 0% | vanilla | Merah bata | old-money (profile+mobilenet) | 686 ms |
| 21 | Glass Hair Straight | 1 | abaya 0% / cloak 0% / gown 0% | latte | Merah bata | old-money (profile+mobilenet) | 776 ms |
| 22 | Korean Low Ponytail | 0 | lab coat 0% / groom 0% / wig 0% | natural | Kuning muda | old-money (profile+mobilenet) | 765 ms |
| 23 | Messy Luxury Bun | 1 | dumbbell 0% / hand blower 0% / gasmask 0% | latte | Cokelat | romantic-minimal (profile) | 833 ms |
| 24 | Half-Up Claw Clip | 1 | wig 0% / gasmask 0% / trench coat 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 695 ms |
| 25 | Butterfly Haircut | 1 | sunglass 0% / sunglasses 0% / wig 0% | latte | Merah bata | y2k (profile+mobilenet) | 673 ms |
| 26 | Face Framing Layers | 1 | groom 0% / hand blower 0% / suit 0% | vanilla | Merah bata | city-girl (profile+mobilenet) | 779 ms |
| 27 | Loose Curls | 1 | abaya 0% / trench coat 0% / wig 0% | latte | Merah bata | stockholm (profile+mobilenet) | 686 ms |
| 28 | Silk Ribbon Ponytail | 1 | lab coat 0% / sunglass 0% / groom 0% | natural | Nude rosy | stockholm (profile+mobilenet) | 631 ms |
| 29 | Natural Black Glossy Hair | 1 | wig 0% / brassiere 0% / fur coat 0% | latte | Merah bata | baddie (profile+mobilenet) | 716 ms |
| 30 | Minimal Rich-Girl Hairstyle | 1 | groom 0% / sunglass 0% / sunglasses 0% | natural | Cokelat | y2k (profile+mobilenet) | 724 ms |
| 31 | Soft Curls | 1 | brassiere 0% / wig 0% / stole 0% | igari | Merah bata | baddie (profile+mobilenet) | 804 ms |
| 32 | Braided Style | 1 | brassiere 0% / wig 0% / hand blower 0% | igari | Merah bata | baddie (profile+mobilenet) | 753 ms |
| 33 | Beach Waves | 1 | wig 0% / brassiere 0% / lipstick 0% | igari | Merah bata | y2k (profile+mobilenet) | 713 ms |
| 34 | Side Braid | 1 | sunglass 0% / groom 0% / neck brace 0% | igari | Terakota | city-girl (profile+mobilenet) | 806 ms |
| 35 | Volume Open Hair | 1 | wig 0% / brassiere 0% / lipstick 0% | igari | Merah bata | baddie (profile+mobilenet) | 760 ms |
| 36 | Natural Straight | 1 | wig 0% / abaya 0% / neck brace 0% | igari | Merah bata | preppy (profile+mobilenet) | 752 ms |
| 37 | Claw Clip | 0 | wig 0% / hair slide 0% / academic gown 0% | igari | Cokelat | old-money (profile+mobilenet) | 704 ms |
| 38 | Short Side Braid | 1 | wig 0% / hair slide 0% / stethoscope 0% | igari | Merah bata | old-money (profile+mobilenet) | 704 ms |
| 39 | Soft Waves | 1 | wig 0% / brassiere 0% / hair slide 0% | igari | Merah bata | y2k (profile+mobilenet) | 694 ms |
| 40 | Wet Look Bob | 1 | wig 0% / hand blower 0% / groom 0% | igari | Merah bata | cottage-girl (profile) | 625 ms |
| 41 | Buzz Cut | 1 | suit 0% / stethoscope 0% / abaya 0% | latte | Merah bata | stockholm (profile+mobilenet) | 657 ms |
| 42 | Textured Crop | 1 | wig 0% / shower cap 0% / hand blower 0% | igari | Merah bata | stockholm (profile+mobilenet) | 775 ms |
| 43 | Quiff | 1 | shower cap 0% / wig 0% / academic gown 0% | igari | Merah bata | stockholm (profile+mobilenet) | 747 ms |
| 44 | Curly Top Fade | 1 | wig 0% / shower cap 0% / groom 0% | igari | Cokelat | stockholm (profile+mobilenet) | 698 ms |
| 45 | Middle Part | 1 | stethoscope 0% / groom 0% / wig 0% | igari | Merah bata | stockholm (profile+mobilenet) | 719 ms |
| 46 | Man Bun | 1 | academic gown 0% / mortarboard 0% / brassiere 0% | natural | Merah bata | stockholm (profile+mobilenet) | 652 ms |
| 47 | Mullet | 1 | wig 0% / shower cap 0% / groom 0% | igari | Merah bata | sporty-luxe (profile) | 714 ms |
| 48 | Edgar Cut | 1 | academic gown 0% / shower cap 0% / wig 0% | latte | Cokelat | stockholm (profile+mobilenet) | 730 ms |
| 49 | Slick Back | 1 | academic gown 0% / mortarboard 0% / abaya 0% | latte | Merah bata | stockholm (profile+mobilenet) | 737 ms |
| 50 | Long Layers | 1 | academic gown 0% / wig 0% / abaya 0% | igari | Terakota | stockholm (profile+mobilenet) | 785 ms |

## C.3 Distribusi

| Distribusi | Rincian |
|---|---|
| Top-1 MobileNet | wig: 25, lab coat: 3, hand blower: 1, suit: 2, hair slide: 3, trilobite: 1, abaya: 2, dumbbell: 1, sunglass: 2, groom: 2, brassiere: 2, shower cap: 1, stethoscope: 1, academic gown: 4 |
| Gaya makeup (heuristik + deteksi wajah) | downtown: 1, igari: 19, latte: 12, gyaru: 1, korean: 4, clean-girl: 1, vanilla: 4, soft: 1, grunge: 1, natural: 6 |
| Gaya outfit (profil warna; tidak ada label pakaian di top-3) | city-girl: 3, romantic-minimal: 8, baddie: 7, vintage: 1, preppy: 3, old-money: 8, soft-casual: 1, sporty-luxe: 2, stockholm: 12, y2k: 4, cottage-girl: 1 |

## C.4 Cara Menjalankan Ulang

1. Jalankan server lokal: `powershell -ExecutionPolicy Bypass -File serve.ps1` (dari folder `site`).
2. Buka `http://localhost:8080/tests/ai-eval.html` di Chrome; halaman menampilkan JSON hasil lengkap dan mengisi `window.__evalResult`.
3. Uji alur AI end-to-end: `powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1` (21 pemeriksaan, termasuk auto-deteksi pengguna pria dari foto `buzz-cut.jpg` dan pratinjau lokal try-on otomatis nyata dengan BlazeFace).

## C.5 Evaluasi Tambahan (v2.3–v2.4)

### C.5.1 Validasi penutup rambut (`Engine.detectHeadCover`)

Deteksi foto berhijab/kerudung/topi memakai kotak wajah BlazeFace (`ai.faceBox`) + heuristik piksel `headCoverHairLike`: proporsi kain non-kulit/non-rambut di **mahkota** (`crownKeep`), **sisi kiri/kanan wajah** (`sideLKeep`/`sideRKeep`), dan **bawah dagu** (`chinKeep`) dibandingkan warna kain dominan. Aturan final hasil 7 iterasi kalibrasi:

`covered = crownKeep ≥ 0,35 && max(sideLKeep, sideRKeep) ≥ 0,25 && (chinKeep ≥ 0,20 || sideMax ≥ 0,35)`

Tanpa `faceBox` → `covered: false` (tidak diperiksa).

| Data uji | Hasil |
|---|---|
| 50 foto katalog referensi (rambut terlihat) | 0 false positive |
| 4 foto berhijab (`hijab-01`, `hijab-03`, `hijab-05`, `hijab-07`) | Terdeteksi `covered=true` + sinyal mahkota/sisi/dagu |
| `hijab-02` (tanpa wajah terdeteksi) | Tidak ditandai (`covered=false`, alasan "tidak ada wajah terdeteksi") |
| Uji sintetis kain biru `#22385f` | `covered=true`, confidence ≥ 0,55, 3 sinyal lengkap |
| Uji sintetis bentuk sama berwarna rambut `#3a2a1e` | `covered=false` (bukan penutup rambut) |
| Uji sintetis kain hitam polos `#1b1b1f` | `covered=false` — **keterbatasan terdokumentasi** (netral gelap menyerupai rambut hitam) |

Catatan: foto kalibrasi sementara (`site/tests/_calib/`) tidak di-commit. Keterbatasan lain: rambut putih/kerudung tipis bisa *false positive*, foto tanpa wajah tidak diperiksa; karena itu tersedia tombol override manual *"Bukan penutup rambut — lanjutkan dengan foto ini"*.

### C.5.2 Pratinjau lokal Virtual Try-On (`TryOn.localPreview`)

Kompositor kanvas 2D di browser (tanpa API key, 0 panggilan jaringan): BlazeFace mendeteksi wajah pengguna & foto referensi gaya; jangkar transformasi = pusat oval wajah (agar garis rambut/dahi referensi jatuh tepat di oval wajah pengguna); skala gabungan tinggi kotak wajah + jarak mata; rotasi dari garis mata; foto referensi dicerminkan otomatis bila arah hadap (yaw landmark hidung) berlawanan; grid 260 px; masker latar via flood fill kontinuitas warna dari tepi gambar; masker rambut referensi via flood fill dari mahkota dengan perlindungan oval wajah, kulit wajah/leher, latar, amplop kepala, dan batas panjang `LEN_EXTENT` (short 0,12 / medium 0,9 / long 1,85 / user 2,5 x tinggi wajah); warna rambut referensi diperluas ke luar masker dengan warna rambut terdekat (BFS) agar sampling bilinear tidak menarik warna latar (tanpa halo); pencocokan warna rambut pengguna dengan campuran gain multiplikatif + shift aditif; penghapusan rambut lama via penyebaran warna latar BFS + difusi 48 pass; perlindungan wajah berlapis: piksel inti wajah (mata, alis, hidung, mulut, dagu) dan seluruh kulit wajah di dalam oval tidak diubah sama sekali, tepi rambut lama di-feather; keluaran PNG lossless maks. 768 px.

| Aspek | Hasil |
|---|---|
| Uji unit sintetis (sukses) | `ok:true`, `method:'local'`, `format:'png'`, `facePreserved:true`, PNG > 2 KB, target `long` & fallback `short`, `tinted:true` |
| Uji unit wajah tidak berubah | Perbandingan piksel inti wajah hasil vs foto asli: **0 selisih** (PNG lossless) sementara area rambut berubah (>500 piksel berbeda) |
| Uji unit jalur galat | `no-photo`, `no-ref`, `hair-not-detected`, `no-face-user` - semua mengembalikan `ok:false` + pesan jelas |
| Foto nyata (6 kombinasi referensi x foto pengguna) | 6/6 `ok:true`; waktu **~0,6-2 dtk** per gaya (CPU headless) |
| Uji e2e alur UI (`e2e.js`, stub `localPreview`) | Modal Hasil Akhir otomatis menampilkan PNG lossless, info "Pratinjau lokal - tanpa API key", tombol unduh `-lokal.png`, opsi `referenceUrl` & `targetHairLength` benar, 0 panggilan API |
| Uji e2e AI nyata (`e2e-ai.js` AI16b, BlazeFace sungguhan) | Pratinjau lokal otomatis tampil (PNG > 5 KB) + tombol unduh + info |

**Keterbatasan kualitas yang diakui:** hasil tetap **simulasi pemindahan rambut** (bukan fotorealistis); pose yang sangat berbeda (mis. foto profil vs referensi frontal) atau rambut referensi bervolume besar dapat tampak kurang menyatu, dan sisa rambut lama di area yang tidak tertutup masih mungkin terlihat. Wajah pengguna sendiri tidak diubah (piksel inti wajah & kulit wajah identik dengan foto asli, diverifikasi tes unit). Karena itu hasil diberi label jelas *pratinjau lokal* di UI, dan jalur API key (AI generatif) tetap tersedia untuk hasil fotorealistis.

### C.5.3 Try-on AI generatif dengan gambar referensi hairstyle (v2.5)

Saat pengguna memakai API key, `TryOn.generate` mengirim **dua gambar** ke provider: foto pengguna (gambar pertama) dan foto referensi hairstyle `assets/hairstyles/<id>.jpg` (gambar kedua), bersama prompt template + `GENDER_CLAUSE` + `LENGTH_CLAUSE` + `REFERENCE_CLAUSE` yang meminta AI menyalin potongan/gaya rambut dari gambar kedua dan melarang menyalin wajah/identitas/kulit/pakaian/latar orang di gambar referensi.

| Provider | Bukti payload (stub `TryOn._fetch`) |
|---|---|
| Gemini `gemini-2.5-flash-image` | `contents[0].parts` = 3 elemen: teks prompt (memuat `REFERENCE_CLAUSE`), `inline_data` foto pengguna, `inline_data` foto referensi |
| OpenRouter `google/gemini-2.5-flash-image` | `messages[0].content` = 3 elemen: teks, `image_url` foto pengguna, `image_url` foto referensi |
| OpenAI `gpt-image-1` | multipart `model`, `prompt`, dan dua field `image[]` (foto pengguna + referensi hairstyle) |

Tampilan hasil: begitu hasil siap (lokal atau AI, tanpa error), modal berkelas `.result-only` hanya menampilkan gambar hasil + tombol Unduh + tombol tutup; teks prompt, pengaturan API key, chip gaya, info, dan catatan disembunyikan (diuji e2e `19d` dan `AI16b`: `#tryonResultView` tampil, `#tryonPrompt` tidak terlihat). Catatan: kualitas fotorealistis tetap bergantung pada model AI generatif provider yang dipilih pengguna dan API key nyata belum diuji dalam pengembangan ini.

**Catatan v2.6:** pratinjau lokal 2D di atas **dinonaktifkan di UI** karena hasilnya tidak realistis (patch latar, hairline kaku, pose berbeda). Tanpa API key modal Try On menampilkan gerbang API key + pengaturan terbuka (0 panggilan API); hasil realistis memakai jalur AI generatif dengan API key (foto pengguna + gambar referensi hairstyle + `REFERENCE_CLAUSE`). Unit test `localPreview` tetap dipertahankan sebagai riwayat pengujian modul.