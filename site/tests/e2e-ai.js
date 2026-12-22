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
    await click('[data-action="pick-gender"][data-value="female"]'); await sleep(200);
    check('AI01 modul AI tersedia di halaman', typeof window.AI === 'object' && !!window.AI.ensure);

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
    check('AI06 kartu makeup menyatakan wajah terdeteksi & analisis dijalankan', /Wajah terdeteksi BlazeFace/.test($('.attr-card').textContent), $('.attr-card').textContent.slice(-200));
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

  } catch (e) {
    results.push('ERROR ' + (e && e.message ? e.message : String(e)));
  }
  const failed = results.filter((r) => r.indexOf('PASS ') !== 0);
  return JSON.stringify({ total: results.length, failed: failed.length, failures: failed, errors: window.__errors || [], ai: { ready: (window.AI || {}).ready, backend: (window.AI || {}).backend, engine: (window.AI || {}).ENGINE_NAME } }, null, 1);
})()
