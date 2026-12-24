# UAS AI dalam Bisnis — Dyson AI StyleMatch

Proyek individu UAS mata kuliah **AI dalam Bisnis**: memilih perusahaan multinasional (**Dyson**), menemukan masalah bisnisnya (*product discovery* kategori perawatan rambut), lalu membangun aplikasi web dengan **fitur AI yang benar-benar berjalan** (Opsi A) menggunakan AI coding agent (**OpenCode**).

> **Nama / NIM / Dosen belum diisi** pada halaman sampul laporan dan slide (ditandai `____`). Ganti placeholder di `uas/laporan/laporan.html` (bagian `.cover .meta`) dan `uas/slides/slides.html` (slide 1 & 13), lalu render ulang PDF (lihat bagian *Membuat ulang PDF*).

## 1. Luaran UAS

| # | Luaran yang diminta | Berkas | Keterangan |
|---|---|---|---|
| 1 | **Laporan proyek PDF, 16 halaman** (di luar cover & lampiran) | `uas/laporan/Laporan_UAS_AI_dalam_Bisnis_Dyson_AI_StyleMatch.pdf` | 17 halaman = cover + **5 halaman laporan** + **11 halaman screenshot & penjelasan** (termasuk halaman *Virtual Try-On*; sumber: `uas/laporan/laporan.html`, 19 gambar di `uas/laporan/img/`) |
| 2 | **Source code + link repositori** | folder `site/` (aplikasi) dan repositori git lokal ini (branch `main`) | Riwayat commit menunjukkan proses pengerjaan. Untuk GitHub/GitLab: lihat bagian *Mendorong ke GitHub* |
| 3 | **Aplikasi berjalan / petunjuk instalasi** | `site/index.html`, `site/serve.ps1`, `site/README.md` | Jalankan `serve.ps1` → `http://localhost:8080`. Tanpa server pun `index.html` tetap berjalan (analisis cadangan) |
| 4 | **Log coding agent** (lampiran: prompt penting, hasil, perbaikan) | `uas/lampiran/Log_Coding_Agent.md` dan `Lampiran_UAS_Dyson_AI_StyleMatch.pdf` (Lampiran A) | Berisi tabel prompt, kendala teknis & solusi, contoh prompt terstruktur |
| 5 | **Slide presentasi** (PDF/PPTX) | `uas/slides/Slide_Presentasi_UAS_Dyson_AI_StyleMatch.pdf` (13 slide, 16:9) | Sumber: `uas/slides/slides.html` |

**Lampiran (tidak dihitung 16 halaman):** `uas/lampiran/Lampiran_UAS_Dyson_AI_StyleMatch.pdf` berisi:
- **Lampiran A** — Log Penggunaan Coding Agent
- **Lampiran B** — Tabel Pengujian Fungsional (black-box, TC-01…TC-52)
- **Lampiran C** — Hasil Evaluasi Fitur AI (ringkasan + 20 foto + distribusi; data mentah `Hasil_Evaluasi_AI.json`)
- **Daftar Pustaka**

## 2. Ringkasan Aplikasi

**Dyson AI StyleMatch** mengubah foto outfit/makeup konsumen menjadi **3 rekomendasi gaya rambut** (dari 47 gaya populer) beserta alasan, **produk Dyson** + aksesori, dan **panduan styling**.

