(async () => {
  /* Tes end-to-end fitur AI dengan model TensorFlow.js sungguhan.
     Harus dijalankan lewat http://localhost:8080 (bukan file://) agar model dapat dimuat. */
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const results = [];
  const check = (name, cond, extra) => { results.push((cond ? 'PASS ' : 'FAIL ') + name + (cond ? '' : (extra !== undefined ? ' -> ' + JSON.stringify(extra).slice(0, 300) : ''))); };
  const waitFor = async (fn, timeout = 30000) => { const t0 = performance.now(); while (performance.now() - t0 < timeout) { try { const v = fn(); if (v) return v; } catch (e) { } await sleep(100); } return null; };
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const click = async (sel) => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) throw new Error('elemen tidak ditemukan: ' + sel); el.click(); await sleep(100); };
  const hash = () => location.hash;
  async function uploadSlot(slot, file) { const dt = new DataTransfer(); dt.items.add(file); const input = document.getElementById('file-' + slot); input.files = dt.files; input.dispatchEvent(new Event('change', { bubbles: true })); }

  try {
    location.hash = '#/style'; await sleep(500);
    check('AI01 modul AI tersedia di halaman', typeof window.AI === 'object' && !!window.AI.ensure);
    check('AI01b halaman Choose Your Style tanpa pemilih gender (deteksi otomatis) & 3 mode aktif',
      $$('[data-action="pick-gender"]').length === 0 && $$('.opt-group[data-group="gender"]').length === 0 && $$('[data-action="choose-mode"]').length === 3 && $$('.choice-card').length === 3);

    /* ===== A. Match My Makeup dengan foto wajah asli (bob-cut.jpg) ===== */
    await click('[data-action="choose-mode"][data-mode="makeup"]'); await sleep(300);
    const resp = await fetch('assets/hairstyles/bob-cut.jpg'); const blob = await resp.blob();
    const srcUrl = URL.createObjectURL(blob); const pimg = new Image(); pimg.src = srcUrl; await pimg.decode();
    // Perbesar ke 640×640 agar memenuhi validasi unggahan (min. 512×512 px)
    const pc = document.createElement('canvas'); pc.width = 640; pc.height = 640; pc.getContext('2d').drawImage(pimg, 0, 0, 640, 640);
    URL.revokeObjectURL(srcUrl);
    const faceBlob = await new Promise((r) => pc.toBlob(r, 'image/jpeg', 0.92));
    const portrait = new File([faceBlob], 'wajah-640.jpg', { type: 'image/jpeg' });
    await uploadSlot('makeup', portrait);
    const resultsA = await waitFor(() => hash() === '#/results' && $$('.rec-card').length === 3, 90000);
    check('AI02 foto wajah diproses model AI -> rekomendasi tampil otomatis (#/results, 3 kartu)', !!resultsA, { hash: hash(), cards: $$('.rec-card').length });
    check('AI03 model AI termuat (AI.ready) & backend tercatat', window.AI.ready === true && !!window.AI.backend, { ready: window.AI.ready, backend: window.AI.backend, error: window.AI.error });
    await click('a.link-back[href="#/review"]'); await sleep(500);
    const aiLineA = ($('.attr-ai') || {}).textContent || '';
    check('AI04 halaman koreksi makeup menampilkan hasil model AI (BlazeFace + MobileNet)', /Model AI:/.test(aiLineA) && /BlazeFace: \d+ wajah terdeteksi/.test(aiLineA) && /MobileNet/.test(aiLineA) && /waktu inferensi \d+ ms/.test(aiLineA), aiLineA.slice(0, 220));
    const faceN = parseInt((aiLineA.match(/BlazeFace: (\d+) wajah/) || [])[1] || '0', 10);
    check('AI05 BlazeFace mendeteksi wajah pada foto referensi bob-cut.jpg', faceN >= 1, { faceN, aiLineA: aiLineA.slice(0, 160) });
    const makeupCardA = $$('.attr-card').find((c) => c.id !== 'profileCard' && /Analisis Makeup/.test(c.textContent));
    check('AI06 kartu makeup menyatakan wajah terdeteksi & analisis dijalankan (di samping kartu profil otomatis)', !!makeupCardA && /Wajah terdeteksi BlazeFace/.test(makeupCardA.textContent) && !!$('#profileCard') && /Profil Rambut Terdeteksi Otomatis/.test($('#profileCard').textContent), makeupCardA && makeupCardA.textContent.slice(-200));
    await click('[data-action="apply-review"]'); await sleep(500);
    check('AI07 kembali ke rekomendasi (3 kartu) setelah Apply Changes', hash() === '#/results' && $$('.rec-card').length === 3, { hash: hash(), cards: $$('.rec-card').length });
    check('AI08 tidak ada error JavaScript (bagian A)', (window.__errors || []).length === 0, window.__errors);

    /* ===== B. Match My Outfit dengan gambar outfit ===== */
    await click('[data-action="try-another"]'); await sleep(300);
    await click('[data-action="choose-mode"][data-mode="outfit"]'); await sleep(300);
    const cv = document.createElement('canvas'); cv.width = 700; cv.height = 700; const c = cv.getContext('2d');
    c.fillStyle = '#ece7df'; c.fillRect(0, 0, 700, 700);
    c.fillStyle = '#1f2a44'; c.fillRect(170, 130, 360, 440);
    c.fillStyle = '#f3efe8'; c.beginPath(); c.moveTo(300, 130); c.lineTo(400, 130); c.lineTo(350, 330); c.closePath(); c.fill();
    c.fillStyle = '#7a1f2b'; c.fillRect(170, 500, 360, 40);
    const outfitBlob = await new Promise((r) => cv.toBlob(r, 'image/jpeg', 0.92));
    await uploadSlot('outfit', new File([outfitBlob], 'outfit.jpg', { type: 'image/jpeg' }));
    const resultsB = await waitFor(() => hash() === '#/results' && $$('.rec-card').length === 3, 90000);
    check('AI09 foto outfit diproses model AI -> rekomendasi tampil otomatis', !!resultsB, { hash: hash(), cards: $$('.rec-card').length });
    await click('a.link-back[href="#/review"]'); await sleep(500);
    const aiLineB = ($('.attr-ai') || {}).textContent || '';
    check('AI10 halaman koreksi outfit menampilkan Model AI (MobileNet top-3 + BlazeFace)', /Model AI:/.test(aiLineB) && /MobileNet top-3:/.test(aiLineB) && /BlazeFace:/.test(aiLineB), aiLineB.slice(0, 240));
    check('AI11 sumber gaya outfit dijelaskan (gabungan profil warna + label MobileNet, atau profil saja)', /digabung dari profil warna outfit \(65%\) \+ label pakaian MobileNet \(35%\)/.test(aiLineB) || /ditentukan dari profil warna outfit \(tidak ada label pakaian MobileNet yang kuat\)/.test(aiLineB), aiLineB.slice(-260));
    await click('[data-action="apply-review"]'); await sleep(500);
    check('AI12 hasil outfit: 3 rekomendasi + alasan menyebut outfit', $$('.rec-card').length === 3 && $$('.rec-card').some((card) => /outfit/i.test(card.querySelector('.reason-list').textContent)), $$('.rec-card').length);
    check('AI13 tidak ada error JavaScript (bagian B)', (window.__errors || []).length === 0, window.__errors);

    /* ===== C. Auto-deteksi pengguna pria dari foto nyata (buzz-cut.jpg) ===== */
    await click('[data-action="try-another"]'); await sleep(300);
    await click('[data-action="choose-mode"][data-mode="complete"]'); await sleep(300);
    const respC = await fetch('assets/hairstyles/buzz-cut.jpg'); const blobC = await respC.blob();
    const urlC = URL.createObjectURL(blobC); const imgC = new Image(); imgC.src = urlC; await imgC.decode();
    const cc = document.createElement('canvas'); cc.width = 640; cc.height = 640; cc.getContext('2d').drawImage(imgC, 0, 0, 640, 640);
    URL.revokeObjectURL(urlC);
    const maleBlob = await new Promise((r) => cc.toBlob(r, 'image/jpeg', 0.92));
    const tC = performance.now();
    await uploadSlot('combined', new File([maleBlob], 'pria-640.jpg', { type: 'image/jpeg' }));
    const resultsC = await waitFor(() => hash() === '#/results' && $$('.rec-card').length === 3, 90000);
    check('AI14 foto pria nyata (buzz-cut.jpg) diunggah tanpa memilih gender -> rekomendasi tampil otomatis', !!resultsC, { hash: hash(), cards: $$('.rec-card').length, ms: Math.round(performance.now() - tC) });
    const catC = window.CATALOG.hairstyles;
    const cardsC = $$('.rec-card');
    const metaC = cardsC.map((c) => catC.find((h) => h.id === c.dataset.rec) || {});
    const chipsC = $$('.summary-chips .badge').map((b) => b.textContent.trim());
    check('AI15 auto-deteksi gender PRIYA: badge "Profil: Pria" & 3 rekomendasi semuanya hairstyle pria (tidak ada hairstyle wanita)',
      metaC.length === 3 && metaC.every((h) => h.gender === 'male') && chipsC.some((t) => /^Profil: Pria/.test(t)) && chipsC.some((t) => /Rambut (Short|Medium|Long)/.test(t)), { recs: metaC.map((h) => [h.id, h.gender, h.hairLengths]), chipsC });
    check('AI15b aturan panjang rambut ketat: semua rekomendasi pria mendukung panjang rambut terdeteksi',
      (() => { const l = (chipsC.find((t) => /Rambut (Short|Medium|Long)/.test(t)) || '').match(/Rambut (Short|Medium|Long)/); const key = l ? l[1].toLowerCase() : ''; return !!key && metaC.every((h) => (h.hairLengths || []).includes(key)); })(), { chipsC, recs: metaC.map((h) => [h.id, h.hairLengths]) });
    await click('a.link-back[href="#/review"]'); await sleep(500);
    const profileC = ($('#profileCard') || {}).textContent || '';
    check('AI16 review pengguna pria: kartu profil menampilkan Pria (terdeteksi otomatis) & tidak ada kartu makeup pria',
      /Profil Rambut Terdeteksi Otomatis/.test(profileC) && /sumber: (MobileNet \+ heuristik|heuristik piksel)/.test(profileC) && !!$('#profileCard [data-action="set-profile"][data-key="gender"][data-value="male"].active') && !$$('.attr-card').some((c) => /Analisis Makeup/.test(c.textContent)),
      { cards: $$('.attr-card').length, profile: profileC.slice(0, 160) });
    await click('[data-action="apply-review"]'); await sleep(500);
    // Tanpa API key: try-on otomatis menyusun pratinjau lokal di browser memakai model AI nyata (BlazeFace) + kompositor kanvas.
    const autoLocal = await waitFor(() => $('#tryonModal.open') && $('#tryonResultPane > img') && /Pratinjau lokal/.test(($('.tryon-info') || {}).textContent || '') && !$('.tryon-busy'), 20000);
    const localSrc = ($('#tryonResultPane > img') || {}).src || '';
    const localInfo = ($('.tryon-info') || {}).textContent || '';
    check('AI16b try-on lokal OTOMATIS tanpa API key: pratinjau lokal (PNG) tampil di panel Hasil + info + tombol unduh + opsi Salin Prompt',
      !!autoLocal && /^data:image\/png;base64,/.test(localSrc) && localSrc.length > 5000 && !!$('#tryonResultView') && $('#tryonDialog').classList.contains('result-only') && $('#tryonPrompt').offsetParent === null && ($('.tryon-result-view img') || {}).src === localSrc && /Pratinjau lokal · tanpa API key/.test(localInfo) && !!$('#tryonDialog [data-action="tryon-download"]') && !!$('#tryonDialog [data-action="tryon-manual"]') && /pratinjau lokal/i.test(($('.tryon-note') || {}).textContent || ''),
      { open: !!$('#tryonModal.open'), info: localInfo, srcLen: localSrc.length, note: (($('.tryon-note') || {}).textContent || '').slice(0, 120) });
    if ($('#tryonModal.open')) { await click('#tryonDialog [data-action="tryon-close"]'); await sleep(200); }
    await click($$('.rec-card [data-action="tryon"]')[0]);
    await waitFor(() => $('#tryonPrompt') && !$('.tryon-busy'), 15000);
    const promptC = ($('#tryonPrompt') || {}).value || '';
    const titleC = (($('#tryonTitle em') || {}).textContent || '').trim();
    const hC = catC.find((h) => h.name === titleC) || {};
    check('AI17 try-on pengguna pria: gaya pria + prompt memuat klausa pria (men\'s haircut only, bukan rambut wanita) & klausa panjang rambut',
      !!$('#tryonModal.open') && hC.gender === 'male' && /The person is a man: use a men's haircut only and never a women's hairstyle\./.test(promptC) && /(Keep the hair (short|medium|long)[^.]*must remain (short|medium|long)|Preserve the person's current hair length — never turn long hair into short hair or short hair into long hair)/.test(promptC) && !/The person is a woman/.test(promptC),
      { title: titleC, tail: promptC.slice(-260) });
    await click('#tryonDialog [data-action="tryon-close"]'); await sleep(200);
    check('AI18 tidak ada error JavaScript (bagian C)', (window.__errors || []).length === 0, window.__errors);

  } catch (e) {
    results.push('ERROR ' + (e && e.message ? e.message : String(e)));
  }
  const failed = results.filter((r) => r.indexOf('PASS ') !== 0);
  return JSON.stringify({ total: results.length, failed: failed.length, failures: failed, errors: window.__errors || [], ai: { ready: (window.AI || {}).ready, backend: (window.AI || {}).backend, engine: (window.AI || {}).ENGINE_NAME } }, null, 1);
})()
