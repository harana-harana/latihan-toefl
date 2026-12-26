/* Jalur belajar iBT / ITP: pemilih jalur, skor ITP, hasil dan contoh data ITP */
const jlMod = id => (MOD(id) || {}).jalur || 'ibt', jlUji = id => (UJ(id) || {}).jalur || 'ibt', ITP = () => JLR === 'itp';
const TAHAP_S = { ibt: TAHAP, itp: TAHAP_ITP }, SKK_S = { ibt: ['reading', 'listening', 'writing', 'speaking'], itp: ['listening', 'structure', 'reading'] }, TARGET_S = { ibt: TARGET, itp: [450, 475, 500, 530, 550, 575, 600] };
const KET_ITP = { 500: 'LPDP S2 dalam negeri', 530: 'LPDP S3 dalam negeri', 550: 'Fulbright S2', 575: 'Fulbright S3' };
function pilihJalur(j) {
  JLR = j === 'itp' ? 'itp' : 'ibt'; window.MODUL = SEMUA_M.filter(m => (m.jalur || 'ibt') === JLR); window.UJIAN = SEMUA_U.filter(u => (u.jalur || 'ibt') === JLR); window.TAHAP = TAHAP_S[JLR]; SKK = SKK_S[JLR]; TARGET = TARGET_S[JLR];
  HURUF = Object.fromEntries(Object.keys(TAHAP).map((k, i) => [k, 'ABCDEF'[i]])); $$('#jl button').forEach(b => { b.classList.toggle('on', b.dataset.j === JLR); b.setAttribute('aria-pressed', b.dataset.j === JLR) }); if (SESS) lencana();
}
const jalurSimpan = () => 'tf-jalur-' + SESS.user.username, setelan = R => R.filter(r => r.kind === 'jalur');
function gantiJalur(j) { LS.set(jalurSimpan(), j); pilihJalur(j) }
/* target ITP disimpan sebagai catatan 'jalur', terpisah dari target iBT di profil */
/* pendaftar jalur ITP menyimpan target ITP (di atas 6) di kolom target akun sampai pertama kali masuk */
const daftarItp = u => +(u || {}).target > 6, targetItp = (R, u) => (setelan(R).filter(r => r.target).pop() || {}).target || (daftarItp(u) ? +u.target : 500);
const denganTarget = (u, R) => ITP() ? { ...u, target: targetItp(R, u) } : daftarItp(u) ? { ...u, target: 4.5 } : u, aku = () => denganTarget(SESS.user, RES);
/* selisih skor, target per bagian, dan rentang grafik menurut jalur */
const slsh = d => ITP() ? String(Math.round(d)) : bnd(d), tgtBag = t => ITP() ? Math.round(t / 10) : t, RNG = () => ITP() ? { min: 30, max: 70, step: 10 } : { min: 1, max: 6, step: 1 };

/* ---------- skor ITP: jumlah benar → skala 31–68. Tabel latihan yang umum beredar; ETS memakai tabel berbeda untuk tiap paket ---------- */
const TB_ITP = {
  listening: [68, 67, 66, 65, 63, 62, 61, 60, 59, 58, 57, 57, 56, 55, 54, 54, 53, 52, 52, 51, 51, 50, 49, 49, 48, 48, 47, 47, 46, 45, 45, 44, 43, 42, 41, 41, 39, 38, 37, 35, 33, 32, 32],
  structure: [68, 67, 65, 63, 61, 60, 58, 57, 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45, 44, 43, 42, 41, 40, 40, 38, 37, 36, 35, 33],
  reading: [67, 66, 65, 63, 61, 60, 59, 58, 57, 56, 55, 54, 54, 53, 52, 52, 51, 50, 49, 48, 48, 47, 46, 46, 45, 44, 43, 43, 42, 41, 40, 39, 38, 37, 36, 35, 34, 32] };