- **Alur:** pilih mode (Outfit / Makeup / Complete Look) — **tanpa memilih Wanita/Pria** → unggah foto atau **ambil foto dengan kamera** → **gender & panjang rambut dideteksi otomatis** (MobileNet + BlazeFace + heuristik piksel) dan analisis berjalan **otomatis** → 3 rekomendasi langsung tampil → **hasil akhir langsung mengubah gaya rambut di foto pengguna** sesuai rekomendasi teratas lewat try-on otomatis (tanpa klik tambahan) → detail → tutorial → simpan favorit / klik *View Dyson Product*.
- **Validasi penutup rambut (hijab/kerudung/topi):** foto yang memakai penutup rambut **terdeteksi otomatis dan ditolak** (`Engine.detectHeadCover` + `headCoverHairLike`, ambang terkalibrasi pada 60 gambar: 50 foto katalog → 0 false positive; hijab-01/03/05/07 terdeteksi) dengan pesan *"Foto tidak valid: terdeteksi penutup rambut (hijab/kerudung/topi)…"*; analisis otomatis diblokir dan tombol lanjut dinonaktifkan sampai foto diganti. Tersedia tombol *"Bukan penutup rambut — lanjutkan dengan foto ini"* untuk mengabaikan deteksi. Keterbatasan: hijab hitam polos bisa lolos, rambut putih/topi bisa false positive, foto tanpa wajah tidak diperiksa.
- **Aturan ketat:** pengguna pria hanya menerima hairstyle pria (dan di-try-on dengan gaya pria — tidak pernah menjadi rambut wanita); pengguna wanita hanya hairstyle wanita. Rambut panjang tidak pernah diubah menjadi pendek dan rambut pendek tidak pernah diubah menjadi panjang, baik di rekomendasi maupun di prompt try-on. Profil hasil deteksi dapat dikoreksi manual di halaman **Koreksi Hasil Analisis AI** (kartu *Profil Rambut Terdeteksi Otomatis*: gender Wanita/Pria, panjang Short/Medium/Long).
- **Opsi opsional:** *Ubah preferensi* (hair type, hair length, occasion, style preference) dan *Koreksi hasil analisis AI* (profil otomatis, warna, gaya outfit/makeup, lipstik).
- **Fitur Try On — Coba di Foto Saya sudah dihapus (v2.8).** Tombol Try On di kartu rekomendasi & halaman detail, modal Hasil Akhir, try-on otomatis, `js/tryon.js`, serta endpoint proxy AI server (`/api/tryon/*`) dihapus. Aplikasi berfokus pada rekomendasi 3 gaya rambut, produk Dyson, dan tutorial styling.
- **Validasi penutup rambut (hijab/kerudung/topi) & wajah tertutup (v2.9):** foto unggahan maupun **hasil kamera** yang terdeteksi penutup rambut otomatis ditandai **tidak valid** (blocking); tidak ada tombol override, analisis diblokir, rekomendasi/analisis yang tersisa dihapus, dan **tidak ada rekomendasi yang dibuat**. Foto tanpa wajah terdeteksi (BlazeFace 0 wajah, mis. niqab/penutup kepala penuh) pada mode Makeup/Complete Look juga dianggap tidak valid. Termasuk **hijab kain gelap/hitam polos** (contoh: pashmina/shawl hitam, cokelat tua, navy) dan hijab dengan topi/aksesori: aturan kain gelap + gabungan kain mendeteksi kain yang menutup **kedua sisi wajah + mahkota + leher** sementara kulit leher tidak terlihat; diuji 0 false positive pada 50 foto katalog. Jika hasil lama masih tampil setelah pembaruan, lakukan **hard refresh** (Ctrl+F5) karena sesi browser bisa menyimpan rekomendasi lama (kini juga ada pengaman yang mengalihkan sesi lama ber-penutup rambut).
- **Kamera real-time (v3.0):** saat kamera dibuka, bingkai kamera diperiksa berkala (BlazeFace + `detectHeadCover`); jika terdeteksi **hijab/penutup kepala** atau wajah tidak terlihat (0 wajah) muncul **badge merah "Foto tidak valid"** di jendela kamera, bingkai berubah merah, tombol jepret dinonaktifkan, dan tidak ada rekomendasi yang dibuat. Validasi yang sama tetap berjalan setelah jepret/unggah; override manual sudah dihapus.
- **7 foto model rambut pria (v3.0):** katalog pria kini 7 gaya dengan foto model berbeda — **Clean Shave, Buzz Cut, Textured Crop, Quiff, Slick Back, Curly Top Fade, Middle Part** (total katalog 47 = 40 wanita + 7 pria).
- **Deteksi botak/rambut tipis pria (v3.0):** `Engine.detectHairDensity` mengukur cakupan rambut di mahkota & sisi atas kepala → **Botak / Tipis / Normal** (dapat dikoreksi manual di kartu profil). Pria botak hanya diberi **Clean Shave & Buzz Cut**; rambut tipis hanya **Clean Shave, Buzz Cut, Textured Crop**; gaya yang menuntut rambut tebal/panjang tidak disarankan.
- **Role:** Pengguna (tanpa akun, favorit di `localStorage`) dan **Admin** (`#/admin`, sandi demo `admin123`: bobot 6 faktor per jenis analisis, ambang batas, status katalog, statistik funnel).
- **Halaman:** Homepage (hero foto Dyson), Katalog 47 gaya, Choose Your Style, Upload/Kamera, Analisis, Hasil, Detail, Tutorial, Favorites, Finish, Preferensi, Kebijakan Privasi, Admin.

