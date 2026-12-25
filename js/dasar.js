/* Fungsi dasar: teks, tanggal, pengolahan soal, penilaian, skor 1–6, grafik, unduhan */
const $ = (s, el) => (el || document).querySelector(s), $$ = (s, el) => [...(el || document).querySelectorAll(s)];
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LS = { get(k) { try { return JSON.parse(localStorage.getItem(k)) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true } catch (e) { return false } }, del(k) { try { localStorage.removeItem(k) } catch (e) { } } };
const rid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
const num = (x, d = 1) => x == null || isNaN(x) ? '–' : String(Math.round(x * 10 ** d) / 10 ** d).replace('.', ',');
const bnd = x => x == null || isNaN(x) ? '–' : x >= 10 ? String(Math.round(x)) : Number(x).toFixed(1);   // skor iBT 1–6 satu desimal, skor ITP bulat
const fmt = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), d = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : String(m)) + ':' + String(d).padStart(2, '0') };
const jam = t => { const h = Math.floor(t / 3600), m = Math.round(t % 3600 / 60); return h ? `${h} j ${m} m` : `${m} m` };
const tgl = t => new Date(t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
const tglJam = t => new Date(t).toLocaleString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
let JLR = 'ibt', SKK = ['reading', 'listening', 'writing', 'speaking'];   // jalur aktif (ibt/itp) dan bagian ujiannya
const SK = { reading: 'Reading', listening: 'Listening', writing: 'Writing', speaking: 'Speaking', structure: 'Structure' }, SKV = { listening: 'var(--l)', reading: 'var(--r)', writing: 'var(--w)', structure: 'var(--w)', speaking: 'var(--s)', umum: 'var(--mute)' };
const TIPE = { cw: 'Complete the Words', dl: 'Read in Daily Life', ap: 'Read an Academic Passage', cr: 'Listen and Choose a Response', cv: 'Listen to a Conversation', an: 'Listen to an Announcement', tk: 'Listen to an Academic Talk', bs: 'Build a Sentence', em: 'Write an Email', ad: 'Write for an Academic Discussion', lr: 'Listen and Repeat', iv: 'Take an Interview', mc: 'Soal pengetahuan', pa: 'Part A: dialog pendek', pb: 'Part B: percakapan', pc: 'Part C: kuliah', st: 'Structure', we: 'Written Expression', rp: 'Reading Comprehension' };
const SKTIPE = { cw: 'reading', dl: 'reading', ap: 'reading', cr: 'listening', cv: 'listening', an: 'listening', tk: 'listening', bs: 'writing', em: 'writing', ad: 'writing', lr: 'speaking', iv: 'speaking', pa: 'listening', pb: 'listening', pc: 'listening', st: 'structure', we: 'structure', rp: 'reading' };
const rata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
const SEMUA_M = MODUL, SEMUA_U = UJIAN, MOD = id => SEMUA_M.find(m => m.id === id), UJ = id => SEMUA_U.find(u => u.id === id);
const SBX = !!(window.claude && window.claude.use);   // pratinjau di Claude: cetak & service worker tidak tersedia

/* ---------- mengolah data soal: acak tetap, kata rumpang, kepingan kalimat ---------- */
const acakTetap = (a, kunci) => { let h = 2166136261; for (const c of kunci) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; const j = Math.floor(h / 4294967296 * (i + 1)); [r[i], r[j]] = [r[j], r[i]] } return r };
const acakPilihan = (q, kunci) => { const p = acakTetap(q.o.map((_, i) => i), kunci); q.o = p.map(i => q.o[i]); q.a = p.indexOf(0) };
const grs = h => h.replace(/([a-zA-Z>])(_+)/g, '$1<span class="us">$2</span>');   // garis rumpang diberi jarak supaya jumlah hurufnya terlihat
const rapikanKal = s => s.replace(/\s+([.,?!])/g, '$1').replace(/\s+/g, ' ').trim();
function siapkan(p) {
  if (p.script) { p.t = p.t.replace(/^(Percakapan|Kuliah|Siniar|Pengumuman|Penjelasan): /, ''); p.t = p.t[0].toUpperCase() + p.t.slice(1) }
  if (p.type === 'cw') { p.tok = []; let n = 0, k = 0; p.teks.replace(/\[([^\]|]+)\|([^\]]*)\]/g, (m, w, x, i) => { p.tok.push(p.teks.slice(k, i)); k = i + m.length; const v = w.split('/'), pre = v[0].slice(0, Math.floor(v[0].length / 2)); p.tok.push({ n: ++n, kata: v[0], pre, sisa: v[0].slice(pre.length), alt: v.map(z => z.slice(pre.length).toLowerCase()), x }); return m }); p.tok.push(p.teks.slice(k)); p.items = p.tok.filter(t => t.n) }
  else if (p.type === 'bs') p.items.forEach((q, i) => { q.seg = q.s.split('|').map(t => t[0] === '=' ? { t: t.slice(1), f: 1 } : { t }); q.kunci = q.seg.filter(t => !t.f).map(t => t.t); q.kep = acakTetap(q.kunci.concat(q.ekstra ? [q.ekstra] : []), p.id + i); if (q.kep.slice(0, q.kunci.length).join('|') === q.kunci.join('|')) q.kep.reverse(); q.utuh = rapikanKal(q.seg.map(t => t.t).join(' ')) });
  else if (p.type === 'we') p.items.forEach(q => { q.o = []; q.q = q.s.replace(/\[([^\]]+)\]/g, (m, w) => { q.o.push(w); return `<span class="we"><u>${w}</u><i>${'ABCD'[q.o.length - 1]}</i></span>` }); q.x = (q.betul.startsWith('tanpa') ? `Bagian itu dibuang. ` : `Seharusnya <b>${q.betul}</b>. `) + q.x });
  else if (p.items) p.items.forEach((q, i) => q.o && acakPilihan(q, p.id + '-' + i));
  return p;
}
const PART = {};   // id bagian → { p, src, skill, label }
const daftarPart = (p, src, label, jl = 'ibt') => { PART[p.id] = { p: siapkan(p), src, skill: p.skill || SKTIPE[p.type], label, jl } };
MODUL.forEach(m => { m.steps.forEach((s, i) => s.cek.forEach((c, j) => acakPilihan(c, m.id + i + j))); m.test.parts.forEach(p => daftarPart(p, m.id, 'Tes Modul ' + m.n, m.jalur)); if (m.tugas) daftarPart(m.tugas.p, m.id, 'Tugas Modul ' + m.n) });
/* nomor awal tiap bagian di dalam tes atau tahapnya, supaya nomor di pembahasan sama dengan nomor saat mengerjakan */
const OFF = {}; const nomori = a => a.reduce((n, p) => { OFF[p.id] = n; return n + (p.items ? p.items.length : 1) }, 0);
MODUL.forEach(m => nomori(m.test.parts));
/* satu paket ujian: daftarkan bagiannya, lalu hitung nomor awalnya */
function daftarUjian(u) {
  const jl = u.jalur || 'ibt', kel = jl === 'itp' ? SKK_ITP.map(s => u[s] || []) : ['reading', 'listening'].flatMap(s => Object.values(u[s] || {}));
  kel.forEach(a => { a.forEach(p => daftarPart(p, u.id, u.nama, jl)); nomori(a) }); if (jl === 'ibt') (u.writing || []).concat(u.speaking || []).forEach(p => { daftarPart(p, u.id, u.nama); OFF[p.id] = 0 }); u.siap = 1;
}
const SKK_ITP = ['listening', 'structure', 'reading']; UJIAN.forEach(u => u.muat || daftarUjian(u));
/* paket bertanda muat diambil dari data/<id>.js saat dibutuhkan, supaya situs tetap ringan walau paketnya banyak */
window.ujian = UJ; const MUAT = {};
const muatPaket = ids => Promise.all([...new Set(ids)].map(id => { const u = UJ(id); if (!u || u.siap) return; return MUAT[id] = MUAT[id] || new Promise((r, j) => { const s = document.createElement('script'); s.src = 'data/' + id + '.js'; s.onload = () => { daftarUjian(u); r() }; s.onerror = () => { delete MUAT[id]; s.remove(); j(new Error('paket ' + id)) }; document.head.append(s) }) }));
const muatPaketHasil = R => muatPaket(R.filter(r => r.uj).map(r => r.uj)).catch(() => { });
const jmlSoal = p => p.items ? p.items.length : 1, soalMod = m => m.test.parts.reduce((a, p) => a + jmlSoal(p), 0);
const labelPart = pid => { const P = PART[pid]; return MATERI[P.src] ? P.label + ': ' + P.p.t : P.label + ' · ' + (P.p.type === 'mc' ? P.p.t : TIPE[P.p.type]) + (['cw', 'dl', 'ap', 'cv', 'an', 'tk', 'pb', 'pc', 'rp'].includes(P.p.type) ? ': ' + P.p.t : '') };