const N_ITP = { listening: 50, structure: 40, reading: 50 }, skorItp = (s, b) => TB_ITP[s][N_ITP[s] - b] || 31, totalItp = a => Math.round(a.reduce((x, y) => x + y, 0) * 10 / 3);
const cefrItp = t => t >= 620 ? 'C1' : t >= 543 ? 'B2' : t >= 433 ? 'B1' : t >= 343 ? 'A2' : 'di bawah A2';
const INTRO_ITP = {
  listening: { t: 'Listening Comprehension', li: ['50 soal, sekitar 35 menit.', 'Part A: 30 dialog pendek. Part B: 2 percakapan. Part C: 3 kuliah atau penjelasan.', 'Dialog dan pertanyaannya diputar satu kali dan tidak ditampilkan. Pilihan jawabannya boleh dibaca lebih dulu.', 'Waktu menjawab 12 detik per soal, lalu berpindah otomatis.'] },
  structure: { t: 'Structure and Written Expression', li: ['40 soal, 25 menit.', 'Soal 1–15: pilih kata atau frasa yang melengkapi kalimat.', 'Soal 16–40: pilih satu bagian bergaris bawah yang salah.', 'Anda boleh maju-mundur di dalam bagian ini.'] },
  reading: { t: 'Reading Comprehension', li: ['50 soal, 55 menit.', 'Lima bacaan, masing-masing sepuluh soal. Usahakan 11 menit per bacaan.', 'Naskah asli menunjuk nomor baris. Di sini penunjuknya nomor paragraf.', 'Jawaban salah tidak mengurangi nilai, jadi isi semuanya.'] } };

/* ---------- memilih tes saat pertama kali masuk ---------- */
function pilihTes() {
  $('#nav').hidden = true; $('#jl').hidden = true; hal = 'pilih';
  const k = (j, nm, u, li) => `<section class="panel plT"><h3>${nm}</h3><p class="mute">${u}</p><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul><button class="btn p" data-plj="${j}">Pilih ${nm.replace('TOEFL ', '')}</button></section>`;
  app.innerHTML = judulHal('Mau belajar TOEFL yang mana?', 'Pilih sesuai yang diminta beasiswa atau kampus tujuan. Bisa diganti kapan saja lewat tombol iBT dan ITP di atas.') + `<div class="dua2">${k('ibt', 'TOEFL iBT', 'Umumnya untuk kuliah dan beasiswa di luar negeri', ['Reading, Listening, Writing, dan Speaking', 'Skor 1–6, format baru 2026', 'LPDP S2 luar negeri: minimal setara 80'])}${k('itp', 'TOEFL ITP', 'Umumnya untuk keperluan di dalam negeri', ['Listening, Structure, dan Reading, semuanya pilihan ganda', 'Skor 310–677', 'LPDP S2 dalam negeri: minimal 500'])}</div>`;
  $$('[data-plj]', app).forEach(b => b.onclick = () => { gantiJalur(b.dataset.plj); catat({ kind: 'jalur', jalur: b.dataset.plj }); $('#nav').hidden = false; $('#jl').hidden = false; ke('home') });
}
$('#jl').onclick = e => { const b = e.target.closest('[data-j]'); if (!b || b.dataset.j === JLR) return; gantiJalur(b.dataset.j); ke(['modul', 'ujian', 'ulang', 'dash', 'rekap', 'nilai', 'kelola'].includes(hal) ? hal : 'home') };

/* ---------- alat: menghitung skor ITP dari jumlah benar ---------- */
function alatKalkItp(d) {
  d.innerHTML = `<p><b>Hitung perkiraan skor</b></p><div class="kalk">${SKK_S.itp.map((s, i) => `<label>${SK[s]} benar<input class="isian" type="number" min="0" max="${N_ITP[s]}" value="${[32, 27, 33][i]}" data-s="${s}" inputmode="numeric"></label>`).join('')}<output></output></div>`;
  const h = () => { const a = $$('input', d).map(i => skorItp(i.dataset.s, Math.max(0, Math.min(+i.max, Math.round(+i.value) || 0)))), t = totalItp(a); $('output', d).innerHTML = `${t}<small>${a.join(' + ')}, tingkat ${cefrItp(t)}</small>` }; d.oninput = h; h();
}