### Fitur AI (Opsi A — nyata, di browser)

| Komponen | Teknologi | Output |
|---|---|---|
| **Deteksi profil rambut otomatis** (gender + panjang) | BlazeFace (kotak wajah) + MobileNet (label pakaian/aksesori) + heuristik piksel: kekuatan riasan yang tahan noise (rona hangat foto, kemerahan/kilap bibir, shimmer, smoky eye), nuansa pink, kerapatan rambut di samping wajah (`sideFrac`) & ekstensi piksel | `gender` (Pria/Wanita + keyakinan + sumber), `hairLength` (Short/Medium/Long + keyakinan), sinyal yang terbaca; dipakai ketat untuk rekomendasi & prompt try-on; dapat dikoreksi manual di kartu *Profil Rambut Terdeteksi Otomatis* |
| Deteksi wajah | **BlazeFace** (Graph Model) | jumlah wajah; 0 wajah → peringatan + keyakinan makeup ≤ 0,66; kotak wajah dipakai untuk deteksi panjang rambut |
| **Validasi penutup rambut** (hijab/kerudung/topi) | BlazeFace (kotak wajah) + heuristik piksel `detectHeadCover`: penanda kain di mahkota, sisi wajah, & bawah dagu dibanding warna kulit & karakteristik rambut | `covered` (ya/tidak) + keyakinan + sinyal; foto berhijab → **tidak valid**, analisis diblokir sampai foto diganti atau deteksi di-override manual |
| Klasifikasi pakaian/adegan | **MobileNet v1 α0,25** (Layers Model, 1.000 kelas ImageNet) | Top-8 label → 38 kelas pakaian/aksesori menjadi suara untuk 21 gaya outfit (bobot 35% digabung dengan profil warna 65%) |
| Analisis outfit 21 gaya + 21 potongan | 13 fitur warna outfit (kecerahan, saturasi, kontras, keragaman, netral, gelap, terang, hangat, dingin, earthy, pastel, pink, denim) + suara label pakaian MobileNet (35%) | Gaya outfit dari 21 gaya (Clean Girl, Old Money, Stockholm, City Girl, Soft Casual, Rich Girl, Preppy, Romantic Minimal, Coquette, Cottage Girl, Dreamy Dress, Vintage, Y2K, Streetwear, Urban Edge, Sporty Luxe, Baggy, Casual Cool, Gothic, Baddie, Cowgirl) + 21 jenis potongan outfit (bonus +8 poin) + 3 kandidat + keyakinan; dapat dikoreksi manual |
| **Analisis outfit pria 8 gaya** (khusus gender Pria) | 13 fitur warna yang sama + label pakaian pria MobileNet (suit, trench coat, jean, sweatshirt, jersey, running shoe, dll.) | Taksonomi terpisah dari 21 gaya wanita: **Streetwear Pria, Smart Casual, Formal / Old Money, Casual Minimal, Sporty / Active, Urban / Edgy, Baggy / Relaxed, Vintage / Retro**; 7 hairstyle pria hanya memakai tag outfit pria (`m-*`) sehingga pencocokan outfit pria lebih sensitif dan tidak pernah memakai gaya/teks outfit wanita. |
| Analisis makeup 17 gaya | 11 fitur area wajah (kotak wajah & landmark BlazeFace): lipSat, lipLight, lipRed, gloss, smoke, shimmer, blush, warmth, brow, brightness, contrast | Gaya makeup dari 17 gaya (Korean, Clean Girl, Latina, Igari, Y2K, Grunge, Doll, Vanilla, Douyin, Soft, Downtown, Latte, Coquette, Natural, Gyaru, Baddie, Dark Feminine) + 3 kandidat teratas + keyakinan; dapat dikoreksi manual |
| Computer vision klasik | kanvas: kuantisasi warna | 3–5 warna dominan + palet |
| Mesin rekomendasi | aturan berskor berbobot | 3 gaya teratas (0–100), alasan personal, *Alternatif Terdekat* bila syarat tidak terpenuhi |