/* ---------- penilaian ---------- */
const kosong = v => v == null || v === '' || (Array.isArray(v) && !v.some(x => x != null));
const susun = (q, a) => { let i = 0; return rapikanKal(q.seg.map(t => { if (t.f) return t.t; const k = (a || [])[i++]; return k == null ? '____' : q.kep[k] }).join(' ')) };
/* hasil satu bagian: { nomor: {ok, jwb, kunci, x, q, kind} } */
function nilaiPart(p, ans) {
  const R = {}; ans = ans || {};
  p.items.forEach((q, i) => {
    const n = i + 1, a = ans[n];
    if (p.type === 'cw') { const t = String(a || '').trim().toLowerCase(); R[n] = { ok: q.alt.includes(t), jwb: t ? q.pre + t : '', kunci: q.kata, x: q.x, kind: TIPE.cw, q: konteksKata(p, n) } }
    else if (p.type === 'bs') { const s = (a || []).map(k => k == null ? null : q.kep[k]), ok = s.length === q.kunci.length && !s.includes(null) && (s.join('|') === q.kunci.join('|') || q.alt.includes(susun(q, a))); R[n] = { ok, jwb: kosong(a) ? '' : susun(q, a), kunci: q.utuh, x: q.x, kind: q.kind, q: esc(q.ctx) } }
    else R[n] = { ok: a === q.a, jwb: a == null ? '' : (p.type === 'we' ? 'ABCD'[a] + ', ' : '') + q.o[a], kunci: (p.type === 'we' ? 'ABCD'[q.a] + ', ' : '') + q.o[q.a], x: q.x, kind: q.kind, q: p.type === 'pa' ? q.say.slice(0, -1).map(([v, t]) => `<span class="dlg"><b>${v[1] === 'f' ? 'W' : 'M'}:</b> ${esc(t)}</span>`).join('') + esc(q.tanya) : q.q || (q.say ? '“' + esc(q.say[0][1]) + '”' : '') };
  }); return R;
}
const konteksKata = (p, n) => { const i = p.tok.findIndex(t => t.n === n), w = p.tok.map(t => t.n ? (t.n === n ? '<b>' + esc(t.pre) + '<span class="us">' + '_'.repeat(t.sisa.length) + '</span></b>' : esc(t.kata)) : esc(t)), a = p.tok.slice(0, i).map((t, k) => w[k]).join(''), b = w.slice(i + 1).join(''); return '… ' + a.split(' ').slice(-7).join(' ') + w[i] + b.split(' ').slice(0, 6).join(' ') + ' …' };
/* Perkiraan skor 1–6. ETS tidak menerbitkan tabel konversi jumlah benar; ambang di bawah adalah perkiraan latihan. */
const AMBANG_JALUR = .6;
const TBR = { atas: [[.94, 6], [.87, 5.5], [.77, 5], [.67, 4.5], [.55, 4], [0, 3.5]], bawah: [[.68, 4], [.6, 3.5], [.48, 3], [.36, 2.5], [.25, 2], [.14, 1.5], [0, 1]] };
const TBW = [[19, 6], [18, 5.5], [16, 5], [14.5, 4.5], [13, 4], [11, 3.5], [9, 3], [7, 2.5], [5, 2], [3, 1.5], [0, 1]], TBS = [[52, 6], [48, 5.5], [44, 5], [40, 4.5], [35, 4], [30, 3.5], [25, 3], [20, 2.5], [14, 2], [8, 1.5], [0, 1]];
const cariT = (T, v) => T.find(([m]) => v >= m - 1e-9)[1], skorRL = (jalur, benar, n) => cariT(TBR[jalur], benar / n);
const bulat = x => Math.floor(x * 2 + .5 + 1e-9) / 2;
const PADAN = { 6: '114–120', 5.5: '107–113', 5: '95–106', 4.5: '86–94', 4: '72–85', 3.5: '58–71', 3: '44–57', 2.5: '34–43', 2: '24–33', 1.5: '12–23', 1: '0–11' }, CEFR = { 6: 'C2', 5.5: 'C1', 5: 'C1', 4.5: 'B2', 4: 'B2', 3.5: 'B1', 3: 'B1', 2.5: 'A2', 2: 'A2', 1.5: 'A1', 1: 'A1' }; let TARGET = [3.5, 4, 4.5, 5, 5.5, 6];
/* rubrik 0–5, disarikan dari panduan penilaian ETS */
const RUB = {
  em: ['Kosong, di luar topik, atau menyalin soal', 'Hampir tanpa isi, kesalahan serius', 'Rincian sangat terbatas, banyak kesalahan', 'Tugas terpenuhi, rincian hanya sebagian', 'Jelas, rincian memadai, sedikit kesalahan', 'Tujuan tercapai penuh, rinci, sopan, beragam'],
  ad: ['Kosong, di luar topik, atau menyalin soal', 'Gagasan nyaris tidak utuh', 'Kurang berkembang, sulit diikuti', 'Cukup relevan, penjelasan belum lengkap', 'Relevan, berkembang, mudah diikuti', 'Sangat jelas, contoh kuat, hampir tanpa salah'],
  lr: ['Tidak ada atau tidak dapat dipahami', 'Hanya beberapa kata', 'Bagian besar hilang', 'Sebagian besar ada, makna bergeser', 'Makna utuh, satu dua kata kecil berubah', 'Persis dan sangat jelas'],
  iv: ['Tidak ada jawaban', 'Kata-kata lepas', 'Isi sedikit, sulit dipahami', 'Terjawab, penjabaran terbatas, banyak jeda', 'Jelas, sesekali berhenti', 'Lancar, terurai baik, bahasa beragam'] };