/* ---------- data contoh jalur ITP (hanya mode uji coba) ---------- */
function contohITP() {
  if (DB.get('contohITP2')) return; const H = 864e5, kini = Date.now(); let sd = 11; const ac = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const uji = (ids, q) => { const det = {}, jwb = {}; let b = 0, n = 0; ids.forEach(id => { det[id] = {}; jwb[id] = {}; PART[id].p.items.forEach((z, i) => { const ok = ac() < q; det[id][i + 1] = ok ? 1 : 0; jwb[id][i + 1] = ok ? z.a : (z.a + 1 + Math.floor(ac() * (z.o.length - 1))) % z.o.length; n++; b += ok ? 1 : 0 }) }); return { det, jwb, b, n } };
  const M = SEMUA_M.filter(m => m.jalur === 'itp'), U = SEMUA_U.filter(u => u.jalur === 'itp' && !u.latihan);
  [['contoh.rani', .66, 12, 3, 550], ['contoh.bima', .55, 7, 1, 500], ['contoh.sari', .78, 12, 2, 575], ['contoh.yoga', .48, 4, 1, 500]].forEach(([un, q, nm, nu, target]) => {
    const R = (DB.get('hasil-' + un) || []).filter(r => jlMod(r.mod) === 'ibt' && jlUji(r.uj) === 'ibt' && r.kind !== 'jalur'); if (!R.length) return; const pus = r => { r.id = rid(); R.push(r) }; pus({ kind: 'jalur', jalur: 'ibt', target, ts: kini - 20 * H });
    M.slice(0, nm).forEach((m, i) => { const t = kini - (19 - i * 1.4) * H; m.steps.forEach((_, s) => pus({ kind: 'langkah', mod: m.id, step: s, cek: 1, ts: t + s * 9e5 })); const kali = ac() < .4 ? 2 : 1; for (let k = 0; k < kali; k++) { const x = uji(idp(m.test.parts), Math.min(.96, q + (ac() - .4) * .2 + k * .16)); pus({ kind: 'tes', mod: m.id, det: x.det, jwb: x.jwb, n: x.n, benar: x.b, skor: Math.round(x.b / x.n * 1000) / 10, ke: k + 1, durasi: Math.round(m.test.menit * 50), ts: t + (4 + k * 26) * 36e5 }) } });
    mtk('itp').forEach((x, z) => MATERI[x].d.slice(0, Math.round(MATERI[x].d.length * nm / 14)).forEach((d, i) => { const det = {}; let ck = 0; [1, 2].forEach(j => { const [pid, n] = d.ref[j], v = ac() < q + .1 ? 1 : 0; (det[pid] = det[pid] || {})[n] = v; ck += v }); pus({ kind: 'langkah', mod: x, step: i, cek: ck, det, ts: kini - (18 - z * 3 - i * .04) * H }) }));
    SEMUA_U.filter(u => u.latihan && u.jalur === 'itp').slice(0, nu * 2).forEach((u, k) => { const s = u.latihan, x = uji(idp(u[s]), q + (ac() - .5) * .1); pus({ kind: 'ujian', uj: u.id, mode: s, det: x.det, jwb: x.jwb, bag: { [s]: { raw: x.b, n: x.n, band: skorItp(s, x.b), dur: 1450 } }, durasi: 1450, ts: kini - (8 - k * .9) * H }) });
    for (let k = 0; k < nu; k++) { const u = U[k === 1 ? 1 : 0], det = {}, jwb = {}, bag = {}; SKK_S.itp.forEach((s, i) => { const x = uji(idp(u[s]), Math.min(.95, q + [-.03, .02, 0][i] + k * .05)); Object.assign(det, x.det); Object.assign(jwb, x.jwb); bag[s] = { raw: x.b, n: x.n, band: skorItp(s, x.b), dur: [2050, 1400, 3100][i] } }); pus({ kind: 'ujian', uj: u.id, mode: 'penuh', det, jwb, bag, durasi: 6550, ts: kini - (9 - k * 3) * H }) }
    R.sort((x, y) => x.ts - y.ts); DB.set('hasil-' + un, R);
  }); DB.set('contohITP2', 1);
}

