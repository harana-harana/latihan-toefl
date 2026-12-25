/* Materi lengkap ITP (pola satu per satu), latihan per bagian, dan daftar hafalan */
const MTK = Object.keys(MATERI), HMT = { xs: 'S', xl: 'L', xr: 'R' }, jmlMateri = MTK.reduce((a, k) => a + MATERI[k].d.length, 0), simulasiU = () => UJIAN.filter(u => !u.latihan);
/* tiap soal latihan didaftarkan supaya yang salah masuk ke Soal Ulang */
MTK.forEach(k => MATERI[k].d.forEach((d, i) => {
  const id = k + String(i + 1).padStart(2, '0'), lb = 'Materi ' + MATERI[k].nama + ' ' + (i + 1), sm = [d.c, ...d.q], satu = d.script || d.teks; d.ref = [];
  if (satu) { daftarPart({ id, type: d.teks ? 'rp' : 'pb', t: d.t, script: d.script, paras: d.teks, items: sm }, k, lb, 'itp'); OFF[id] = -1; sm.forEach((_, j) => d.ref.push([id, j + 1])) }
  else sm.forEach((q, j) => { const pid = id + 'cab'[j]; daftarPart({ id: pid, type: q.s ? 'we' : q.say ? 'pa' : 'st', t: d.t, items: [q] }, k, lb, 'itp'); OFF[pid] = j ? j - 1 : 0; d.ref.push([pid, 1]) });
}));
const tabMateri = kini => `<div class="tabs" id="tbM">${[['', 'Rute modul'], ...MTK.map(k => [k, `${MATERI[k].nama} (${MATERI[k].d.length} pola)`]), ['hafal', 'Daftar hafalan']].map(([k, n]) => `<button data-tm="${k}" class="${k === kini ? 'on' : ''}">${n}</button>`).join('')}</div>`;
const ikatTabM = () => $$('[data-tm]', app).forEach(b => b.onclick = () => b.dataset.tm ? ke('materi', b.dataset.tm) : ke('modul'));

