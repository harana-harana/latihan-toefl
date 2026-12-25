/* Mesin ujian: dipakai simulasi (adaptif dua tahap), tes modul, dan soal ulang */
const XE = $('#exam'); let X = null, LYR = [], xTik = null, xAud = null, xGen = 0;
const DUR = { r1: 1200, r2: 540, bs: 360, em: 420, ad: 600 };   // detik; mengikuti perkiraan waktu blueprint ETS 2026
const TQ = { cr: 20, cv: 25, an: 25, tk: 30, pa: 12, pb: 12, pc: 12 };                  // detik menjawab per soal Listening (ETS tidak mengumumkan angkanya)
const jalanK = () => 'tf-jalan-' + SESS.user.username;
const simpanX = () => { if (X && X.jenis !== 'ulang') LS.set(jalanK(), X) };
const seksiKini = () => X.seksi[X.iS], tahapKini = () => seksiKini().tahap[X.iT], layarKini = () => LYR[X.iL];
const dengarItp = t => t === 'pa' || t === 'pb' || t === 'pc', dengarTipe = t => t === 'cr' || t === 'cv' || t === 'an' || t === 'tk' || dengarItp(t);

/* ---------- memulai ---------- */
/* satu layar = { pid, n } untuk satu soal, { pid } untuk teks rumpang/tulisan, { pid, d:1 } untuk layar mendengar */
function susunLayar(parts, only) {
  return parts.flatMap(pid => { const p = PART[pid].p, pakai = n => !only || !only[pid] || only[pid].includes(n), ns = p.items ? p.items.map((_, i) => i + 1).filter(pakai) : [];
    if (p.type === 'cw' || p.type === 'em' || p.type === 'ad') return [{ pid }]; const q = ns.map(n => ({ pid, n })); return p.script && !only ? [{ pid, d: 1 }, ...q] : q });
}
const idp = a => a.map(p => p.id);
function buatSeksi(u, s) {
  if (u.jalur === 'itp') return { s, tahap: [{ parts: idp(u[s]), dur: { listening: 0, structure: 1500, reading: 3300 }[s] }] };
  if (s === 'reading') return { s, tahap: [{ parts: idp(u.reading.router), dur: DUR.r1 }] };
  if (s === 'listening') return { s, tahap: [{ parts: idp(u.listening.router), dur: 0 }] };
  if (s === 'writing') return { s, tahap: u.writing.map(p => ({ parts: [p.id], dur: DUR[p.type] })) };
  return { s, tahap: [{ parts: idp(u.speaking), dur: 0 }] };
}
const xDasar = () => ({ id: rid(), jl: JLR, iS: 0, iT: 0, iL: 0, fs: '', tq: 0, ans: {}, fl: {}, cat: '', teks: {}, pakai: {}, jalur: {}, fase: 'intro', left: 0, bic: { audio: [] } });
async function mulaiUjian(uj, mode) {
  const u = UJ(uj), L = LS.get(jalanK());
  if (L && !(await dialog('Masih ada pekerjaan yang belum selesai', `<p>${esc(L.judul)} belum dikumpulkan. Memulai yang baru akan menghapus jawaban itu.</p>`, 'Mulai yang baru'))) return; if (!(await siapkanPaket(uj))) return;
  X = { ...xDasar(), jenis: 'ujian', uj, mode, judul: u.nama + (u.latihan ? '' : mode === 'penuh' ? ' · Simulasi penuh' : ' · ' + SK[mode]), seksi: (mode === 'penuh' ? SKK : [mode]).map(s => buatSeksi(u, s)) }; bukaX();
}
function mulaiTes(mod) { const m = MOD(mod), ps = m.test.parts, dg = ps.filter(p => dengarTipe(p.type)).length; X = { ...xDasar(), jenis: 'tes', mod, judul: 'Tes Modul ' + m.n + ' · ' + m.t.split(':')[0], seksi: [{ s: dg === ps.length ? 'listening' : 'umum', searah: dg > 0, tahap: [{ parts: idp(ps), dur: dg === ps.length ? 0 : m.test.menit * 60 }] }] }; bukaX() }
function mulaiUlang(items) { const only = {}; items.forEach(i => (only[i.pid] = only[i.pid] || []).push(i.no)); X = { ...xDasar(), jenis: 'ulang', judul: 'Soal Ulang · ' + items.length + ' soal', only, seksi: [{ s: 'ulang', tahap: [{ parts: Object.keys(only).sort(), dur: 0 }] }], fase: 'jalan' }; bukaX() }
const siapkanPaket = async id => { try { await muatPaket([id]); return true } catch (e) { dialog('Paket belum bisa dibuka', '<p>Soalnya gagal dimuat. Periksa sambungan internet, lalu coba lagi.</p>', 'Mengerti', null, false); return false } };
async function lanjutUjian() { const L = LS.get(jalanK()); if (!L || (L.uj && !(await siapkanPaket(L.uj)))) return; X = L; if (X.fase === 'jalan') { X.lanjut = true; X.fase = 'intro' } bukaX() }
function bukaX() { hentiSuara(); if ((X.jl || 'ibt') !== JLR) gantiJalur(X.jl || 'ibt'); document.body.classList.add('ujian'); XE.hidden = false; const T = LS.get('tf-tampil') || {}; XE.className = (T.k || '') + ' ' + (T.f || ''); LYR = susunLayar(tahapKini().parts, X.only); if (X.fase === 'jalan') jalankan(); else if (X.fase === 'antara') antaraX(); else introX() }
function tutupX() { clearInterval(xTik); xTik = null; xGen++; if (xAud) { const a = xAud; xAud = null; a.onpause = null; a.pause() } Rek.batal(); XE.hidden = true; XE.innerHTML = ''; document.body.classList.remove('ujian'); X = null }