Library & model di-host lokal di `site/vendor/` (tanpa CDN): `tf.min.js` 4.20, `models/mobilenet` (1,8 MB), `models/blazeface` (0,45 MB). Inferensi 100% di browser; **foto tidak diunggah ke server**.

**Hasil evaluasi AI** (50 foto referensi + kontrol negatif): wajah terdeteksi **47/50 (94%)**; kontrol negatif **0 wajah**; rata-rata inferensi **702 ms** (CPU, maks. 833 ms); klasifikasi 17 gaya makeup: profil ideal **17/17** benar, noise fitur ±0,08 → **99%** (673/680); klasifikasi 21 gaya outfit: profil ideal **21/21** benar, noise ±0,08 → **97,7%** (821/840); 50 foto referensi terklasifikasi ke 10 gaya makeup & 11 gaya outfit berbeda (38/50 foto memakai suara label pakaian MobileNet, 11/50 profil warna saja). Detail: `uas/lampiran/Hasil_Evaluasi_AI.md`.

## 3. Menjalankan Aplikasi

```powershell
cd site
powershell -ExecutionPolicy Bypass -File serve.ps1      # -> http://localhost:8080
```

- Buka **http://localhost:8080** (disarankan: model AI & kamera aktif; kamera butuh `localhost`/HTTPS).
- Alternatif tanpa server: klik dua kali `site/index.html` — semua alur berjalan, tetapi model AI tidak dapat dimuat dari `file://` sehingga analisis memakai heuristik piksel cadangan (ditandai di UI).
- Halaman pratinjau tanpa mengunggah foto: `http://localhost:8080/?demo=results#/results` (lihat `site/README.md` untuk daftar `?demo=`).
- Akun admin demo: menu **Panel Admin** di footer, sandi **`admin123`**.

### Pengujian otomatis (Chrome headless via CDP)

```powershell
cd site
powershell -ExecutionPolicy Bypass -File tests\run-tests.ps1        # 194 tes unit/UI/try-on -> 194 lulus
powershell -ExecutionPolicy Bypass -File tests\run-e2e.ps1          # 84 tes e2e (try-on lokal & AI, koreksi profil, hijab) -> 0 gagal
powershell -ExecutionPolicy Bypass -File tests\run-e2e-camera.ps1   # 23 tes kamera -> 0 gagal
# terminal lain: powershell -ExecutionPolicy Bypass -File serve.ps1
powershell -ExecutionPolicy Bypass -File tests\run-e2e-ai.ps1       # 19 tes AI (termasuk foto pria nyata + pratinjau lokal nyata) -> 0 gagal
# evaluasi model: buka http://localhost:8080/tests/ai-eval.html
```

Total **320 pemeriksaan otomatis lulus** (194 unit, 84 e2e, 23 kamera, 19 AI), tanpa error JavaScript. Tes Virtual Try-On jalur AI memakai stub `window.TryOn._fetch` (API key nyata belum diuji); jalur **pratinjau lokal** diuji nyata dengan model BlazeFace sungguhan (`e2e-ai.js`) dan sintetis (`engine.test.html`, termasuk verifikasi piksel wajah tidak berubah); validasi penutup rambut diuji dengan gambar sintetis (`engine.test.html`) dan kalibrasi 60 gambar (50 foto katalog + 4 hijab; foto kalibrasi tidak di-commit). Detail hasil di `uas/lampiran/Tabel_Pengujian_Fungsional.md`.

## 4. Struktur Folder