function halMateri(k, i) {
  if (!ITP()) return ke('modul'); if (k === 'hafal') return halHafal(i); if (i != null) return satuPola(k, i); const M = MATERI[k], S = langkahSelesai(RES, k), n = M.d.length, ln = M.d.findIndex((_, j) => !S.has(j)); let o = 0;
  app.innerHTML = tabMateri(k) + judulHal('Materi ' + M.nama, `${n} pola, dari dasar. Tiap pola berisi penjelasan, contoh soal yang dibedah, dan latihan.`, `<button class="btn p" id="ltM">${ln < 0 ? 'Ulangi dari pola 1' : S.size ? 'Lanjut pola ' + (ln + 1) : 'Mulai pola 1'}</button>`) + `<p class="baris"><span class="pbar" style="flex:1;max-width:420px"><i style="width:${S.size / n * 100}%"></i></span><b>${S.size} dari ${n} selesai</b></p>` + M.grup.map(([g, m]) => { const a = o; o += m; return `<h3 class="jd">${g}</h3><div class="pola">${M.d.slice(a, o).map((d, j) => `<button data-p="${a + j}" class="${S.has(a + j) ? 'sd' : ''}"><i>${S.has(a + j) ? '✓' : a + j + 1}</i><span>${d.t}</span></button>`).join('')}</div>` }).join('');
  ikatTabM(); $('#ltM').onclick = () => ke('materi', k, Math.max(0, ln)); $$('[data-p]', app).forEach(b => b.onclick = () => ke('materi', k, +b.dataset.p));
}
/* satu soal di dalam materi */
const soalPola = (q, tp) => tp === 'pa' ? esc(q.tanya) : q.q;
function satuPola(k, i) {
  const M = MATERI[k], d = M.d[i], S = langkahSelesai(RES, k), jw = d.q.map(() => null); let a = 0; const grup = (M.grup.find(([, m]) => (a += m) > i) || [''])[0], sm = [d.c, ...d.q];
  const kotak = (q, j) => { const [pid] = d.ref[j], tp = PART[pid].p.type, dgr = tp === 'pa'; return `<div class="cekq" data-j="${j}">${dgr ? `<p><button class="btn sm" data-dgr="${pid}-1">Putar dialog</button></p>` : ''}<p><b>${soalPola(q, tp)}</b></p><div class="pilih">${q.o.map((t, x) => `<button data-o="${x}">${'ABCD'[x]}. ${t}</button>`).join('')}</div><div class="hslP"></div></div>` };
  app.innerHTML = `<p><button class="lnk" id="bkM">Semua pola ${M.nama}</button></p>` + judulHal(`<span class="gate">${HMT[k]}${i + 1}</span> ${d.t}`, grup) + `<article class="isi polaI">${d.h.replace(/<table class="tb">/g, '<div class="tw"><table class="tb">').replace(/<\/table>/g, '</table></div>')}
  ${d.teks ? `<section class="panel"><h4>Bacaan</h4>${d.teks.map(t => `<p>${t}</p>`).join('')}</section>` : ''}${d.script ? `<section class="panel"><h4>Rekaman</h4><p class="mute">Baca dulu pilihan jawabannya, lalu putar.</p><button class="btn p" data-dgr="${d.ref[0][0]}">Putar rekaman</button><details class="lipat" style="margin-top:14px"><summary>Naskah rekaman</summary><div class="skrip">${skripHTML(PART[d.ref[0][0]].p)}</div></details></section>` : ''}
  <section class="cek"><h4>Contoh soal</h4>${kotak(d.c, 0)}<p><button class="btn" id="cara">Lihat cara menjawab</button></p></section>
  <section class="cek"><h4>Latihan</h4>${d.q.map((q, j) => kotak(q, j + 1)).join('')}</section>
  <div class="nav2" style="justify-content:space-between">${i ? '<button class="btn" id="pvM">Sebelumnya</button>' : '<span></span>'}<button class="btn p" id="nxM">${S.has(i) ? (i < M.d.length - 1 ? 'Pola berikutnya' : 'Ke daftar pola') : 'Selesai, lanjut'}</button></div></article>`;
  const E = $('.polaI'), buka = (j, pil) => { const q = sm[j], b = $(`.cekq[data-j="${j}"]`, E), ok = pil === q.a, tp = PART[d.ref[j][0]].p.type; $$('[data-o]', b).forEach((x, n) => { x.disabled = true; if (n === q.a) x.classList.add('bn'); else if (n === pil) x.classList.add('sl') }); $('.hslP', b).innerHTML = `<div class="bhs" role="status">${tp === 'pa' ? `<p>${q.say.slice(0, -1).map(([v, t]) => `<span class="dlg"><b>${v[1] === 'f' ? 'W' : 'M'}:</b> ${esc(t)}</span>`).join('')}</p>` : ''}${pil == null ? '' : `<b>${ok ? 'Benar.' : 'Belum tepat.'}</b> `}${q.x}</div>`; return ok };
  E.onclick = e => { const t = e.target.closest('button'); if (!t || t.disabled) return; if (t.dataset.dgr) { hentiSuara(); putarDari(t.dataset.dgr, 0).catch(() => t.textContent = 'Rekaman gagal dimuat, coba lagi'); return } if (t.dataset.o != null) { const kq = t.closest('.cekq'), j = +kq.dataset.j; if ($('.err', kq)) $('.err', kq).remove(); const ok = buka(j, +t.dataset.o); if (j) jw[j - 1] = ok ? 1 : 0; else $('#cara').hidden = true } };
  $('#cara').onclick = e => { buka(0, null); e.target.hidden = true }; $('#bkM').onclick = () => ke('materi', k); if ($('#pvM')) $('#pvM').onclick = () => ke('materi', k, i - 1);
  $('#nxM').onclick = () => { const ks = jw.findIndex(x => x == null); if (ks >= 0 && !S.has(i)) { const q = $(`.cekq[data-j="${ks + 1}"]`, E); q.scrollIntoView({ block: 'center' }); if (!$('.err', q)) q.insertAdjacentHTML('beforeend', '<p class="err" role="status">Jawab dulu soal ini sebelum lanjut.</p>'); return }
    if (!S.has(i) || jw.some(x => x != null)) { const det = {}; jw.forEach((x, j) => { if (x != null) { const [pid, n] = d.ref[j + 1]; (det[pid] = det[pid] || {})[n] = x } }); catat({ kind: 'langkah', mod: k, step: i, cek: jw.filter(Boolean).length, det }) } i < M.d.length - 1 ? ke('materi', k, i + 1) : ke('materi', k) };
}