const lengkap = (a, n) => Array.isArray(a) && a.length === n && a.every(x => x != null && x !== '');
/* nilai { em, ad, lr:[7], iv:[4] } + hasil ujian r → skor bagian */
const bandW = (n, r) => n && n.em != null && n.ad != null && r.bag.writing ? cariT(TBW, r.bag.writing.bs + +n.em + +n.ad) : null;
const bandS = n => n && lengkap(n.lr, 7) && lengkap(n.iv, 4) ? cariT(TBS, n.lr.concat(n.iv).reduce((a, b) => a + +b, 0)) : null;
const rtTugas = n => { if (!n) return null; const v = [n.em, n.ad].concat(n.lr || [], n.iv || []).filter(x => x != null && x !== ''); return v.length ? rata(v.map(Number)) : null };
const NOKATA = s => (String(s || '').trim().match(/\S+/g) || []).length;

/* ---------- dialog ---------- */
function dialog(t, isi, ya, fn, tidak) { const m = $('#modal'); $('#mT').textContent = t; $('#mP').innerHTML = isi; const y = $('#mYes'), n = $('#mNo'); y.textContent = ya || 'Ya'; n.textContent = tidak || 'Kembali'; n.hidden = tidak === false; m.classList.add('show'); y.focus(); return new Promise(r => { n.onclick = () => { m.classList.remove('show'); r(false) }; y.onclick = () => { if (fn && fn() === false) return; m.classList.remove('show'); r(true) } }) }
addEventListener('keydown', e => { if (e.key === 'Escape' && $('#modal').classList.contains('show') && !$('#mNo').hidden) $('#mNo').click() });