```
.
├─ README.md                     ← berkas ini (peta luaran UAS)
├─ PRD_Dyson_AI_StyleMatch.md/.pdf   PRD v2.1 (dokumen kebutuhan produk)
├─ site/                         APLIKASI (lihat site/README.md)
│  ├─ index.html, css/, js/ (app, engine, catalog, art, ai, tryon), assets/, vendor/
│  ├─ serve.ps1, server.js       server statis lokal
│  └─ tests/                     unit, e2e, e2e kamera, e2e AI, ai-eval
├─ uas/
│  ├─ laporan/                   laporan.html + laporan.css + img/ (19 screenshot) + PDF 16 halaman
│  ├─ slides/                    slides.html + PDF 13 slide
│  └─ lampiran/                  Log_Coding_Agent.md, Tabel_Pengujian_Fungsional.md,
│                                Hasil_Evaluasi_AI.md/.json, Daftar_Pustaka.md, Lampiran PDF
├─ build/                        skrip/aset pembuat PDF PRD (tidak di-commit)
└─ .gitignore
```

## 5. Membuat Ulang PDF

```powershell
# Laporan 16 halaman + cover (HTML -> PDF, Chrome headless; hasil 17 halaman)
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="uas\laporan\Laporan_UAS_AI_dalam_Bisnis_Dyson_AI_StyleMatch.pdf" "file:///C:/Users/Hetty/Documents/pakk%20yuda%203/uas/laporan/laporan.html"

# Slide presentasi
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="uas\slides\Slide_Presentasi_UAS_Dyson_AI_StyleMatch.pdf" "file:///C:/Users/Hetty/Documents/pakk%20yuda%203/uas/slides/slides.html"

# PRD (Markdown -> HTML -> PDF)
pandoc PRD_Dyson_AI_StyleMatch.md -f markdown -t html5 -s --metadata title="PRD Dyson AI StyleMatch" --css prd.css -o build\prd.html
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="PRD_Dyson_AI_StyleMatch.pdf" "file:///C:/Users/Hetty/Documents/pakk%20yuda%203/build/prd.html"

# Lampiran (Markdown -> HTML -> PDF)
cd uas\lampiran
pandoc Log_Coding_Agent.md Tabel_Pengujian_Fungsional.md Hasil_Evaluasi_AI.md Daftar_Pustaka.md -f markdown -t html5 -s --css ..\..\build\prd.css --toc --toc-depth=1 -o _lampiran.html
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --disable-gpu --no-pdf-header-footer --print-to-pdf="Lampiran_UAS_Dyson_AI_StyleMatch.pdf" "file:///C:/Users/Hetty/Documents/pakk%20yuda%203/uas/lampiran/_lampiran.html"
```

Tangkapan layar di `uas/laporan/img/` dihasilkan otomatis dari aplikasi yang berjalan di `http://localhost:8080` (skrip Node/PowerShell ada di `site/tests/cdp-run.ps1`).

## 6. Repositori GitHub & Deploy ke Vercel

**Repositori:** https://github.com/intankaes28-a11y/tugas-pak-yuda-3 (branch `main`, remote `origin` sudah terpasang).

```powershell
cd "C:\Users\Hetty\Documents\pakk yuda 3"
git add -A
git commit -m "pesan perubahan"
git push
```

Jangan pernah menaruh token/API key di repositori. Semua data di aplikasi bersifat dummy/simulasi; tidak ada data pribadi asli.

### Deploy ke Vercel (tanpa mengubah pengaturan apa pun)

Aplikasi web berada di subfolder **`site/`**, sedangkan root repositori berisi laporan & lampiran. Karena itu repo sudah dilengkapi:

- **`vercel.json`** (root): `"framework": null` (Other) + `"outputDirectory": "site"` → Vercel langsung menyajikan isi folder `site/` sebagai situs statis (tanpa build).
- **`index.html`** (root): pengalih otomatis ke `site/index.html` sebagai cadangan bila output directory tidak diterapkan.

Langkah di Vercel:

1. Buka https://vercel.com/new → **Import Git Repository** → pilih `intankaes28-a11y/tugas-pak-yuda-3` (jika belum muncul, klik *Adjust GitHub App Permissions* dan beri akses ke repo tersebut).
2. Pada **Configure Project**: Framework Preset **Other**, Root Directory **`./`** (biarkan), Build Command kosong, Output Directory kosong. Klik **Deploy**.
3. Setelah selesai, situs tersedia di `https://<nama-proyek>.vercel.app`. Jika ingin memakai nama pendek, ubah di **Settings → Domains**.