/* ---------- daftar hafalan ---------- */
function halHafal(id) {
  const D = DAFTAR.find(d => d.id === id) || DAFTAR[0], K = D.h.split('|'), B = D.b.split('\n').map(b => b.split('|')); let cari = '', tutup = false;
  app.innerHTML = tabMateri('hafal') + judulHal('Daftar hafalan', 'Untuk menguji diri, tekan Tutup jawaban, lalu tekan satu baris untuk membukanya.') + `<p class="baris">${DAFTAR.map(d => `<button class="btn sm ${d === D ? 'p' : ''}" data-df="${d.id}">${d.t} (${d.b.split('\n').length})</button>`).join('')}</p><section class="panel"><div class="ph"><div><h3>${D.t}</h3><p class="mute" style="margin:4px 0 0">${D.k}</p></div><div class="baris"><input type="search" name="cari-kata" autocomplete="off" class="isian" id="cr" style="max-width:190px" placeholder="Cari" aria-label="Cari"><button class="btn" id="ttp">Tutup jawaban</button></div></div><div class="tw"><table class="tbl hfl" id="hf"><thead><tr>${K.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody></tbody></table></div></section>`;
  const isi = () => { $('#hf tbody').innerHTML = B.filter(b => b.join(' ').toLowerCase().includes(cari)).map(b => `<tr>${b.map((x, i) => `<td>${i ? `<span>${esc(x)}</span>` : `<b>${esc(x)}</b>`}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${K.length}">Tidak ditemukan.</td></tr>`; $('#hf').classList.toggle('ttp', tutup) };
  isi(); ikatTabM(); $$('[data-df]', app).forEach(b => b.onclick = () => ke('materi', 'hafal', b.dataset.df)); $('#cr').oninput = e => { cari = e.target.value.toLowerCase().trim(); isi() }; $('#ttp').onclick = e => { tutup = !tutup; e.target.textContent = tutup ? 'Buka jawaban' : 'Tutup jawaban'; isi() }; $('#hf').onclick = e => { const r = e.target.closest('tbody tr'); if (r) r.classList.toggle('bk') };
}

/* ---------- latihan per bagian: jumlah soal dan waktunya sama dengan ujian ---------- */
function latihanHTML() {
  const L = UJIAN.filter(u => u.latihan); if (!L.length) return '';
  return `<h3 class="jd">Latihan per bagian</h3><p class="mute">Jumlah soal dan waktunya sama dengan ujian. Soalnya tidak dipakai di simulasi, jadi simulasi tetap menjadi ukuran yang jujur.</p><div class="dua2 tigaL">${SKK.map(s => `<section class="panel" style="border-top:5px solid ${SKV[s]}"><h3>${SK[s]}</h3><p class="mute">${N_ITP[s]} soal, ${{ listening: 'sekitar 35', structure: '25', reading: '55' }[s]} menit</p>${L.filter(u => u.latihan === s).map(u => { const R = ujianDari(RES).filter(r => r.uj === u.id), b = R.map(r => r.bag[s].band), a = R[R.length - 1]; return `<div class="ltB"><b>${u.nama.replace('Latihan ' + SK[s], 'Set')}</b><span>${R.length ? `Skor terakhir <b>${b[b.length - 1]}</b>${R.length > 1 ? `, terbaik ${Math.max(...b)}, ${R.length}× dikerjakan` : ''}` : 'Belum dikerjakan'}</span><span class="baris"><button class="btn sm ${R.length ? '' : 'p'}" data-u="${u.id}" data-md="${s}">${R.length ? 'Ulangi' : 'Mulai'}</button>${a ? `<button class="btn sm" data-r="${a.id}">Hasil</button>` : ''}</span></div>` }).join('')}</section>`).join('')}</div>`;
}
const materiSelesai = R => MTK.reduce((a, k) => a + langkahSelesai(R, k).size, 0);
pilihJalur('ibt');