/* ---------- piktogram bergaya rambu bandara ---------- */
const orang = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="0" cy="-30" r="13"/><path d="M-22 26v-18q0-22 22-22t22 22v18z"/></g>`;
const PIKTO = {
  get pb() { return this.cv }, get pc() { return this.tk },
  cr: orang(48, 74, 1.15) + '<path d="M82 34q12 14 0 28M93 25q20 23 0 46" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
  cv: orang(34, 76, .95) + orang(90, 76, .95) + '<path d="M46 14h34v18H66l-8 8v-8H46z"/>',
  an: '<path d="M22 48h20l40-22v68L42 72H22zM36 76h14l6 22H42z"/><path d="M94 46q10 14 0 28" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>',
  tk: orang(60, 60, 1.05) + '<path d="M24 74h72l-7 12v24H31V86z"/>',
  lr: orang(38, 74, 1.05) + '<path d="M76 40h30v8H76zM76 58h30v8H76zM76 76h20v8H76z"/>',
  iv: orang(42, 76, 1.05) + '<rect x="82" y="26" width="18" height="34" rx="9"/><path d="M75 50q0 22 16 22t16-22M91 72v20M80 92h22" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>' };
const pikto = (t, hidup) => `<div class="pik ${hidup ? 'hidup' : ''}" aria-hidden="true"><svg viewBox="0 0 120 120" fill="currentColor">${PIKTO[t] || PIKTO.cr}</svg></div>`;

/* ---------- layar pembuka tiap bagian ---------- */
const INTRO = {
  reading: { t: 'Reading', li: ['Sekitar 50 soal dalam dua tahap, kira-kira 30 menit.', 'Tahap 1 berdurasi 20 menit. Hasilnya menentukan tahap 2 (9 menit).', 'Anda boleh maju-mundur di dalam satu tahap, tetapi tidak bisa kembali setelah pindah tahap.', 'Pada Complete the Words, ketik huruf yang hilang saja.'] },
  listening: { t: 'Listening', li: ['Sekitar 47 soal dalam dua tahap, kira-kira 29 menit.', 'Setiap rekaman diputar satu kali. Setelah itu soal muncul dengan hitungan mundur.', 'Anda tidak bisa kembali ke soal sebelumnya.', 'Pakai headphone, dan siapkan kertas untuk mencatat.'] },
  writing: { t: 'Writing', li: ['Build a Sentence: 10 soal, 6 menit.', 'Write an Email: 7 menit.', 'Write for an Academic Discussion: 10 menit, minimal 100 kata.', 'Pemeriksa ejaan dimatikan, sama seperti di ruang ujian.'] },
  speaking: { t: 'Speaking', li: ['Listen and Repeat: ulangi tujuh kalimat, masing-masing satu kali.', 'Take an Interview: empat pertanyaan, 45 detik per jawaban, tanpa waktu persiapan.', 'Perekaman mulai otomatis setelah nada. Suara Anda disimpan untuk didengar ulang dan dinilai.'] } };
const adaDengar = S => S.s === 'listening' || S.s === 'speaking' || S.searah;
function introX() {
  siapkanAudio(tahapKini().parts.flatMap(i => [i, i + '-1']));
  const S = seksiKini(), I = (X.jl === 'itp' ? INTRO_ITP : INTRO)[S.s], tes = X.jenis === 'tes', m = tes && MOD(X.mod), dg = adaDengar(S);
  XE.innerHTML = kepalaX('') + `<div class="xm satu"><div class="xint"><h2>${tes ? 'Tes Modul ' + m.n : I.t}</h2>${tes ? `<p><b>${esc(m.t)}</b></p><ul><li>${soalMod(m)} soal, ${S.s === 'listening' ? 'dengan hitungan mundur per soal' : 'waktu ' + m.test.menit + ' menit'}.</li>${dg ? '<li>Rekaman diputar satu kali dan tidak bisa kembali ke soal sebelumnya.</li>' : ''}<li>Kunci dan pembahasan muncul setelah dikumpulkan.</li></ul>` : `<ul>${I.li.map(l => `<li>${l}</li>`).join('')}${AIA && (S.s === 'speaking' || S.s === 'writing') ? `<li>${S.s === 'speaking' ? 'Rekaman' : 'Tulisan'} Anda dikirim ke Google Gemini untuk dinilai otomatis.</li>` : ''}</ul>`}
  ${dg ? `<div class="xk baris"><button class="xb" id="cekS">Putar contoh suara</button><label class="baris">Volume <input type="range" id="vol" min="0" max="1" step=".05" value="${LS.get('tf-vol') ?? 1}"></label></div>` : ''}${S.s === 'speaking' ? `<div class="xk baris"><button class="xb" id="cekM">Tes mikrofon 4 detik</button><span id="mikS">Belum dites</span></div>` : ''}
  ${X.lanjut ? '<p><b>Melanjutkan pekerjaan yang tersimpan.</b> Jawaban dan sisa waktu Anda dipulihkan.</p>' : X.jenis === 'ujian' && X.iS ? '<p>Di ujian sebenarnya tidak ada jeda antarbagian. Bagian ini dimulai otomatis dalam <b id="oto">60</b> detik.</p>' : ''}
  <div class="baris"><button class="xb p" id="mulaiS">${X.lanjut ? 'Lanjutkan' : 'Mulai'} ${tes ? 'tes' : I.t}</button><button class="xb" id="batalS">${X.iS || X.lanjut ? 'Simpan dan keluar' : 'Batal'}</button></div></div></div><div></div>`;
  $('#mulaiS').onclick = () => { clearInterval(xTik); jalankan() };
  $('#batalS').onclick = () => { const t = X.jenis === 'tes', id = X.mod; if (X.iS || X.lanjut) { if (X.lanjut) X.fase = 'jalan'; delete X.lanjut; simpanX() } tutupX(); t ? ke('modul', id, 'tes') : ke('ujian') };
  if ($('#cekS')) { $('#cekS').onclick = () => putarDari('m08d', 0).then(a => a.volume = +$('#vol').value).catch(() => dialog('Suara', '<p>Rekaman belum bisa diputar. Periksa sambungan internet, lalu coba lagi.</p>', 'Mengerti', null, false)); $('#vol').oninput = e => { LS.set('tf-vol', +e.target.value); if (suaraKini) suaraKini.volume = +e.target.value } }
  if ($('#cekM')) $('#cekM').onclick = async () => { const s = $('#mikS'); s.textContent = 'Merekam, silakan bicara…'; try { await Rek.mulai(); setTimeout(async () => { const b = await Rek.selesai(); if (!b || !$('#mikS')) return; s.innerHTML = ''; const a = document.createElement('audio'); a.controls = true; a.src = URL.createObjectURL(b); s.append('Berhasil. Dengarkan: ', a) }, 4000) } catch (e) { s.textContent = 'Mikrofon tidak tersedia atau tidak diizinkan. Anda tetap bisa berlatih tanpa rekaman.' } };
  if ($('#oto')) { let k = 60; clearInterval(xTik); xTik = setInterval(() => { k--; const o = $('#oto'); if (o) o.textContent = k; if (k <= 0) { clearInterval(xTik); jalankan() } }, 1000) }
  ikatKepala();
}
/* antara dua tahap */
function antaraX() {
  siapkanAudio(tahapKini().parts.flatMap(i => [i, i + '-1']));
  X.fase = 'antara'; simpanX(); const S = seksiKini(), T = tahapKini(), tulis = S.s === 'writing', p = PART[T.parts[0]].p; let k = tulis ? 15 : 20;
  XE.innerHTML = kepalaX('') + `<div class="xm satu"><div class="xint"><h2>${tulis ? TIPE[p.type] : SK[S.s] + ' tahap 2'}</h2><p>${tulis ? (p.type === 'em' ? 'Baca situasinya, lalu tulis email yang membahas ketiga poin. Waktu 7 menit.' : 'Baca diskusi kelas, lalu tulis kiriman Anda. Waktu 10 menit, minimal 100 kata.') : 'Tahap 1 sudah dikumpulkan dan tidak bisa dibuka lagi. Tingkat kesulitan tahap 2 disesuaikan dengan hasil tahap 1.'}</p><p>Dimulai otomatis dalam <b id="oto">${k}</b> detik.</p><button class="xb p" id="lj2">Mulai sekarang</button></div></div><div></div>`;
  ikatKepala(); const go = () => { clearInterval(xTik); jalankan() }; $('#lj2').onclick = go; clearInterval(xTik); xTik = setInterval(() => { k--; const o = $('#oto'); if (o) o.textContent = k; if (k <= 0) go() }, 1000);
}

/* ---------- kepala dan kaki layar ujian ---------- */
const sembunyiW = () => LS.get('tf-waktu') === 0;
const labelJam = () => `<span class="lg">${sembunyiW() ? 'Lihat' : 'Sembunyikan'} </span>waktu`;
const kepalaX = w => `<div class="xt"><div class="nm">${esc(X.judul)}<small id="xpos"></small></div><span class="wk" id="xw" role="timer">${w}</span><button class="xb" id="xjam" ${w === '' ? 'hidden' : ''}>${labelJam()}</button><button class="xb" id="xcat">Catatan</button><button class="xb" id="xset">Tampilan</button><button class="xb" id="xout">Keluar</button></div>`;
function ikatKepala() {
  $('#xjam').onclick = () => { LS.set('tf-waktu', sembunyiW() ? 1 : 0); $('#xjam').innerHTML = labelJam(); waktuX() };
  $('#xout').onclick = async () => { if (X.jenis === 'ulang') { if (await dialog('Tinggalkan Soal Ulang?', '<p>Jawaban yang sudah diisi tidak dinilai.</p>', 'Keluar')) { tutupX(); ke('ulang') } return } const bicara = seksiKini().s === 'speaking' && X.fase === 'jalan';
    if (await dialog('Keluar sekarang?', `<p>Jawaban dan sisa waktu disimpan di perangkat ini. Lanjutkan kapan saja dari Beranda.</p>${bicara ? '<p>Bagian Speaking akan diulang dari kalimat pertama.</p>' : ''}`, 'Simpan dan keluar')) { if (!X) return; if (X.lanjut) { X.fase = 'jalan'; delete X.lanjut } if (bicara) { X.fase = 'intro'; X.bic = { audio: [] } } simpanX(); const m = X.mod, t = X.jenis === 'tes'; tutupX(); t ? ke('modul', m, 'tes') : ke('ujian') } };
  $('#xset').onclick = () => { const T = LS.get('tf-tampil') || {}; dialog('Tampilan layar ujian', `<p><b>Ukuran huruf</b></p><p class="baris">${[['', 'Biasa'], ['f2', 'Besar'], ['f3', 'Sangat besar']].map(([k, n]) => `<button class="btn sm ${(T.f || '') === k ? 'p' : ''}" data-f="${k}">${n}</button>`).join('')}</p><p><b>Warna</b></p><p class="baris">${[['', 'Hitam di atas putih'], ['k-gelap', 'Putih di atas hitam'], ['k-kuning', 'Kuning di atas hitam']].map(([k, n]) => `<button class="btn sm ${(T.k || '') === k ? 'p' : ''}" data-k="${k}">${n}</button>`).join('')}</p>`, 'Selesai', null, false); $('#mP').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.f != null) T.f = b.dataset.f; else T.k = b.dataset.k; LS.set('tf-tampil', T); XE.className = (T.k || '') + ' ' + (T.f || ''); $$('#mP button').forEach(x => x.classList.toggle('p', x.dataset.f != null ? x.dataset.f === (T.f || '') : x.dataset.k === (T.k || ''))) } };
  $('#xcat').onclick = () => { const o = $('.cat', XE); if (o) { o.remove(); return } const d = document.createElement('div'); d.className = 'cat'; d.innerHTML = '<b>Catatan</b><textarea id="catT" aria-label="Catatan" placeholder="Hanya Anda yang melihat catatan ini"></textarea>'; $('.xm', XE).append(d); const t = $('textarea', d); t.value = X.cat; t.oninput = () => { X.cat = t.value }; t.focus() };
}
function waktuX() {
  const w = $('#xw'); if (!w || !X || X.fase !== 'jalan') return; const S = seksiKini(); if (S.s === 'speaking') return; let t = '', d = false;
  if (S.s === 'ulang') t = fmt(X.pakai.ulang || 0); else if (S.s === 'listening') { t = X.fs === 'dengar' ? 'Mendengarkan' : 'Jawab ' + fmt(X.tq); d = X.fs === 'jawab' && X.tq <= 5 } else { t = 'Sisa ' + fmt(X.left); d = X.left <= 60 }
  w.classList.toggle('dkt', d); w.textContent = sembunyiW() && !(d && S.s !== 'listening') ? '' : t;
}
/* nomor urut soal pada layar kini di dalam tahap */
function posisi() { let a = 0, dari = 0, sampai = 0, tot = 0; LYR.forEach((l, i) => { const p = PART[l.pid].p, j = l.d ? 0 : l.n ? 1 : p.type === 'cw' ? (X.only ? X.only[l.pid].length : 10) : 1; if (i === X.iL) { dari = a + 1; sampai = a + Math.max(j, 1) } a += j; tot = a }); return { dari, sampai, tot } }
function kakiX() {
  const S = seksiKini(), l = layarKini(), maju = S.s === 'listening' || S.searah, tulis = !l.n && !l.d && PART[l.pid].p.type !== 'cw', akhir = X.iL === LYR.length - 1;
  return `<div class="xf">${maju || tulis ? '<span></span>' : `<button class="xb" id="xdf">Daftar<span class="lg"> soal</span></button><label class="baris tinjau"><input type="checkbox" id="xfl" ${X.fl[l.pid + '|' + (l.n || 0)] ? 'checked' : ''} aria-label="Tandai untuk ditinjau"><span class="lg">Tandai</span><span class="kl" aria-hidden="true">⚑</span></label>`}<span class="isi1"></span>${maju || tulis ? '' : `<button class="xb" id="xsb" ${X.iL ? '' : 'disabled'}>Kembali</button>`}${l.d || (X.fs === 'dengar' && dengarTipe(PART[l.pid].p.type) && S.s !== 'ulang') ? (X.jenis === 'ujian' ? '' : '<button class="xb" id="xlw">Lewati rekaman</button>') : `<button class="xb p" id="xsd">${akhir ? (tulis || S.s === 'listening' || X.jenis === 'ujian' ? 'Selesai' : 'Kumpulkan') : 'Lanjut'}</button>`}</div>`;
}

/* ---------- menjalankan satu tahap ---------- */
function jalankan() {
  hentiSuara(); const S = seksiKini(), T = tahapKini(), baru = !X.lanjut; delete X.lanjut; X.fase = 'jalan'; LYR = susunLayar(T.parts, X.only);
  if (S.s === 'speaking') { simpanX(); return bicaraX() }
  if (baru) { X.iL = 0; X.left = T.dur; X.fs = ''; X.tq = 0 } gambarX(); let l0 = Date.now(), sv = 0; clearInterval(xTik);
  xTik = setInterval(() => {
    const kini = Date.now(), dt = (kini - l0) / 1000; l0 = kini; X.pakai[S.s] = (X.pakai[S.s] || 0) + dt;
    if (S.s === 'listening') { if (X.fs === 'jawab') { X.tq -= dt; if (X.tq <= 0) { waktuX(); return majuX() } } } else if (S.s !== 'ulang') { X.left -= dt; if (X.left <= 0) { clearInterval(xTik); $('#modal').classList.remove('show'); return akhirTahap(true) } }
    waktuX(); if (++sv % 12 === 0) simpanX();
  }, 250);
}
function majuX() { if (X.iL >= LYR.length - 1) return akhirTahap(false); X.iL++; X.fs = ''; gambarX(); simpanX() }
/* putar rekaman satu kali; fn dipanggil saat selesai */
async function putarX(id, fn) {
  const g = ++xGen; if (!xAud) xAud = new Audio(); const a = xAud; a.onended = a.onpause = a.onerror = null; a.volume = LS.get('tf-vol') ?? 1;   a.onended = () => { if (g === xGen && X) fn() }; a.onpause = () => { if (g === xGen && !a.ended) setTimeout(() => { if (g === xGen && a.paused && !a.ended) a.play().catch(() => minta()) }, 400) };
  const minta = p => { if (g === xGen && X) dialog('Putar rekaman', `<p>${p || 'Peramban menahan suara. Tekan tombol di bawah untuk memutar rekaman.'}</p>`, 'Putar rekaman', () => { if (p) delete AUD[id]; putarX(id, fn) }, false) };
  const gagal = 'Rekaman gagal dimuat. Periksa sambungan internet, lalu coba lagi.'; try { const u = await urlAudio(id); if (g !== xGen || !X || xAud !== a) return; a.src = u } catch (e) { return minta(gagal) } a.onerror = () => minta(gagal); try { await a.play() } catch (e) { minta() }
}

/* ---------- soal → HTML ---------- */
const pilihanHTML = (pid, n, q, a, dis) => `<div class="op" role="radiogroup">${q.o.map((t, i) => `<label class="${a === i ? 'on' : ''}"><input type="radio" name="q${pid}${n}" data-p="${pid}" data-r="${n}" value="${i}" ${a === i ? 'checked' : ''} ${dis ? 'disabled' : ''}><span class="hr">${'ABCD'[i]}</span><span>${t}</span></label>`).join('')}</div>`;
const teksDL = p => `<div class="dok dk-${p.bentuk.split(' ')[0].toLowerCase()}"><p class="jdok">${esc(p.t)}</p>${p.teks}</div>`;
const teksAP = p => `<h3>${esc(p.t)}</h3>${p.paras.map((t, i) => `<p><span class="lb">${i + 1}</span>${t}</p>`).join('')}`;
const teksCW = (p, ans, only, buka) => `<h3>${esc(p.t)}</h3><p class="rumpang">${p.tok.map(t => { if (!t.n) return esc(t); const k = only && !only.includes(t.n); if (k || buka) return `<b class="${k ? '' : 'jw'}">${esc(t.kata)}</b>`; return `<span class="rp"><span>${esc(t.pre)}</span><input data-p="${p.id}" data-g="${t.n}" maxlength="${t.sisa.length}" style="--n:${t.sisa.length}" value="${esc(ans[t.n] || '')}" aria-label="Kata ${t.n}: ${esc(t.pre)}, ${t.sisa.length} huruf lagi" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></span>` }).join('')}</p>`;
function bsHTML(q, a) {
  a = a || q.kunci.map(() => null); let i = 0; const pakai = new Set(a.filter(x => x != null));
  return `<div class="bcakap"><div class="bl">${esc(q.ctx)}</div><div class="bl kn">${q.seg.map(t => { if (t.f) return `<span class="ttp">${esc(t.t)}</span>`; const j = i++, k = a[j]; return `<button class="slot ${k == null ? '' : 'isi2'}" data-slot="${j}" ${k == null ? '' : 'draggable="true"'} aria-label="${k == null ? 'Kotak kosong ' + (j + 1) : esc(q.kep[k]) + ', tekan untuk melepas'}">${k == null ? '' : esc(q.kep[k])}</button>` }).join('')}</div></div><p class="ins">Tekan kepingan untuk mengisi kotak kosong berikutnya, atau seret ke kotak yang diinginkan. Tekan kotak untuk melepasnya.</p><div class="keping">${q.kep.map((t, k) => `<button class="kep" data-kep="${k}" draggable="true" ${pakai.has(k) ? 'disabled' : ''}>${esc(t)}</button>`).join('')}</div>`;
}
const postHTML = p => `<div class="post"><b>${esc(p.prof.n)}</b><p>${p.prof.t}</p></div>${p.siswa.map(s => `<div class="post sw"><b>${esc(s.n)}</b><p>${esc(s.t)}</p></div>`).join('')}`;
const soalEM = p => `<p>${p.soal}</p><p><b>Write an email to ${esc(p.kepada)}. In your email, do the following:</b></p><ul>${p.poin.map(t => `<li>${t}</li>`).join('')}</ul><p>Write as much as you can and in complete sentences.</p>`;
const soalTulis = p => p.type === 'em' ? soalEM(p) : `<p>Your professor is teaching a class. Write a post responding to the professor's question. In your response, express and support your opinion, and make a contribution to the discussion in your own words. An effective response will contain at least 100 words.</p>` + postHTML(p);
const PERINTAH = { st: 'Choose the one word or phrase that best completes the sentence.', we: 'Identify the one underlined word or phrase that must be changed in order for the sentence to be correct.', cw: 'Fill in the missing letters in the paragraph.', cr: 'Choose the best response.', bs: 'Make an appropriate sentence.' };