**Jika muncul error** `No Output Directory named "public" found` atau halaman 404: buka **Project → Settings → Build and Deployment** lalu ubah **Root Directory** menjadi `site` (klik *Edit* → isi `site` → *Continue* → *Save*), kemudian **Deployments → … → Redeploy**. Dengan Root Directory `site`, semua berkas (termasuk `vendor/` model AI ± 16 MB) disajikan langsung dari root domain.

Catatan: Vercel **tidak memerlukan SSH key** untuk deploy dari GitHub — koneksinya memakai integrasi GitHub (OAuth/App) saat Import Repository. SSH key hanya diperlukan bila ingin `git push` memakai URL `git@github.com:...` (opsional; repo ini memakai HTTPS).

## 7. Kesesuaian dengan Soal UAS

| Ketentuan soal | Status |
|---|---|
| Perusahaan multinasional | Dyson (80+ negara; produk hair care Airwrap, Supersonic, Corrale, Airstrait) |
| Masalah bisnis nyata + dampak | *Product discovery* hair care: relevansi rendah, waktu pencocokan 12 menit, tiket CS 20–30%, konversi 4% (estimasi baseline dinyatakan) |
| Opsi A — minimal satu fitur AI benar-benar berjalan | TensorFlow.js MobileNet + BlazeFace + computer vision + mesin aturan (termasuk deteksi otomatis gender & panjang rambut); 20/20 e2e AI, evaluasi 50 foto; ditambah Virtual Try-On (AI generatif, BYO API key) yang berjalan otomatis setelah upload |
| Aplikasi web dapat dijalankan & didemokan | `site/` berjalan di `http://localhost:8080` (atau `index.html`) |
| Dikembangkan dengan AI coding agent | OpenCode + DeepSeek V4.1 Flash; log di Lampiran A |
| Kode di repositori Git dengan riwayat commit | git lokal, branch `main`, 8+ commit |
| Laporan 16 halaman (5 laporan + 11 screenshot) | `Laporan_UAS_...pdf`: cover + 16 halaman konten (17 halaman PDF) |
| Lampiran: log coding agent, tabel uji, daftar pustaka | `Lampiran_UAS_...pdf` (A–C + Daftar Pustaka) |
| Slide presentasi | `Slide_Presentasi_UAS_...pdf` (13 slide) |
| Data dummy/simulasi + sumber disebutkan | Sumber: situs resmi Dyson, vocabineer.com (foto referensi), TensorFlow.js Hub (model); estimasi baseline dinyatakan di laporan |
| KPI sebelum/sesudah dengan dasar perhitungan | K1–K5 (laporan hlm. 5 & slide 8) |
| Risiko, etika, privasi | Laporan hlm. 5 & slide 9 (UU PDP, bias model, lisensi) |

## 8. Kredit & Lisensi Aset

- **Foto referensi 47 hairstyle** (`site/assets/hairstyles/*.jpg`): 18 foto lama dari vocabineer.com - infografis *Popular Hairstyle Names for Women*; 22 foto wanita dari tile utuh 3 lembar referensi pengguna (2026 Viral Hairstyle Ideas, Top 10 Hairstyles, 20 Peinados para cabello corto lacio), di-upscale 4× dengan Real-ESRGAN, lalu ditempatkan utuh di kanvas 300×300 berlatar blur agar tidak ada rambut yang terpotong; 10 foto gaya pria terpilih (paling beragam) dari lembar 30 Men's Hairstyle Ideas (referensi pengguna) diproses dengan cara yang sama (tile utuh, Real-ESRGAN 4×, kanvas 300×300 berlatar blur). Kredit tercantum di footer & katalog; untuk komersial ganti dengan aset berlisensi sendiri.
- **Background hero** (`site/assets/hero-bg.jpg`): disusun dari foto kampanye Dyson Corrale (diedit/diperluas menjadi 1920×700) untuk keperluan demo edukasi; bukan situs resmi Dyson.
- **Model AI**: MobileNet (Google, Apache-2.0) & BlazeFace (Google, Apache-2.0) via TensorFlow.js Hub.
- **Ikon produk Dyson**: ilustrasi SVG generik buatan sendiri, bukan foto produk resmi.
