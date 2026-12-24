(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const results = [];
  const check = (name, cond, extra) => { results.push((cond ? 'PASS ' : 'FAIL ') + name + (cond ? '' : (extra !== undefined ? ' -> ' + JSON.stringify(extra).slice(0, 300) : ''))); };
  const waitFor = async (fn, timeout = 9000) => { const t0 = performance.now(); while (performance.now() - t0 < timeout) { try { const v = fn(); if (v) return v; } catch (e) { } await sleep(70); } return null; };
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const click = async (sel) => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) throw new Error('elemen tidak ditemukan: ' + sel); el.click(); await sleep(90); };
  const hash = () => location.hash;
  const favs = () => JSON.parse(localStorage.getItem('dyson_stylematch_favorites_v1') || '[]');

  /* ---------- Gambar sintetis ---------- */
  function makeCompleteFile() {
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 640;
    const c = cv.getContext('2d');
    c.fillStyle = '#e9e2d6'; c.fillRect(0, 0, 640, 640);
    c.fillStyle = '#26355a'; c.fillRect(0, 470, 640, 170);
    c.fillStyle = '#8e2233'; c.fillRect(160, 470, 320, 26);
    c.fillStyle = '#4a3426'; c.beginPath(); c.ellipse(320, 330, 150, 150, 0, Math.PI, 0); c.fill();
    c.fillStyle = '#e3ab88'; c.fillRect(292, 430, 56, 60);
    c.beginPath(); c.ellipse(320, 350, 120, 140, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#2a1a12'; c.beginPath(); c.ellipse(280, 332, 12, 8, 0, 0, Math.PI * 2); c.ellipse(360, 332, 12, 8, 0, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#b01e3c'; c.beginPath(); c.ellipse(320, 414, 36, 15, 0, 0, Math.PI * 2); c.fill();
    return new Promise((res) => cv.toBlob((b) => res(new File([b], 'complete-look.png', { type: 'image/png' })), 'image/png'));
  }
  function makeOutfitFile() {
    const cv = document.createElement('canvas'); cv.width = 600; cv.height = 600;
    const c = cv.getContext('2d');
    c.fillStyle = '#f2f0ec'; c.fillRect(0, 0, 600, 600);
    c.fillStyle = '#1c1c1e'; c.fillRect(120, 140, 360, 360);
    c.fillStyle = '#b23a48'; c.fillRect(120, 140, 360, 60);
    c.fillStyle = '#f5f5f2'; c.beginPath(); c.moveTo(250, 200); c.lineTo(350, 200); c.lineTo(300, 390); c.closePath(); c.fill();
    return new Promise((res) => cv.toBlob((b) => res(new File([b], 'outfit.png', { type: 'image/png' })), 'image/png'));
  }
  async function uploadFile(slot, file) {
    const dt = new DataTransfer(); dt.items.add(file);
    const input = document.getElementById('file-' + slot);
    if (!input) throw new Error('input file tidak ada: ' + slot);
    input.files = dt.files;
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const resultsReady = (n) => hash() === '#/results' && $$('.rec-card').length === (n || 3);

  try {
    /* ===== 1. Homepage ===== */
    check('01 home: hero, 3 langkah, 3 mode tampil', !!$('.hero h1') && $$('.how-card').length === 3 && $$('.choice-card').length === 3);
    check('02 home: hero memakai background foto hero-bg.jpg, tanpa paragraf lead & tanpa kolase lama', !$('.hero .lead') && !$('.hero-art') && /hero-bg\.jpg/.test(getComputedStyle($('.hero')).backgroundImage), getComputedStyle($('.hero')).backgroundImage.slice(0, 140));
    check('02x home: teks hero yang dihapus tidak muncul lagi', !/Unggah foto outfit atau makeup Anda/i.test($('.hero').textContent) && !!$('.hero-actions a.btn-primary') && $$('.hero-points li').length === 3);

    /* ===== 1b. Katalog 47 hairstyle (40 wanita + 7 pria) ===== */
    location.hash = '#/catalog'; await sleep(350);
    check('02a katalog: 47 gaya tampil dengan gambar & label cocok outfit/makeup', $$('.catalog-card').length === 47 && $$('.catalog-card .catalog-media img').length === 47 && $$('.catalog-card .tag-outfit').length >= 47 && $$('.catalog-card .tag-makeup').length >= 40, { cards: $$('.catalog-card').length, outfitTags: $$('.catalog-card .tag-outfit').length, makeupTags: $$('.catalog-card .tag-makeup').length });
    const catImgsLoaded = await waitFor(() => $$('.catalog-media img').length === 47 && $$('.catalog-media img').every((i) => i.complete && i.naturalWidth > 0), 6000);
    check('02b katalog: setiap gaya punya foto referensi .jpg dan semuanya termuat', !!catImgsLoaded && $$('.catalog-media img').every((i) => /^assets\/hairstyles\/[a-z-]+\.jpg$/.test(i.getAttribute('src') || '')), $$('.catalog-media img').map((i) => i.getAttribute('src')).slice(0, 4));
    const names20 = ['Bob Cut', 'Pixie Cut', 'Lob', 'Layered Hair', 'Straight Hair', 'Wavy Hair', 'Ponytail', 'High Ponytail', 'Low Ponytail', 'Bun', 'Messy Bun', 'Top Knot', 'French Braid', 'Fishtail Braid', 'Braided Pigtails', 'Half-Up Half-Down', 'Space Buns', 'Bangs', 'Soft Curtain Bangs', 'Long Layered Waves', 'Glass Hair Straight', 'Korean Low Ponytail', 'Messy Luxury Bun', 'Half-Up Claw Clip', 'Butterfly Haircut', 'Face Framing Layers', 'Loose Curls', 'Silk Ribbon Ponytail', 'Natural Black Glossy Hair', 'Minimal Rich-Girl Hairstyle', 'Soft Curls', 'Braided Style', 'Beach Waves', 'Side Braid', 'Volume Open Hair', 'Natural Straight', 'Claw Clip', 'Short Side Braid', 'Soft Waves', 'Wet Look Bob', 'Clean Shave', 'Buzz Cut', 'Textured Crop', 'Quiff', 'Slick Back', 'Curly Top Fade', 'Middle Part'];
    const shownNames = $$('.catalog-card h3').map((h) => h.textContent.trim());
    check('02c katalog: 47 nama gaya (40 wanita + 7 pria) & tanpa Curly Hair/Afro', names20.length === 47 && shownNames.length === 47 && names20.every((n) => shownNames.indexOf(n) !== -1) && shownNames.indexOf('Curly Hair') === -1 && shownNames.indexOf('Afro') === -1, shownNames);
    await click('[data-action="filter-gender"][data-filter="male"]'); await sleep(200);
    const maleCount = $$('.catalog-card').length;
    const maleAllTagged = maleCount > 0 && $$('.catalog-card .tag-gender').length === maleCount && $$('.catalog-card .tag-gender').every((x) => /Pria/.test(x.textContent));
    await click('[data-action="filter-gender"][data-filter="female"]'); await sleep(200);
    const femaleCount = $$('.catalog-card').length;
    const femaleAllTagged = femaleCount > 0 && $$('.catalog-card .tag-gender').length === femaleCount && $$('.catalog-card .tag-gender').every((x) => /Wanita/.test(x.textContent));
    await click('[data-action="filter-gender"][data-filter=""]'); await sleep(200);
    check('02e1 katalog: filter gender ketat - Pria hanya 7 gaya pria, Wanita hanya 40 gaya wanita, Semua 47', maleCount === 7 && maleAllTagged && femaleCount === 40 && femaleAllTagged && $$('.catalog-card').length === 47, { maleCount, femaleCount, all: $$('.catalog-card').length });
    await click('[data-action="filter-catalog"][data-filter="wedding"]');
    const wedCount = $$('.catalog-card').length;
    check('02d katalog: filter acara Wedding menyaring daftar', wedCount > 0 && wedCount < 47 && $$('.catalog-card').every((c) => /Wedding/.test(c.textContent)), wedCount);
    await click('[data-action="filter-catalog"][data-filter=""]');
    check('02e katalog: filter Semua mengembalikan 47 gaya', $$('.catalog-card').length === 47, $$('.catalog-card').length);
    await click('.catalog-card .catalog-media');
    await sleep(300);
    check('02f katalog: klik gambar membuka Hairstyle Details yang ringkas (tanpa bagian "Cocok untuk" & deskripsi panjang)', hash().indexOf('#/hairstyle/') === 0 && !!$('.detail-layout') && !$$('.detail-main h2').some((h) => /Cocok untuk/.test(h.textContent)) && !$('.detail-main .suit-grid'), hash());
    location.hash = '#/home'; await sleep(350);

    await click('.hero-actions a.btn-primary');
    await sleep(150);
    check('03 Get Started -> #/style', hash() === '#/style', hash());

    /* ===== 2. Choose Your Style ===== */
    check('04 style: TIDAK ada pemilih Wanita/Pria - 3 kartu mode langsung aktif, tanpa banner "Deteksi otomatis"',
      $$('.choice-card').length === 3 && $$('[data-action="pick-gender"]').length === 0 && $$('.opt-group[data-group="gender"]').length === 0 && $$('[data-action="choose-mode"]').length === 3 && $$('.note-banner').length === 0, { cards: $$('.choice-card').length, banners: $$('.note-banner').length });
    check('04b style: header ringkas (kicker + judul) tanpa paragraf panjang & tanpa banner teks tambahan', !$('.flow-head p') && !!$('.flow-head h1') && !!$('.flow-head .kicker') && $$('.note-banner').length === 0 && $$('.choice-card').length === 3, ($('.flow-head') || {}).textContent);
    check('04c style: 3 mode (outfit, makeup, complete) semuanya dapat diklik tanpa syarat gender', $$('.choice-card[data-action="choose-mode"]').every((b) => !b.disabled && /outfit|makeup|complete/.test(b.dataset.mode)));
    await click('[data-action="choose-mode"][data-mode="complete"]');
    await sleep(150);
    check('05 pilih Complete Look -> #/upload', hash() === '#/upload', hash());
    check('06 upload: sebelum ada foto, belum ada tombol Lihat Rekomendasi & catatan otomatis tampil', !$('[data-action="upload-continue"]') && !!$('.auto-note') && /otomatis/i.test($('.auto-note').textContent), ($('.auto-note') || {}).textContent);
    check('07 upload: tombol Unggah Foto & Ambil Foto dengan Kamera tersedia', !!$('.upload-alt [data-action="pick-file"][data-slot="combined"]') && !!$('.upload-alt [data-action="open-camera"][data-slot="combined"]'));

    /* ===== 3. Upload: file tidak valid ===== */
    await uploadFile('combined', new File(['bukan gambar'], 'catatan.txt', { type: 'text/plain' }));
    await sleep(160);
    check('08 upload: file non-gambar ditolak dengan pesan', /Format file tidak didukung/.test(($('.issue-list li.err') || {}).textContent || ''), ($('.issue-list') || {}).textContent);
    const smallCv = document.createElement('canvas'); smallCv.width = 100; smallCv.height = 100; smallCv.getContext('2d').fillRect(0, 0, 100, 100);
    const smallFile = await new Promise((res) => smallCv.toBlob((b) => res(new File([b], 'kecil.png', { type: 'image/png' })), 'image/png'));
    await uploadFile('combined', smallFile);
    await sleep(200);
    check('09 upload: resolusi < 512 px ditolak', /Resolusi foto terlalu kecil/.test(($('.issue-list li.err') || {}).textContent || ''), ($('.issue-list') || {}).textContent);

    /* ===== 4. Upload foto valid ===== */
    const tUpload = performance.now();
    await uploadFile('combined', await makeCompleteFile());
    await waitFor(() => $('.photo-card'), 4000);
    check('10 upload: foto valid -> pratinjau, validasi, tombol Lihat Rekomendasi muncul', !!$('.photo-card') && !!$('[data-action="upload-continue"]') && !$('.issue-list li.err'), ($('.issue-list') || {}).textContent);
    check('11 upload: mode satu foto / dua foto tersedia', $$('.seg button').length === 2);
    await click('[data-action="set-complete-mode"][data-mode="separate"]');
    check('12 upload: mode dua foto menampilkan 2 dropzone', $$('.dropzone').length === 2, $$('.dropzone').length);
    await click('[data-action="set-complete-mode"][data-mode="single"]');
    check('13 upload: kembali ke satu foto, foto sebelumnya tetap ada', !!$('.photo-card') && $$('.dropzone').length === 0);

    /* ===== 5. Tombol "Lihat Rekomendasi" (cadangan setelah mode diubah) ===== */
    await click('[data-action="upload-continue"]');
    await sleep(200);
    check('14 tombol Lihat Rekomendasi (cadangan) -> #/analyzing', hash() === '#/analyzing', hash());
    const gotResults = await waitFor(() => resultsReady(3), 10000);
    const elapsed = Math.round(performance.now() - tUpload);
    check('15 analisis selesai -> rekomendasi langsung tampil (#/results, 3 kartu), total < 12 detik', !!gotResults && elapsed < 12000, { hash: hash(), cards: $$('.rec-card').length, elapsed });
    check('16 results: tanpa preferensi -> badge "Tanpa preferensi tambahan" + badge profil terdeteksi otomatis', $$('.summary-chips .badge').some((b) => /Tanpa preferensi tambahan/.test(b.textContent)) && $$('.summary-chips .badge').some((b) => /^Profil: (Pria|Wanita)/.test(b.textContent.trim()) && /terdeteksi otomatis|dikoreksi/.test(b.textContent)), $$('.summary-chips .badge').map((b) => b.textContent));
    check('16b results: catatan menjelaskan aturan gender & panjang rambut ketat serta hasil AI', /pria hanya menerima hairstyle pria/i.test($('.rec-footnote').textContent) && /rambut panjang tetap panjang/i.test($('.rec-footnote').textContent) && /otomatis/i.test($('.rec-footnote').textContent));

    /* ===== 6. Hasil rekomendasi ===== */
    let cards = $$('.rec-card');
    check('17 results: tiap kartu punya nama, skor, >=2 alasan, View Details',
      cards.length === 3 && cards.every((c) => c.querySelector('h3') && /\d+%/.test(c.querySelector('.score-pill').textContent) && c.querySelectorAll('.reason-list li').length >= 2 && c.querySelector('[data-action="view-details"]')));
    const recScores = cards.map((c) => parseInt(c.querySelector('.score-pill b').textContent, 10));
    const recImgsLoaded = await waitFor(() => $$('.rec-card .rec-media img').length === 3 && $$('.rec-card .rec-media img').every((i) => i.complete && i.naturalWidth > 0), 6000);
    check('17b results: foto referensi 3 hairstyle yang direkomendasikan tampil & termuat', !!recImgsLoaded && cards.every((c) => /^assets\/hairstyles\/[a-z-]+\.jpg$/.test(c.querySelector('.rec-media img').getAttribute('src') || '') && c.querySelector('.rec-media img').closest('.rec-media').textContent.trim().length > 0), $$('.rec-card .rec-media img').map((i) => i.getAttribute('src')));
    check('18 results: skor terurut menurun (0-100)', recScores[0] >= recScores[1] && recScores[1] >= recScores[2] && recScores.every((s) => s >= 0 && s <= 100), recScores);
    check('19 results: alasan bebas placeholder & menyebut data pengguna', cards.every((c) => { const t = c.querySelector('.reason-list').textContent; return !/\{name\}|\{colors\}|undefined/.test(t) && /Anda/i.test(t); }), cards.map((c) => c.querySelector('.reason-list').textContent.slice(0, 70)));

    /* ===== 7. Koreksi hasil analisis (opsional, dari halaman hasil) ===== */
    await click('a.link-back[href="#/review"]');
    await sleep(200);
    check('20 Koreksi hasil analisis -> #/review dengan 3 kartu (profil otomatis, outfit & makeup)', hash() === '#/review' && $$('.attr-card').length === 3 && !!$('#profileCard') && /Profil Rambut Terdeteksi Otomatis/.test($('#profileCard').textContent), { hash: hash(), cards: $$('.attr-card').length });
    check('20b review: kartu profil menampilkan tombol koreksi gender (Wanita/Pria) & panjang rambut (Short/Medium/Long) + sumber deteksi',
      $$('#profileCard [data-action="set-profile"][data-key="gender"]').length === 2 && $$('#profileCard [data-action="set-profile"][data-key="hairLength"]').length === 3 && /Sinyal:|wajah terdeteksi|otomatis/i.test($('#profileCard').textContent));
    const outfitCard = () => $$('.attr-card').find((c) => c.id !== 'profileCard' && c.querySelector('[data-factor="outfit"]'));
    const chipsBefore = outfitCard().querySelectorAll('.color-chip').length;
    await click('[data-action="add-color"][data-factor="outfit"]');
    const chipsAfterAdd = outfitCard().querySelectorAll('.color-chip').length;
    check('21 review: tambah warna menambah chip', chipsAfterAdd === chipsBefore + 1, { chipsBefore, chipsAfterAdd });
    await click('.attr-card [data-action="remove-color"]');
    check('22 review: hapus warna mengurangi chip', outfitCard().querySelectorAll('.color-chip').length === chipsBefore);
    const sel = $('select[data-change="makeup-style"]');
    sel.value = 'baddie'; sel.dispatchEvent(new Event('change', { bubbles: true }));
    await sleep(120);
    check('23 review: ubah gaya makeup tersimpan', $('select[data-change="makeup-style"]').value === 'baddie');
    await click('[data-action="apply-review"]');
    await sleep(200);
    check('24 Apply Changes -> #/results dengan 3 kartu', resultsReady(3), { hash: hash(), cards: $$('.rec-card').length });

    /* ===== 8. Preferensi opsional ===== */
    await click('a[href="#/personalize"].btn');
    await sleep(200);
    check('25 Ubah preferensi -> #/personalize (opsional; tanpa grup gender, preferensi kosong, banner profil otomatis tampil)',
      hash() === '#/personalize' && $$('.opt-group').length === 4 && !$('.opt-group[data-group="gender"]') && $$('.opt.selected').length === 0 && /Profil rambut terdeteksi otomatis/.test($('.note-banner').textContent), { hash: hash(), groups: $$('.opt-group').map((g) => g.dataset.group), sel: $$('.opt.selected').length });
    check('26 personalize: label opsional, hint Hair Length memakai panjang terdeteksi, & tombol simpan tampil', /opsional/i.test($('.flow-head').textContent) && !!$('[data-action="save-prefs"]') && /terdeteksi otomatis|Panjang rambut saat ini/.test($('.opt-group[data-group="hairLength"]').textContent));
    for (const [k, v] of [['hairType', 'wavy'], ['hairLength', 'long'], ['occasion', 'wedding'], ['stylePreference', 'elegant']]) {
      await click('[data-action="pick-pref"][data-key="' + k + '"][data-value="' + v + '"]');
    }
    check('27 personalize: 4 pilihan tersimpan (4 terpilih, tanpa gender)', $$('.opt.selected').length === 4, $$('.opt.selected').length);
    await click('[data-action="pick-pref"][data-key="hairType"][data-value="wavy"]');
    const afterDeselect = $$('.opt.selected').length;
    await click('[data-action="pick-pref"][data-key="hairType"][data-value="wavy"]');
    check('28 personalize: klik ulang membatalkan pilihan (toggle)', afterDeselect === 3 && $$('.opt.selected').length === 4, { afterDeselect, now: $$('.opt.selected').length });
    await click('[data-action="save-prefs"]');
    await sleep(250);
    const chips2 = $$('.summary-chips .badge').map((b) => b.textContent.trim());
    check('29 Simpan preferensi -> #/results dengan ringkasan preferensi + badge profil', resultsReady(3) && chips2.some((t) => /Wavy/.test(t) && /Long/.test(t)) && chips2.some((t) => /Wedding/.test(t)) && chips2.some((t) => /Elegant/.test(t)) && chips2.some((t) => /^Profil: Wanita/.test(t)), { hash: hash(), chips2 });
    cards = $$('.rec-card');
    check('30 hasil tetap 3 kartu dengan alasan setelah preferensi diubah', cards.length === 3 && cards.every((c) => c.querySelectorAll('.reason-list li').length >= 2));
    const lenOf = (id) => (window.CATALOG.hairstyles.find((h) => h.id === id) || {}).hairLengths || [];
    check('30b preferensi Hair Length long: 3 rekomendasi semuanya hairstyle rambut panjang (ketat)', cards.every((c) => lenOf(c.dataset.rec).includes('long')), cards.map((c) => [c.dataset.rec, lenOf(c.dataset.rec)]));

    /* ===== 8b. Koreksi manual profil (gender & panjang rambut) + aturan ketat ===== */
    await click('a.link-back[href="#/review"]');
    await sleep(220);
    await click('#profileCard [data-action="set-profile"][data-key="hairLength"][data-value="long"]');
    await sleep(180);
    check('30c koreksi profil: tombol Long aktif & sumber berubah menjadi "dikoreksi manual"', !!$('#profileCard [data-action="set-profile"][data-key="hairLength"][data-value="long"].active') && /dikoreksi manual/.test($('#profileCard').textContent), $('#profileCard').textContent.slice(0, 160));
    await click('#profileCard [data-action="set-profile"][data-key="gender"][data-value="male"]');
    await sleep(180);
    check('30d koreksi profil Pria: gender Pria aktif, kartu makeup hilang (pria tanpa makeup), koreksi tercatat manual',
      !!$('#profileCard [data-action="set-profile"][data-key="gender"][data-value="male"].active') && !$$('.attr-card').some((c) => c.id !== 'profileCard' && /Makeup/.test(c.textContent)) && $$('.attr-card').length === 2);
    await click('[data-action="apply-review"]');
    await sleep(300);
    cards = $$('.rec-card');
    check('30e setelah koreksi Pria + panjang Long: rekomendasi (1-3) hanya hairstyle pria yang mendukung rambut panjang (tidak ada hairstyle wanita)',
      hash() === '#/results' && cards.length >= 1 && cards.length <= 3 && cards.every((c) => { const h = window.CATALOG.hairstyles.find((x) => x.id === c.dataset.rec) || {}; return h.gender === 'male' && (h.hairLengths || []).includes('long'); }), cards.map((c) => c.dataset.rec));
    check('30f setelah koreksi Pria + panjang Long: semua rekomendasi pria berambut panjang & chip Profil menyebut Pria/dikoreksi',
      cards.every((c) => lenOf(c.dataset.rec).includes('long')) && $$('.summary-chips .badge').some((b) => /^Profil: Pria/.test(b.textContent.trim()) && /Rambut Long/.test(b.textContent) && /dikoreksi/.test(b.textContent)), { recs: cards.map((c) => [c.dataset.rec, lenOf(c.dataset.rec)]), chips: $$('.summary-chips .badge').map((b) => b.textContent) });
    // kembalikan profil ke Wanita + preferensi long untuk tes berikutnya
    await click('a.link-back[href="#/review"]');
    await sleep(220);
    await click('#profileCard [data-action="set-profile"][data-key="gender"][data-value="female"]');
    await sleep(180);
    await click('[data-action="apply-review"]');
    await sleep(300);
    check('30h koreksi kembali ke Wanita: rekomendasi kembali hairstyle wanita (3 kartu)', resultsReady(3) && $$('.rec-card').every((c) => (window.CATALOG.hairstyles.find((h) => h.id === c.dataset.rec) || {}).gender === 'female'), $$('.rec-card').map((c) => c.dataset.rec));
    cards = $$('.rec-card');

    /* ===== 9. Umpan balik & Save Style ===== */
    await click(cards[0].querySelector('[data-action="feedback"][data-vote="up"]'));
    check('31 feedback: tombol Cocok aktif setelah diklik', !!$('.rec-card [data-action="feedback"][data-vote="up"].active'));
    await click($$('.rec-card')[1].querySelector('[data-action="toggle-fav"]'));
    check('32 Save Style: favorit tersimpan di localStorage', favs().length === 1 && favs()[0].hairstyle_id === $$('.rec-card')[1].dataset.rec, favs().length);
    check('33 Save Style: tombol berubah jadi Saved', /Saved/.test($$('.rec-card')[1].querySelector('[data-action="toggle-fav"]').textContent));
    check('34 favorit memuat gambar, produk, panduan; tanpa data pribadi/foto', !!(favs()[0].image_url && favs()[0].devices.length === 1 && favs()[0].guide.steps.length >= 3 && favs()[0].guide.tips.length >= 2) && !('photo' in favs()[0]) && !/data:image\/jpeg/.test(favs()[0].image_url));

    /* ===== 10. Hairstyle Details ===== */
    await click($$('.rec-card')[0].querySelector('[data-action="view-details"]'));
    await sleep(200);
    check('35 View Details -> #/hairstyle/:id', hash().indexOf('#/hairstyle/') === 0 && !!$('.detail-layout'), hash());
    check('36 details: nama, gambar, deskripsi, alasan, produk Dyson, tombol tutorial & simpan',
      !!($('.detail-main h1') && $('.detail-media img') && $('.detail-main p') && $('.why-list li') && $('.device-card') && $('[data-action="view-tutorial"]') && $('[data-action="toggle-fav"]')));
    check('37 details: skor kecocokan ditampilkan', /\d+%/.test(($('.detail-media .score-pill') || {}).textContent || ''));
    const detImgOk = await waitFor(() => { const im = $('.detail-media img'); return im && im.complete && im.naturalWidth > 0; }, 5000);
    check('37b details: foto referensi hairstyle termuat', !!detImgOk && /^assets\/hairstyles\/[a-z-]+\.jpg$/.test(($('.detail-media img') || {}).getAttribute('src') || ''), ($('.detail-media img') || {}).getAttribute('src'));
    check('38 details: link View Dyson Product membuka tab baru', !!($('.device-card a.btn') && $('.device-card a.btn').target === '_blank'));
    /* ===== 11. Dyson Styling Tutorial ===== */
    await click('[data-action="view-tutorial"]');
    await sleep(200);
    check('39 View Styling Tutorial -> #/tutorial/:id', hash().indexOf('#/tutorial/') === 0, hash());
    check('40 tutorial: produk Dyson, aksesori, langkah, tips, disclaimer',
      !!$('.tut-grid .device-card') && $('.acc-list li') && $$('.timeline li').length >= 3 && $$('.tips-list li').length >= 2 && !!$('.disclaimer'), { steps: $$('.timeline li').length });
    check('41 tutorial: tombol View Dyson Product target _blank ke dyson', !!($('.tut-grid a.btn-primary') && $('.tut-grid a.btn-primary').target === '_blank' && /dyson/i.test($('.tut-grid a.btn-primary').href)));
    const favBefore = favs().length;
    await click('.action-bar [data-action="toggle-fav"]');
    const favAdded = favs().length;
    await click('.action-bar [data-action="toggle-fav"]');
    const favRemoved = favs().length;
    await click('.action-bar [data-action="toggle-fav"]');
    check('42 tutorial: Save Style menambah, klik Saved menghapus (toggle), lalu simpan lagi', favAdded === favBefore + 1 && favRemoved === favBefore && favs().length === favBefore + 1, { favBefore, favAdded, favRemoved, now: favs().length });

    /* ===== 12. Finish & Try Another Style ===== */
    await click('.action-bar a[href="#/finish"]');
    await sleep(150);
    check('43 Finish: 3 pilihan aksi tampil', hash() === '#/finish' && $$('.finish-card').length === 3, $$('.finish-card').length);
    check('44 Finish: daftar favorit ringkas tampil', !!$('.fav-mini'));
    await click('[data-action="try-another"]');
    await sleep(200);
    check('45 Try Another Style -> #/style', hash() === '#/style', hash());

    /* ===== 13. Alur kedua: Match My Outfit + rekomendasi OTOMATIS ===== */
    await click('[data-action="choose-mode"][data-mode="outfit"]');
    await sleep(150);
    check('46 pilih Match My Outfit -> #/upload (1 dropzone)', hash() === '#/upload' && $$('.dropzone').length === 1, { hash: hash(), dz: $$('.dropzone').length });
    const tUpload2 = performance.now();
    await uploadFile('outfit', await makeOutfitFile());
    await waitFor(() => $('.photo-card'), 4000);
    check('47 upload outfit: pratinjau tampil & tombol Lihat Rekomendasi tersedia', !!$('.photo-card') && !!$('[data-action="upload-continue"]'));
    const gotResults2 = await waitFor(() => resultsReady(3), 10000);
    check('48 OTOMATIS (outfit): tanpa klik, rekomendasi langsung tampil', !!gotResults2, { hash: hash(), cards: $$('.rec-card').length, ms: Math.round(performance.now() - tUpload2) });
    cards = $$('.rec-card');
    check('49 hasil outfit: 3 kartu, alasan menyebut outfit, preferensi lama tetap dipakai', cards.length === 3 && cards.some((c) => /outfit/i.test(c.querySelector('.reason-list').textContent)) && $$('.summary-chips .badge').some((b) => /Wavy/.test(b.textContent)), cards.map((c) => c.querySelector('.reason-list').textContent.slice(0, 50)));
    /* ===== 14. Favorites page ===== */
    location.hash = '#/favorites';
    await sleep(300);
    check('50 favorites: daftar favorit tampil', $$('.fav-row').length === favs().length && $$('.fav-row').length >= 1, $$('.fav-row').length);
    const favId = $('.fav-row [data-action="view-tutorial"]').dataset.id;
    await click('.fav-row [data-action="view-tutorial"]');
    await sleep(200);
    check('51 favorites: buka tutorial dari favorit', hash() === '#/tutorial/' + favId, hash());
    location.hash = '#/favorites';
    await sleep(300);
    window.confirm = () => true;
    await click('[data-action="clear-favs"]');
    check('52 favorites: hapus semua -> empty state', favs().length === 0 && !!$('.empty-state'));

    /* ===== 15. Admin ===== */
    location.hash = '#/admin';
    await sleep(300);
    check('53 admin: login gate tampil', !!$('#admin-pass'));
    $('#admin-pass').value = 'salah'; await click('[data-action="admin-login"]');
    check('54 admin: kata sandi salah ditolak', !!$('#admin-pass') && $('#adminLoginError').classList.contains('show'));
    $('#admin-pass').value = 'admin123'; await click('[data-action="admin-login"]');
    check('55 admin: login berhasil -> panel tampil', !!$('#weightTable') && $$('.stat').length === 4, $$('.stat').length);
    const wIn = document.querySelector('[data-input="weight"][data-mode="outfit"][data-factor="outfit"]');
    wIn.value = '45'; wIn.dispatchEvent(new Event('input', { bubbles: true }));
    check('56 admin: total bobot != 100 -> simpan dinonaktifkan', $('#total-outfit').textContent === '105%' && $('#saveConfigBtn').disabled === true, $('#total-outfit').textContent);
    wIn.value = '40'; wIn.dispatchEvent(new Event('input', { bubbles: true }));
    $('#cfg-threshold').value = '61';
    await click('#saveConfigBtn');
    const savedCfg = JSON.parse(localStorage.getItem('dyson_stylematch_config_v1') || 'null');
    check('57 admin: simpan pengaturan -> localStorage terisi', !!savedCfg && savedCfg.threshold === 61 && savedCfg.weights.outfit.outfit === 40, savedCfg && savedCfg.threshold);
    window.confirm = () => true;
    await click('[data-action="reset-config"]');
    const resetCfg = JSON.parse(localStorage.getItem('dyson_stylematch_config_v1') || 'null');
    check('58 admin: reset ke default', !!resetCfg && resetCfg.threshold === 60, resetCfg && resetCfg.threshold);
    const sw = document.querySelector('[data-change="toggle-hairstyle"]');
    sw.checked = false; sw.dispatchEvent(new Event('change', { bubbles: true }));
    await sleep(100);
    await click('#saveConfigBtn');
    const disCfg = JSON.parse(localStorage.getItem('dyson_stylematch_config_v1') || 'null');
    check('59 admin: nonaktifkan hairstyle tersimpan', disCfg && disCfg.disabled.length === 1, disCfg && disCfg.disabled);
    await click('[data-action="admin-logout"]');
    check('60 admin: logout -> login gate', !!$('#admin-pass'));

    /* ===== 16. Privasi & guard rute ===== */
    location.hash = '#/privacy';
    await sleep(250);
    check('61 privasi: halaman tampil', !!$('.prose') && /Kebijakan Privasi/.test($('.view').textContent) && /localStorage/.test($('.prose').textContent));
    location.hash = '#/style';
    await sleep(250);
    await click('[data-action="choose-mode"][data-mode="makeup"]');
    await sleep(200);
    location.hash = '#/results';
    await sleep(300);
    check('62 guard: #/results tanpa hasil analisis dialihkan ke #/style', hash() === '#/style', hash());
    location.hash = '#/personalize';
    await sleep(300);
    check('63 guard: #/personalize tanpa analisis maupun foto dialihkan', hash() === '#/style' || hash() === '#/upload', hash());
    check('64 tidak ada error JavaScript', (window.__errors || []).length === 0, window.__errors);

  } catch (e) {
    results.push('ERROR ' + (e && e.message ? e.message : String(e)));
  }

  const failed = results.filter((r) => r.indexOf('PASS ') !== 0);
  return JSON.stringify({ total: results.length, failed: failed.length, failures: failed, errors: window.__errors || [], tail: results.slice(-3) }, null, 1);
})()
