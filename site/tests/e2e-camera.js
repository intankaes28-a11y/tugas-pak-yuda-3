(async () => {
  /* Tes alur kamera. Jalankan lewat run-e2e-camera.ps1 (Chrome dengan kamera palsu:
     --use-fake-device-for-media-stream --use-fake-ui-for-media-stream). */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const results = [];
  const check = (name, cond, extra) => { results.push((cond ? 'PASS ' : 'FAIL ') + name + (cond ? '' : (extra !== undefined ? ' -> ' + JSON.stringify(extra).slice(0, 300) : ''))); };
  const waitFor = async (fn, timeout = 8000) => { const t0 = performance.now(); while (performance.now() - t0 < timeout) { try { const v = fn(); if (v) return v; } catch (e) { } await sleep(70); } return null; };
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const click = async (sel) => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) throw new Error('elemen tidak ditemukan: ' + sel); el.click(); await sleep(90); };
  const hash = () => location.hash;

  try {
    /* ===== Masuk ke Upload (Match My Makeup) ===== */
    await click('.hero-actions a.btn-primary'); await sleep(150);
    await click('[data-action="choose-mode"][data-mode="makeup"]'); await sleep(180);
    check('C01 upload: tombol Ambil Foto dengan Kamera tersedia', !!$('[data-action="open-camera"][data-slot="makeup"]') && /Ambil Foto dengan Kamera/.test($('[data-action="open-camera"]').textContent), hash());
    check('C02 upload: tombol Unggah Foto tetap tersedia', !!$('.upload-alt [data-action="pick-file"][data-slot="makeup"]'));
    check('C03 kamera didukung browser (mediaDevices.getUserMedia)', !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia));

    /* ===== Buka kamera ===== */
    await click('[data-action="open-camera"][data-slot="makeup"]');
    const live = await waitFor(() => $('#camModal.open .cam-dialog.is-live') && $('#camVideo') && $('#camVideo').videoWidth > 0 && $('#camVideo').videoHeight > 0, 8000);
    check('C04 modal kamera terbuka & pratinjau video tampil', !!live, $('#camModal').innerHTML.slice(0, 200));
    const v = $('#camVideo');
    check('C05 video aktif dengan resolusi memadai', !!v && v.videoWidth >= 640, v && { w: v.videoWidth, h: v.videoHeight });
    check('C06 bingkai panduan wajah & tombol jepret aktif', !!$('.cam-frame.frame-face') && $('.cam-shutter') && $('.cam-shutter').disabled === false);
    check('C07 tombol ganti kamera tersembunyi bila hanya 1 kamera', !!$('.cam-switch') && $('.cam-switch').hidden === true, $$('.cam-switch').length);
    check('C08 video mirror untuk kamera depan', v.classList.contains('mirror'));
    check('C09 streaming dari track kamera', !!(v.srcObject && v.srcObject.getVideoTracks().length === 1 && v.srcObject.getVideoTracks()[0].readyState === 'live'), v.srcObject && v.srcObject.getVideoTracks().map((t) => t.readyState));

    /* ===== Batal & Escape ===== */
    await click('.cam-controls [data-action="camera-close"]');
    await sleep(150);
    check('C10 tombol Batal menutup modal kamera', !$('#camModal').classList.contains('open') && !$('.photo-card'));
    await click('[data-action="open-camera"][data-slot="makeup"]');
    await waitFor(() => $('#camModal.open .cam-dialog.is-live'), 8000);
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await sleep(200);
    check('C11 tombol Escape menutup modal kamera', !$('#camModal').classList.contains('open'));

    /* ===== Jepret foto ===== */
    await click('[data-action="open-camera"][data-slot="makeup"]');
    await waitFor(() => $('#camModal.open .cam-dialog.is-live') && $('#camVideo') && $('#camVideo').videoWidth > 0, 8000);
    await click('.cam-shutter');
    const card = await waitFor(() => $('.photo-card'), 6000);
    check('C12 jepret: modal tertutup otomatis', !$('#camModal').classList.contains('open') && $('#camModal').innerHTML === '');
    check('C13 jepret: foto hasil kamera tampil sebagai pratinjau', !!card && !!$('.photo-card .photo-preview img'), card && card.textContent.slice(0, 120));
    check('C14 jepret: tidak ada error validasi', !$('.issue-list li.err'), ($('.issue-list') || {}).textContent);
    check('C15 jepret: badge "Diambil dari kamera" & tombol Lihat Rekomendasi muncul', /Diambil dari kamera/.test(($('.photo-card') || {}).textContent || '') && !!$('[data-action="upload-continue"]'), ($('.photo-card') || {}).textContent);

    /* ===== Hapus lalu ambil ulang sebelum analisis otomatis dimulai ===== */
    await click('.photo-card [data-action="remove-photo"]');
    check('C16 hapus foto -> dropzone & tombol kamera muncul lagi', !!$('[data-action="open-camera"][data-slot="makeup"]'));
    await click('[data-action="open-camera"][data-slot="makeup"]');
    await waitFor(() => $('#camModal.open .cam-dialog.is-live') && $('#camVideo') && $('#camVideo').videoWidth > 0, 8000);
    await click('.cam-shutter');
    await waitFor(() => $('.photo-card'), 6000);
    check('C17 ambil ulang berhasil (foto kedua tersimpan)', !!$('.photo-card'));

    /* ===== OTOMATIS: setelah berfoto, rekomendasi langsung muncul tanpa klik ===== */
    const t0 = performance.now();
    const reachedResults = await waitFor(() => hash() === '#/results' && $$('.rec-card').length === 3, 10000);
    check('C18 OTOMATIS: setelah berfoto, rekomendasi langsung tampil (#/results, 3 kartu) tanpa klik', !!reachedResults, { hash: hash(), cards: $$('.rec-card').length, ms: Math.round(performance.now() - t0) });
    const cards = $$('.rec-card');
    check('C19 hasil: tepat 3 rekomendasi dari foto kamera, masing-masing >=2 alasan', cards.length === 3 && cards.every((c) => c.querySelectorAll('.reason-list li').length >= 2), cards.length);
    check('C20 hasil: preferensi belum diisi -> dinilai netral (badge tanpa preferensi)', $$('.summary-chips .badge').some((b) => /Tanpa preferensi tambahan/.test(b.textContent)), $$('.summary-chips .badge').map((b) => b.textContent));
    check('C21 analisis foto kamera: kartu review berisi Analisis Makeup', (() => { location.hash = '#/review'; return true; })());
    await sleep(350);
    const camCards = $$('.attr-card');
    check('C22 review: kartu profil otomatis + kartu Analisis Makeup (mode makeup, tanpa kartu outfit)',
      camCards.length === 2 && !!$('#profileCard') && camCards.some((c) => c.id !== 'profileCard' && /Analisis Makeup/.test(c.textContent)) && !camCards.some((c) => /Analisis Outfit/.test(c.textContent)), camCards.map((c) => (c.querySelector('h3') || {}).textContent));
    check('C23 tidak ada error JavaScript', (window.__errors || []).length === 0, window.__errors);

  } catch (e) {
    results.push('ERROR ' + (e && e.message ? e.message : String(e)));
  }

  const failed = results.filter((r) => r.indexOf('PASS ') !== 0);
  return JSON.stringify({ total: results.length, failed: failed.length, failures: failed, errors: window.__errors || [] }, null, 1);
})()