/* ---------- menggambar layar ---------- */
function gambarX() {
  const S = seksiKini(), l = layarKini(), p = PART[l.pid].p, ans = X.ans[l.pid] = X.ans[l.pid] || {}, ulang = X.jenis === 'ulang', dg = dengarTipe(p.type); let isi = '';
  const baru = !X.fs; if (dg && !ulang && baru) X.fs = l.d || p.type === 'cr' || dengarItp(p.type) ? 'dengar' : 'jawab'; else if (!dg) X.fs = 'jawab';
  const pemutar = ulang && dg ? `<div class="xk"><b>${esc(labelPart(l.pid))}</b>Rekaman boleh diputar berulang.<audio controls id="uaud"></audio></div>` : ulang ? `<div class="xk"><b>${esc(labelPart(l.pid))}</b></div>` : '';
  if (dg && X.fs === 'dengar' && !ulang && (l.d || p.type === 'cr')) isi = `<div class="xi tengah">${pikto(p.type, 1)}<h3>${l.d ? TIPE[p.type] : 'Dengarkan, lalu pilih balasan yang paling tepat'}</h3><p class="mute2">${l.d ? 'Rekaman diputar satu kali. Anda boleh mencatat.' : 'Kalimat diputar satu kali.'}</p><div class="glm" aria-hidden="true">${'<i></i>'.repeat(9)}</div></div>`;
  else if (p.type === 'cw') isi = `<div class="xi">${pemutar}<p class="ins">${PERINTAH.cw}</p><div class="txt">${teksCW(p, ans, X.only && X.only[l.pid])}</div></div>`;
  else if (p.type === 'bs') isi = `<div class="xi">${pemutar}<p class="ins">${PERINTAH.bs}</p><div id="bsW" data-p="${l.pid}" data-n="${l.n}">${bsHTML(p.items[l.n - 1], ans[l.n])}</div></div>`;
  else if (p.type === 'em' || p.type === 'ad') isi = `<div class="xs ${X.hp || 'a'}"><div class="pn txt">${soalTulis(p)}</div><div class="tl"><div>${p.type === 'em' ? `<p class="hd"><b>To:</b> ${esc(p.kepada)}<br><b>Subject:</b> ${esc(p.subjek)}</p>` : '<b>Your post</b>'}</div><textarea id="tulisX" data-w="${p.id}" aria-label="Jawaban Anda" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">${esc(X.teks[p.id] || '')}</textarea><span id="kata">${NOKATA(X.teks[p.id])} kata</span></div></div>`;
  else { const q = p.items[l.n - 1], tnya = dengarItp(p.type) && !ulang ? '' : p.type === 'pa' ? esc(q.tanya) : q.q, sq = `${pemutar}${tnya && p.type !== 'mc' && !(p.type === 'cr' && q.q) && PERINTAH[p.type] ? `<p class="ins">${PERINTAH[p.type]}</p>` : ''}${dengarItp(p.type) && !ulang ? `<p class="ins dgr ${X.fs === 'dengar' ? 'hd2' : ''}">${X.fs === 'dengar' ? 'Sedang diputar. Dengarkan sambil membaca pilihannya.' : 'Pilih jawabannya sekarang.'}</p>` : tnya ? `<p class="tq">${tnya}</p>` : `<p class="ins">${PERINTAH[p.type] || ''}</p>`}${pilihanHTML(l.pid, l.n, q, ans[l.n])}`; isi = p.type === 'dl' || p.type === 'ap' || p.type === 'rp' ? `<div class="xs ${X.hp || 'a'}"><div class="pn txt" id="pnT">${p.type === 'dl' ? teksDL(p) : teksAP(p)}</div><div class="pn">${sq}</div></div>` : `<div class="xi">${dg && !ulang && p.type !== 'cr' ? pikto(p.type) : ''}${sq}</div>` }
  const dua = /class="xs/.test(isi), y0 = $('#pnT', XE) && gambarX._p === l.pid ? $('#pnT', XE).scrollTop : 0; gambarX._p = l.pid;
  XE.innerHTML = kepalaX(' ') + `<div class="xm ${dua ? '' : 'satu'}">${isi}</div>` + kakiX(); if (y0 && $('#pnT', XE)) $('#pnT', XE).scrollTop = y0;
  if (dua) $('.xf', XE).insertAdjacentHTML('afterbegin', `<button class="xb hanyaHp" id="xhp"></button>`);
  const ps = posisi(); $('#xpos').textContent = (X.jenis === 'ujian' ? SK[S.s] + (S.s === 'writing' || X.jl === 'itp' ? ' · ' : ' tahap ' + (X.iT + 1) + ' · ') : '') + (l.d ? 'Rekaman' : p.type === 'em' || p.type === 'ad' ? TIPE[p.type] : `Soal ${ps.dari}${ps.sampai > ps.dari ? '–' + ps.sampai : ''} dari ${ps.tot}`);
  ikatKepala(); ikatKaki(); waktuX(); ikatIsi(l, p);
}
function ikatIsi(l, p) {
  if ($('#uaud')) urlAudio(p.script ? l.pid : l.pid + '-' + l.n).then(u => { const a = $('#uaud'); if (a) a.src = u }, () => { });
  if ($('#bsW')) ikatBS($('#bsW'), p.items[l.n - 1], a => { X.ans[l.pid][l.n] = a; simpanX() }, () => X.ans[l.pid][l.n]);
  if ($('#xhp')) { const b = $('#xhp'), tl = p.type === 'em' || p.type === 'ad', t = () => b.textContent = X.hp === 'b' ? (tl ? 'Lihat soal' : 'Lihat teks') : (tl ? 'Tulis' : 'Lihat soal'); t(); b.onclick = () => { X.hp = X.hp === 'b' ? 'a' : 'b'; const x = $('.xs', XE); x.classList.toggle('a', X.hp === 'a'); x.classList.toggle('b', X.hp === 'b'); t() } }
  if (seksiKini().s === 'ulang' || !dengarTipe(p.type)) return;
  if (X.fs === 'dengar') putarX(l.d ? l.pid : l.pid + '-' + l.n, () => { if (l.d) setTimeout(() => X && layarKini() === l && majuX(), 700); else { X.fs = 'jawab'; X.tq = TQ[p.type]; X._tq = l.pid + l.n; gambarX() } }); else if (!(X.tq > 0) || !X._tq || X._tq !== l.pid + l.n) { X.tq = TQ[p.type]; X._tq = l.pid + l.n }
}
/* kepingan kalimat: tekan atau seret */
function ikatBS(E, q, simpan, baca) {
  const ulangi = a => { simpan(a); E.innerHTML = bsHTML(q, a) }, kini = () => (baca() || q.kunci.map(() => null)).slice();
  const taruh = (k, j) => { const a = kini(), lama = a.indexOf(k); if (j == null) j = a.indexOf(null); if (j < 0) return; const isi = a[j]; if (lama >= 0) a[lama] = isi; a[j] = k; ulangi(a) };
  E.onclick = e => { const k = e.target.closest('.kep'), s = e.target.closest('.slot'); if (k && !k.disabled) taruh(+k.dataset.kep); else if (s) { const a = kini(); if (a[+s.dataset.slot] == null) return; a[+s.dataset.slot] = null; ulangi(a) } };
  E.ondragstart = e => { const k = e.target.closest('.kep'), s = e.target.closest('.slot'), v = k ? k.dataset.kep : s ? kini()[+s.dataset.slot] : null; if (v == null) return; e.dataTransfer.setData('text/plain', String(v)); e.dataTransfer.effectAllowed = 'move' };
  E.ondragover = e => { const s = e.target.closest('.slot'); $$('.slot.atas', E).forEach(x => x !== s && x.classList.remove('atas')); if (s) s.classList.add('atas'); e.preventDefault() };
  E.ondrop = e => { e.preventDefault(); const v = e.dataTransfer.getData('text/plain'); if (!/^\d+$/.test(v)) return; const s = e.target.closest('.slot'); if (s) taruh(+v, +s.dataset.slot); else { const a = kini(), j = a.indexOf(+v); if (j >= 0) { a[j] = null; ulangi(a) } } };
}
const terisi = l => { if (l.d) return true; const p = PART[l.pid].p, a = X.ans[l.pid] || {}; if (p.type === 'cw') return (X.only ? X.only[l.pid] : p.items.map((_, i) => i + 1)).every(n => !kosong(a[n])); if (!l.n) return !!X.teks[l.pid]; if (p.type === 'bs') return !!a[l.n] && !a[l.n].includes(null); return a[l.n] != null };
const jumlahKosong = () => LYR.reduce((s, l) => { if (l.d) return s; const p = PART[l.pid].p, a = X.ans[l.pid] || {}; return s + (p.type === 'cw' ? (X.only ? X.only[l.pid] : p.items.map((_, i) => i + 1)).filter(n => kosong(a[n])).length : terisi(l) ? 0 : 1) }, 0);
function ikatKaki() {
  const S = seksiKini(), l = layarKini();
  if ($('#xsb')) $('#xsb').onclick = () => { X.iL--; gambarX() }; if ($('#xlw')) $('#xlw').onclick = () => { xGen++; if (xAud) { xAud.onpause = null; xAud.pause() } if (l.d) majuX(); else { X.fs = 'jawab'; X.tq = TQ[PART[l.pid].p.type]; X._tq = l.pid + l.n; gambarX() } };
  if ($('#xfl')) $('#xfl').onchange = e => { const k = l.pid + '|' + (l.n || 0); if (e.target.checked) X.fl[k] = 1; else delete X.fl[k] };
  if ($('#xdf')) $('#xdf').onclick = () => { let no = 0; dialog('Daftar soal', `<div class="nomor">${LYR.map((q, i) => { const j = q.n ? 1 : (X.only ? X.only[q.pid].length : 10), a = no + 1; no += j; return `<button data-l="${i}" class="${terisi(q) ? 'isi3' : ''} ${i === X.iL ? 'cr' : ''}">${a}${j > 1 ? '–' + no : ''}${X.fl[q.pid + '|' + (q.n || 0)] ? ' ⚑' : ''}</button>` }).join('')}</div><p class="mute">Kotak gelap sudah dijawab. Bendera berarti ditandai untuk ditinjau.</p>`, 'Tutup', null, false); $('#mP').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; $('#modal').classList.remove('show'); X.iL = +b.dataset.l; gambarX() } };
  if ($('#xsd')) $('#xsd').onclick = async () => {
    if (X.iL < LYR.length - 1) return majuX(); if (S.s === 'listening') return majuX(); const p = PART[l.pid].p, tulis = p.type === 'em' || p.type === 'ad', k = tulis ? 0 : jumlahKosong();
    const pes = tulis ? `<p>Tulisan Anda ${NOKATA(X.teks[l.pid])} kata${p.type === 'ad' ? ' (minimal 100)' : ''}.</p>` : `<p>${k ? `Masih ada <b>${k} jawaban kosong</b>. Jawaban salah tidak mengurangi nilai, jadi lebih baik ditebak.` : 'Semua soal sudah terisi.'}</p>`;
    if (await dialog(X.jenis === 'ujian' ? 'Akhiri bagian ini?' : 'Kumpulkan jawaban?', pes + '<p>Setelah ini jawabannya tidak bisa diubah.</p>', 'Ya, selesai')) if (X) akhirTahap(false) };
}
/* perubahan jawaban */
XE.addEventListener('input', e => { const t = e.target, d = t.dataset; if (!X || !d) return; if (d.g) { t.value = t.value.replace(/[^a-zA-Z']/g, ''); X.ans[d.p][d.g] = t.value; if (t.value.length >= t.maxLength) { const a = $$('.rp input', XE), n = a[a.indexOf(t) + 1]; if (n) n.focus() } } else if (d.w) { X.teks[d.w] = t.value.slice(0, 9000); $('#kata').textContent = NOKATA(t.value) + ' kata' } });
XE.addEventListener('keydown', e => { const t = e.target; if (!t.dataset || !t.dataset.g) return; const a = $$('.rp input', XE), i = a.indexOf(t); if (e.key === 'Backspace' && !t.value && a[i - 1]) { e.preventDefault(); a[i - 1].focus() } else if ((e.key === 'Enter' || e.key === ' ') && a[i + 1]) { e.preventDefault(); a[i + 1].focus() } });
XE.addEventListener('change', e => { const d = e.target.dataset; if (!X || !d || !d.r) return; X.ans[d.p][d.r] = +e.target.value; $$('.op label', XE).forEach(l => l.classList.toggle('on', $('input', l).checked)); simpanX() });

/* ---------- akhir tahap, akhir bagian, penyimpanan ---------- */
const hitungBenar = parts => parts.reduce((a, pid) => { const H = nilaiPart(PART[pid].p, X.ans[pid]); for (const n in H) { a.n++; if (H[n].ok) a.b++ } return a }, { b: 0, n: 0 });
function akhirTahap(habis) {
  clearInterval(xTik); xGen++; if (xAud) { xAud.onpause = null; xAud.pause() } if (habis) X.habis = true; const S = seksiKini();
  if (X.jenis === 'ujian' && X.jl !== 'itp' && (S.s === 'reading' || S.s === 'listening') && X.iT === 0) { const h = hitungBenar(S.tahap[0].parts), j = h.b / h.n >= AMBANG_JALUR ? 'atas' : 'bawah'; X.jalur[S.s] = j; S.tahap[1] = { parts: idp(UJ(X.uj)[S.s][j === 'atas' ? 'upper' : 'lower']), dur: S.s === 'reading' ? DUR.r2 : 0 } }
  X.iL = 0; X.fs = ''; if (S.tahap[X.iT + 1]) { X.iT++; return antaraX() } selesaiSeksi();
}
async function selesaiSeksi() {
  if (X.iS < X.seksi.length - 1) { X.iS++; X.iT = 0; X.iL = 0; X.fs = ''; X.fase = 'intro'; X.hp = 'a'; simpanX(); introX(); return }
  const r = { id: X.id, ts: Date.now(), kind: X.jenis, durasi: Math.round(Object.values(X.pakai).reduce((a, b) => a + b, 0)), habis: !!X.habis, det: {}, jwb: {} };
  X.seksi.forEach(S => S.tahap.forEach(T => T.parts.forEach(pid => { const p = PART[pid].p; if (!p.items || p.type === 'lr' || p.type === 'iv') return; const H = nilaiPart(p, X.ans[pid]); r.det[pid] = {}; r.jwb[pid] = X.ans[pid] || {}; for (const n in H) if (!X.only || X.only[pid].includes(+n)) r.det[pid][n] = H[n].ok ? 1 : 0 })));
  const sm = Object.values(r.det).flatMap(Object.values), b = sm.filter(Boolean).length;
  if (X.jenis === 'ujian') { r.uj = X.uj; r.mode = X.mode; r.bag = {}; X.seksi.forEach(S => { const dur = Math.round(X.pakai[S.s] || 0);
    if (X.jl === 'itp') { const h = hitungBenar(S.tahap[0].parts); r.bag[S.s] = { raw: h.b, n: h.n, band: skorItp(S.s, h.b), dur } }
    else if (S.s === 'reading' || S.s === 'listening') { const h = hitungBenar(S.tahap.flatMap(t => t.parts)), t1 = hitungBenar(S.tahap[0].parts); r.bag[S.s] = { raw: h.b, n: h.n, t1: t1.b, n1: t1.n, jalur: X.jalur[S.s], band: skorRL(X.jalur[S.s], h.b, h.n), dur } }
    else if (S.s === 'writing') { const w = UJ(X.uj).writing; r.bag.writing = { bs: hitungBenar([w[0].id]).b, em: (X.teks[w[1].id] || '').slice(0, 9000), ad: (X.teks[w[2].id] || '').slice(0, 9000), dur } } else r.bag.speaking = { audio: X.bic.audio, dur } }) }
  else { r.n = sm.length; r.benar = b; r.skor = Math.round(b / sm.length * 1000) / 10; if (X.jenis === 'tes') { r.mod = X.mod; r.ke = tesModul(RES, X.mod).length + 1 } }
  if (X.jenis !== 'ulang') LS.del(jalanK()); tutupX(); const nilaiOto = AIA && r.kind === 'ujian' && bisaAI(r); if (nilaiOto) AIJ[r.id] = 'jalan'; const janji = catat(r); if (r.kind === 'ujian') hasilUjian(r); else hasilTes(r);
  const ok = await janji, s = $('#simpanS'); if (s) s.textContent = ok ? 'Hasil tersimpan di akun Anda.' : 'Hasil tersimpan sementara di perangkat ini dan dikirim ulang saat terhubung.';
  if (nilaiOto) { if (ok) jalanAI(r); else { AIJ[r.id] = 'Hasil belum tersimpan di server. Buka lagi aplikasi saat terhubung, lalu tekan Coba lagi.'; segarkan(r) } }
}

/* ---------- perekam suara ---------- */
const Rek = { m: null, s: null, c: [], ada: () => !!(navigator.mediaDevices && window.MediaRecorder),
  async mulai() { if (!this.ada()) throw new Error('tidak ada'); if (!this.s || !this.s.active) this.s = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); const t = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg'].find(x => MediaRecorder.isTypeSupported(x)); this.c = []; this.m = new MediaRecorder(this.s, { ...(t ? { mimeType: t } : {}), audioBitsPerSecond: 24000 }); this.m.ondataavailable = e => e.data.size && this.c.push(e.data); this.m.start(1000) },
  selesai() { return new Promise(r => { if (!this.m || this.m.state === 'inactive') return r(null); this.m.onstop = () => r(new Blob(this.c, { type: this.m.mimeType || 'audio/webm' })); this.m.stop() }) },
  lepas() { if (this.s) this.s.getTracks().forEach(t => t.stop()); this.s = null }, batal() { try { if (this.m && this.m.state !== 'inactive') this.m.stop() } catch (e) { } this.lepas() } };
const keB64 = b => new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(b) });
function kirimRekaman(id, bagian, b) { const p = (async () => { const b64 = await keB64(b); for (let k = 0; k < 3; k++) { try { if ((await panggil('saveAudio', { rid: id, bagian, mime: b.type, b64 })).ok) return true } catch (e) { } await new Promise(r => setTimeout(r, 1500 * (k + 1))) } return false })(); (KIRIM[id] = KIRIM[id] || []).push(p); return p }
/* nada pendek tanda mulai bicara */
function nada() { try { const c = nada.c = nada.c || new (window.AudioContext || window.webkitAudioContext)(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.12, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .22); o.connect(g).connect(c.destination); o.start(); o.stop(c.currentTime + .24) } catch (e) { } return new Promise(r => setTimeout(r, 260)) }

/* ---------- speaking: ulangi kalimat dan wawancara. Dipakai simulasi (E = layar ujian) dan tugas modul (E = halaman) ---------- */
/* o: { E, parts, id, hidup(), siap(k), lewati } → mengembalikan daftar rekaman yang tersimpan */
async function sesiBicara(o) {
  const daftar = []; let mic = false; const H = o.hidup; try { await Rek.mulai(); await Rek.selesai(); mic = true } catch (e) { }
  const lay = d => { if (!H()) return; o.E.innerHTML = `<div class="peng">${d.p.type === 'lr' ? `<p class="ins">${esc(d.p.konteks)}</p>` : `<p class="ins">${esc(d.p.konteks)}</p>`}${pikto(d.p.type, d.st === 'dengar')}<b class="stt">${d.st === 'dengar' ? 'Dengarkan' : d.p.type === 'lr' ? 'Ulangi kalimatnya sekarang' : 'Jawab sekarang'}</b><span class="mute2">${d.ket}</span><div class="bar ${d.st}"><i></i></div><span class="rek ${d.st === 'rekam' && mic ? '' : 'mati'}">${d.st === 'rekam' ? (mic ? 'Merekam' : 'Tanpa rekaman (mikrofon tidak tersedia)') : 'Belum merekam'}</span><span class="hit" id="hitB"></span>${d.st === 'rekam' ? '<button class="xb" id="sudahB">Selesai menjawab</button>' : ''}</div>` };
  const putar = id => new Promise(async r => { try { const a = await putarDari(id, 0); a.volume = LS.get('tf-vol') ?? 1; const j = setInterval(() => { if (!H()) { clearInterval(j); a.pause(); r() } }, 300); a.addEventListener('selesai', () => { clearInterval(j); r() }, { once: true }) } catch (e) { if (H()) await dialog('Putar rekaman', '<p>Peramban menahan suara. Tekan tombol di bawah untuk melanjutkan.</p>', 'Lanjutkan', null, false); try { const a = await putarDari(id, 0); a.addEventListener('selesai', r, { once: true }) } catch (x) { r() } } });
  const tunggu = det => new Promise(r => { const t0 = Date.now(), b = $('.bar i', o.E); const usai = () => { clearInterval(j); r() }; const j = setInterval(() => { if (!H()) return usai(); const s = (Date.now() - t0) / 1000, h = $('#hitB'); if (h) h.textContent = fmt(det - s); if (b) b.style.width = Math.min(100, s / det * 100) + '%'; if (s >= det) usai() }, 100); const s = $('#sudahB'); if (s) s.onclick = usai });
  for (const p of o.parts) {
    if (p.buka) { lay({ p, st: 'dengar', ket: 'Pembukaan wawancara' }); await putar(p.id + '-0'); if (!H()) return null }
    for (let i = 0; i < p.items.length; i++) {
      const nm = (p.type === 'lr' ? 'Kalimat ' : 'Pertanyaan ') + (i + 1), ket = nm + ' dari ' + p.items.length; if (o.maju) o.maju(ket);
      lay({ p, st: 'dengar', ket }); await putar(p.id + '-' + (i + 1)); if (!H()) return null; await nada(); if (!H()) return null;
      if (mic) try { await Rek.mulai() } catch (e) { mic = false } lay({ p, st: 'rekam', ket }); await tunggu(p.type === 'lr' ? p.dtk[i] : 45); if (!H()) return null;
      if (mic) { const b = await Rek.selesai(); if (b && b.size > 400) { daftar.push(nm); o.simpan ? o.simpan(nm, b) : kirimRekaman(o.id, nm, b) } }
    }
  } Rek.lepas(); return daftar;
}
async function bicaraX() {
  const id0 = X.id, t0 = Date.now(), parts = tahapKini().parts.map(i => PART[i].p); XE.innerHTML = kepalaX('') + '<div class="xm satu"><div class="xi" id="bicB"></div></div><div></div>'; ikatKepala();
  const a = await sesiBicara({ E: $('#bicB'), parts, id: id0, hidup: () => X && X.id === id0 && !!$('#bicB'), maju: k => { const e = $('#xpos'); if (e) e.textContent = 'Speaking · ' + k } }); if (!a || !X || X.id !== id0) return;
  X.bic.audio = a; X.pakai.speaking = (Date.now() - t0) / 1000; selesaiSeksi();
}