/* ---------- petunjuk grafik ---------- */
const tipEl = $('#tip');
function tipOn(e) { const t = e.target.closest && e.target.closest('[data-tip]'); if (!t) { tipEl.hidden = true; return } tipEl.textContent = t.dataset.tip; tipEl.hidden = false; const b = t.getBoundingClientRect(), w = tipEl.offsetWidth, h = tipEl.offsetHeight; tipEl.style.left = Math.max(6, Math.min(innerWidth - w - 6, b.left + b.width / 2 - w / 2)) + 'px'; tipEl.style.top = (b.top - h - 8 < 4 ? b.bottom + 8 : b.top - h - 8) + 'px' }
addEventListener('pointerover', tipOn); addEventListener('focusin', tipOn); addEventListener('focusout', () => tipEl.hidden = true); addEventListener('scroll', () => tipEl.hidden = true, true);

/* ---------- grafik (SVG, digambar selebar wadahnya) ---------- */
const GRF = []; const ro = new ResizeObserver(es => es.forEach(e => { const f = e.target._gambar; if (f && Math.abs((e.target._w || 0) - e.contentRect.width) > 4) { e.target._w = e.contentRect.width; f(e.target) } }));
function pasangGrafik(el, f) { el._gambar = f; el._w = el.clientWidth; f(el); ro.observe(el) }
/* garis: { x:[label], s:[{n,c,v:[..|null]}], min,max,step, target, fmt } */
function grGaris(el, o) {
  const W = el.clientWidth || 600, H = 290, l = 40, r = 16, t = 16, b = 34, n = o.x.length, X = i => n < 2 ? (l + W - r) / 2 : l + 14 + (W - l - r - 28) * i / (n - 1), Y = v => t + (H - t - b) * (1 - (v - o.min) / (o.max - o.min)), F = o.fmt || num;
  let g = '';
  for (let v = o.min; v <= o.max + 1e-9; v += o.step) g += `<line x1="${l}" x2="${W - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--grid)"/><text x="${l - 8}" y="${Y(v) + 5}" text-anchor="end">${v}</text>`;
  if (o.target) g += `<line x1="${l}" x2="${W - r}" y1="${Y(o.target)}" y2="${Y(o.target)}" stroke="var(--red)" stroke-width="1.5" stroke-dasharray="6 5"/>`;
  const geser = (k, i) => { const v = o.s[k].v[i], sama = o.s.map((s, j) => s.v[i] === v ? j : -1).filter(j => j >= 0); return sama.length < 2 ? 0 : (sama.indexOf(k) - (sama.length - 1) / 2) * 7 };   // nilai kembar digeser sedikit agar semua garis terlihat
  const st = Math.ceil(n / Math.max(2, Math.floor((W - 60) / 78))); o.x.forEach((c, i) => { if (i % st === 0) g += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${esc(c)}</text>` });
  o.s.forEach((s, k) => { let d = '', on = false; s.v.forEach((v, i) => { if (v == null) { return } d += (on ? 'L' : 'M') + X(i) + ' ' + (Y(v) + geser(k, i)); on = true }); g += `<path d="${d}" fill="none" stroke="${s.c}" stroke-width="${s.tebal || 2}" stroke-linejoin="round"/>`; s.v.forEach((v, i) => { if (v != null) g += `<circle cx="${X(i)}" cy="${Y(v) + geser(k, i)}" r="5" fill="${s.c}" stroke="var(--card)" stroke-width="2"/><circle cx="${X(i)}" cy="${Y(v) + geser(k, i)}" r="${o.s.length > 1 ? 9 : 14}" fill="transparent" tabindex="0" data-tip="${esc(s.n + ' · ' + o.x[i] + ': ' + F(v))}"/>` }) });
  el.innerHTML = (o.s.length > 1 ? `<div class="leg">${o.s.map(s => `<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}${o.target ? `<span><i style="height:0;border-top:2.5px dashed var(--red);border-radius:0;width:20px;vertical-align:4px"></i>Target ${bnd(o.target)}</span>` : ''}</div>` : '') + `<svg class="grf" viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(o.judul || 'Grafik garis')}">${g}</svg>`;
}
/* halter: percobaan pertama → terakhir. rows: [{n, a, b, ket}] */
function grHalter(el, o) {
  const W = el.clientWidth || 600, kc = W < 520, lw = kc ? -4 : Math.min(230, W * .38), r = 46, rh = kc ? 50 : 34, t = 26, H = t + rh * o.rows.length + 8, X = v => lw + 10 + (W - lw - 10 - r) * (v - o.min) / (o.max - o.min), F = o.fmt || num;
  let g = ''; for (let v = o.min; v <= o.max + 1e-9; v += o.step) g += `<line x1="${X(v)}" x2="${X(v)}" y1="${t - 4}" y2="${H - 6}" stroke="var(--grid)"/><text x="${X(v)}" y="14" text-anchor="middle">${v}</text>`;
  o.rows.forEach((d, i) => { const y = t + rh * i + (kc ? 34 : rh / 2), up = d.b >= d.a, mk = (kc ? W : lw) / 7.3, nm = d.n.length > mk ? d.n.slice(0, Math.floor(mk) - 1) + '…' : d.n;
    g += `<text class="kuat" x="0" y="${kc ? y - 15 : y + 5}">${esc(nm)}</text><line x1="${X(d.a)}" x2="${X(d.b)}" y1="${y}" y2="${y}" stroke="${up ? 'var(--l)' : 'var(--red)'}" stroke-width="3" opacity=".55"/><circle cx="${X(d.a)}" cy="${y}" r="5.5" fill="var(--card)" stroke="var(--mute)" stroke-width="2.5"/><circle cx="${X(d.b)}" cy="${y}" r="6.5" fill="${up ? 'var(--l)' : 'var(--red)'}" stroke="var(--card)" stroke-width="2"/><text class="kuat" x="${X(Math.max(d.a, d.b)) + 12}" y="${y + 5}">${F(d.b)}</text><rect x="0" y="${t + rh * i}" width="${W}" height="${rh}" fill="transparent" tabindex="0" data-tip="${esc(d.n + ': ' + F(d.a) + ' → ' + F(d.b) + (d.ket ? ' · ' + d.ket : ''))}"/>` });
  el.innerHTML = `<div class="leg"><span><i style="background:var(--card);border:2.5px solid var(--mute);border-radius:50%"></i>${o.la || 'Percobaan pertama'}</span><span><i style="background:var(--l);border-radius:50%"></i>${o.lb || 'Percobaan terakhir'}</span></div><svg class="grf" viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(o.judul || '')}">${g}</svg>`;
}
/* batang mendatar: rows [{n, v, ket, c}] v dalam persen */
function grBatang(el, rows, o = {}) {
  const W = el.clientWidth || 600, kc = W < 520, lw = kc ? -10 : Math.min(260, W * .46), r = 54, rh = kc ? 46 : 34, H = rh * rows.length + 4, mx = o.max || 100, X = v => (W - lw - 10 - r) * v / mx, F = o.fmt || (v => num(v, 0) + '%');
  el.innerHTML = `<svg class="grf" viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc(o.judul || '')}">${rows.map((d, i) => { const y = rh * i + (kc ? 12 : 0), mk = (kc ? W : lw) / 7.4, nm = d.n.length > mk ? d.n.slice(0, Math.floor(mk) - 1) + '…' : d.n, w = Math.max(5, X(d.v)); return `<text class="kuat" x="0" y="${kc ? y + 3 : y + rh / 2 + 5}">${esc(nm)}</text><rect x="${lw + 10}" y="${y + 9}" width="${X(mx)}" height="16" rx="4" fill="var(--grid)"/><path d="M${lw + 10} ${y + 9}h${w - 4}a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4h-${w - 4}z" fill="${d.c || 'var(--l)'}"/><text class="kuat" x="${lw + 18 + X(mx)}" y="${y + 22}">${F(d.v)}</text><rect x="0" y="${rh * i}" width="${W}" height="${rh}" fill="transparent" tabindex="0" data-tip="${esc(d.n + ': ' + F(d.v) + (d.ket ? ' · ' + d.ket : ''))}"/>` }).join('')}</svg>`;
}

/* ---------- unduhan ---------- */
async function simpanBerkas(blob, nama) {
  if (SBX) { try { const d = await claude.use('downloads'); if (d) { await d.save({ filename: nama, data: blob }); return } } catch (e) { return } dialog('Unduhan', '<p>Unduhan tidak tersedia di pratinjau ini. Setelah aplikasi dipasang di domain sendiri, tombol ini langsung mengunduh berkas.</p>', 'Mengerti', null, false); return }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nama; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
const unduhCSV = (rows, nama) => simpanBerkas(new Blob(['\ufeff' + rows.map(r => r.map(c => { let v = String(c ?? ''); if (/^[=+\-@]/.test(v) && isNaN(v)) v = "'" + v; return '"' + v.replace(/"/g, '""') + '"' }).join(',')).join('\n')], { type: 'text/csv' }), nama);
const CRCT = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0 } return t })();
function zipSimpan(files) {
  const enc = new TextEncoder(), parts = [], cen = []; let off = 0; const u16 = v => [v & 255, (v >>> 8) & 255], u32 = v => [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255];
  for (const [name, txt] of files) { const nm = enc.encode(name), d = enc.encode(txt); let c = 0xFFFFFFFF; for (let i = 0; i < d.length; i++) c = CRCT[(c ^ d[i]) & 255] ^ (c >>> 8); c = (c ^ 0xFFFFFFFF) >>> 0;
    const head = [...u16(20), ...u16(0x0800), ...u16(0), ...u16(0), ...u16(0x21), ...u32(c), ...u32(d.length), ...u32(d.length), ...u16(nm.length), ...u16(0)];
    parts.push(new Uint8Array([0x50, 0x4b, 3, 4, ...head]), nm, d); cen.push(new Uint8Array([0x50, 0x4b, 1, 2, ...u16(20), ...head, ...u16(0), ...u16(0), ...u16(0), ...u32(0), ...u32(off)]), nm); off += 30 + nm.length + d.length }
  const cl = cen.reduce((a, x) => a + x.length, 0);
  return new Blob([...parts, ...cen, new Uint8Array([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(cl), ...u32(off), 0, 0])], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function unduhXLSX(sheets, nama) {
  const x = v => String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, ''), col = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26) } return s }, X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', NS = 'http://schemas.openxmlformats.org/', S = 'application/vnd.openxmlformats-officedocument.spreadsheetml.';
  const lembar = rows => { const w = []; rows.forEach(r => r.forEach((v, i) => { w[i] = Math.min(50, Math.max(w[i] || 8, String(v ?? '').length + 2)) })); return `${X}<worksheet xmlns="${NS}spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${w.map((v, i) => `<col min="${i + 1}" max="${i + 1}" width="${v}" customWidth="1"/>`).join('')}</cols><sheetData>${rows.map((r, ri) => `<row r="${ri + 1}">${r.map((v, ci) => { const f = col(ci) + (ri + 1), st = ri === 0 ? ' s="1"' : ''; return typeof v === 'number' && isFinite(v) ? `<c r="${f}"${st}><v>${v}</v></c>` : `<c r="${f}" t="inlineStr"${st}><is><t xml:space="preserve">${x(v)}</t></is></c>` }).join('')}</row>`).join('')}</sheetData></worksheet>` };
  simpanBerkas(zipSimpan([
    ['[Content_Types].xml', `${X}<Types xmlns="${NS}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="${S}sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="${S}styles+xml"/>${sheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="${S}worksheet+xml"/>`).join('')}</Types>`],
    ['_rels/.rels', `${X}<Relationships xmlns="${NS}package/2006/relationships"><Relationship Id="rId1" Type="${NS}officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ['xl/workbook.xml', `${X}<workbook xmlns="${NS}spreadsheetml/2006/main" xmlns:r="${NS}officeDocument/2006/relationships"><sheets>${sheets.map((s, i) => `<sheet name="${x(s.name).slice(0, 31)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('')}</sheets></workbook>`],
    ['xl/_rels/workbook.xml.rels', `${X}<Relationships xmlns="${NS}package/2006/relationships">${sheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="${NS}officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length + 1}" Type="${NS}officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`],
    ['xl/styles.xml', `${X}<styleSheet xmlns="${NS}spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF16181D"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`]
  ].concat(sheets.map((s, i) => [`xl/worksheets/sheet${i + 1}.xml`, lembar(s.rows)]))), nama);
}
function cetakPDF(judul, sub, bag) {
  if (SBX) { dialog('Cetak PDF', '<p>Jendela cetak tidak tersedia di pratinjau. Setelah aplikasi dipasang di domain sendiri, tombol ini membuka jendela cetak untuk disimpan sebagai PDF.</p>', 'Mengerti', null, false); return }
  let el = $('#cetak'); if (!el) { el = document.createElement('div'); el.id = 'cetak'; document.body.appendChild(el) }
  el.innerHTML = `<h1>${esc(judul)}</h1><p>${esc(sub)} · dicetak ${esc(tglJam(Date.now()))}</p>` + bag.map(s => `<h2>${esc(s.h)}</h2><table><thead><tr>${s.rows[0].map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${s.rows.slice(1).map(r => `<tr>${r.map(c => `<td>${esc(typeof c === 'number' ? num(c) : c)}</td>`).join('')}</tr>`).join('') || `<tr><td colspan="${s.rows[0].length}">Belum ada data</td></tr>`}</tbody></table>`).join('') + '<p>Latihan TOEFL · harana_project</p>';
  const t0 = document.title; document.title = judul; document.body.classList.add('cetak'); const done = () => { document.body.classList.remove('cetak'); document.title = t0; removeEventListener('afterprint', done) }; addEventListener('afterprint', done); setTimeout(() => { print(); setTimeout(done, 1500) }, 60);
}
/* tiga tombol unduh; data = { nama, judul, sub, sheets:[{name,rows}] } */
const tblUnduh = id => `<span class="baris" id="${id}"><button class="btn sm" data-x="csv">CSV</button><button class="btn sm" data-x="xlsx">Excel</button><button class="btn sm" data-x="pdf">PDF</button></span>`;
const ikatUnduh = (id, f) => { const e = $('#' + id); if (e) e.onclick = ev => { const k = ev.target.dataset.x; if (!k) return; const d = f(); if (k === 'csv') unduhCSV(d.sheets[0].rows, d.nama + '.csv'); else if (k === 'xlsx') unduhXLSX(d.sheets, d.nama + '.xlsx'); else cetakPDF(d.judul, d.sub, d.sheets.map(s => ({ h: s.name, rows: s.rows }))) } };

/* ---------- audio: beberapa rekaman digabung dalam satu berkas, lalu dipotong menurut indeks REKAMAN ---------- */
const AUD = {}, BKS = {};
const muatBerkas = k => BKS[k] = BKS[k] || fetch('audio/' + k + '.mp3').then(r => { if (!r.ok) throw new Error('audio ' + r.status); return r.arrayBuffer() }).catch(e => { delete BKS[k]; throw e });
async function urlAudio(id) { if (AUD[id]) return AUD[id]; const [k, a, n] = REKAMAN[id], b = await muatBerkas(k); return AUD[id] = URL.createObjectURL(new Blob([b.slice(a, a + n)], { type: 'audio/mpeg' })) }
const siapkanAudio = ids => new Set(ids.filter(id => REKAMAN[id]).map(id => REKAMAN[id][0])).forEach(k => muatBerkas(k).catch(() => { }));
let suaraKini = null; const hentiSuara = () => { if (suaraKini) { suaraKini.pause(); suaraKini = null } $$('audio').forEach(a => a.pause()) };
async function putarDari(id, dt, sampai) { hentiSuara(); const a = new Audio(await urlAudio(id)); suaraKini = a; a.currentTime = dt || 0; if (sampai) a.ontimeupdate = () => { if (a.currentTime >= sampai) { a.pause(); a.ontimeupdate = null; a.dispatchEvent(new Event('selesai')) } }; a.onended = () => a.dispatchEvent(new Event('selesai')); await a.play(); return a }

/* semua jawaban satu hasil dengan nomor urut: [[nomor, benar], …] */
const urutDet = det => Object.entries(det).filter(([p]) => PART[p]).flatMap(([p, d]) => Object.entries(d).map(([n, ok]) => [+n + OFF[p], ok])).sort((a, b) => a[0] - b[0]);
