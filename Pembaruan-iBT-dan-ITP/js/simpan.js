/* Penyimpanan: server Google Apps Script bila config.js diisi, selain itu perangkat ini (mode uji coba) */
const API_URL = String(window.TOEFL_API_URL || '').trim(), REMOTE = !!API_URL;
let SESS = null, RES = [], GRD = [], AIA = false;   // sesi, hasil milik sendiri, nilai pembimbing dan AI, penilaian AI aktif
const okUser = u => /^[a-z0-9._]{3,30}$/.test(u);
async function sha(s) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') } catch (e) { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) | 0; return 'x' + h } }
const normKel = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const MEM = {}; const DB = { get: k => { const v = LS.get('tf-' + k); return v == null ? MEM[k] ?? null : v }, set: (k, v) => { MEM[k] = v; LS.set('tf-' + k, v) } };
/* rekaman suara mode uji coba disimpan di IndexedDB perangkat */
const idb = () => new Promise((r, j) => { const q = indexedDB.open('tf-audio', 1); q.onupgradeneeded = () => q.result.createObjectStore('a'); q.onsuccess = () => r(q.result); q.onerror = j });
const Lokal = {
  _u(t) { const u = (DB.get('sesi') || {})[t], x = u && (DB.get('akun') || {})[u]; return x ? this._p(u, x) : null },
  _p: (u, x) => ({ username: u, nama: x.nama, kelompok: x.kelompok || '', tujuan: x.tujuan || '', target: x.target || 4.5, tglUjian: x.tglUjian || '', peran: u === 'admin' ? 'superadmin' : x.peran === 'admin' ? 'admin' : 'peserta', status: u === 'admin' ? 'aktif' : x.status || 'aktif', dibuat: x.dibuat || 0, contoh: !!x.contoh }),
  async register(d) { const A = DB.get('akun') || {}, u = d.username; if (!okUser(u)) return { ok: false, msg: 'Nama pengguna 3–30 karakter: huruf kecil, angka, titik, atau garis bawah.' }; if (A[u]) return { ok: false, msg: 'Nama pengguna sudah dipakai.' }; const salt = rid(); A[u] = { nama: d.nama, kelompok: d.kelompok, tujuan: d.tujuan, target: +d.target || 4.5, salt, hash: await sha(salt + d.password), peran: 'peserta', status: u === 'admin' ? 'aktif' : 'menunggu', dibuat: Date.now() }; DB.set('akun', A); return this.login(d) },
  async login(d) { const A = DB.get('akun') || {}, x = A[d.username]; if (!x || x.hash !== await sha(x.salt + d.password)) return { ok: false, msg: 'Nama pengguna atau kata sandi salah.' }; return this._masuk(d.username) },
  _masuk(u) { const t = rid() + rid(), s = DB.get('sesi') || {}; s[t] = u; DB.set('sesi', s); return { ok: true, token: t, user: this._u(t) } },
  async me(d) { const x = this._u(d.token); return x ? { ok: true, user: x } : { ok: false } },
  async logout(d) { const s = DB.get('sesi') || {}; delete s[d.token]; DB.set('sesi', s); return { ok: true } },
  async setProfil(d) { const x = this._u(d.token); if (!x) return { ok: false }; const A = DB.get('akun'); Object.assign(A[x.username], { nama: d.nama || x.nama, tujuan: d.tujuan, target: +d.target || 4.5, tglUjian: d.tglUjian || '' }); DB.set('akun', A); return { ok: true, user: this._u(d.token) } },
  async gantiSandi(d) { const x = this._u(d.token), A = DB.get('akun'); if (!x || A[x.username].hash !== await sha(A[x.username].salt + d.lama)) return { ok: false, msg: 'Kata sandi lama salah.' }; const salt = rid(); Object.assign(A[x.username], { salt, hash: await sha(salt + d.baru) }); DB.set('akun', A); return { ok: true } },
  async saveResult(d) { const x = this._u(d.token); if (!x) return { ok: false }; if (x.status !== 'aktif') return { ok: false, msg: 'Akun belum aktif.' }; const a = DB.get('hasil-' + x.username) || []; if (!a.some(r => r.id === d.result.id)) a.push(d.result); DB.set('hasil-' + x.username, a); return { ok: true } },
  async results(d) { const x = this._u(d.token); if (!x) return { ok: false }; return { ok: true, results: DB.get('hasil-' + x.username) || [], grades: (DB.get('nilai') || []).filter(g => g.username === x.username) } },
  _adm(d, sup) { const x = this._u(d.token); return x && (x.peran === 'superadmin' || (!sup && x.peran === 'admin')) ? x : null },
  async adminData(d) { const me = this._adm(d); if (!me) return { ok: false, msg: 'Akun ini bukan admin.' }; const A = DB.get('akun') || {}; let us = Object.entries(A).map(([u, x]) => this._p(u, x)).filter(u => u.peran === 'peserta' && u.status !== 'menunggu'); if (me.peran === 'admin') us = us.filter(u => normKel(u.kelompok) === normKel(me.kelompok)); const id = new Set(us.map(u => u.username)); return { ok: true, users: us, results: us.flatMap(u => (DB.get('hasil-' + u.username) || []).map(r => ({ ...r, username: u.username }))), grades: (DB.get('nilai') || []).filter(g => id.has(g.username)) } },
  async saveGrade(d) { const me = this._adm(d); if (!me) return { ok: false, msg: 'Akun ini bukan admin.' }; const a = (DB.get('nilai') || []).filter(g => g.ai || g.rid !== d.rid); const g = { rid: d.rid, username: d.username, oleh: me.nama, ts: Date.now(), nilai: d.nilai, catatan: d.catatan || '' }; a.push(g); DB.set('nilai', a); return { ok: true, grade: g } },
  async infoAI() { return { ok: true, lokal: true } },
  async nilaiAI() { return { ok: false, msg: 'Penilaian otomatis berjalan setelah aplikasi dipasang.' } },
  async listUsers(d) { if (!this._adm(d, 1)) return { ok: false, msg: 'Halaman ini khusus superadmin.' }; return { ok: true, users: Object.entries(DB.get('akun') || {}).map(([u, x]) => this._p(u, x)) } },
  async setUser(d) { if (!this._adm(d, 1)) return { ok: false, msg: 'Khusus superadmin.' }; const A = DB.get('akun'), x = A[d.target]; if (!x || d.target === 'admin') return { ok: false, msg: 'Akun tidak bisa diubah.' }; if (d.peran === 'admin' && !normKel(d.kelompok)) return { ok: false, msg: 'Isi kelompok dulu sebelum menjadikannya admin.' }; Object.assign(x, { peran: d.peran, kelompok: d.kelompok }); DB.set('akun', A); return { ok: true } },
  async setStatus(d) { if (!this._adm(d, 1)) return { ok: false, msg: 'Khusus superadmin.' }; const A = DB.get('akun'); d.targets.forEach(t => { if (t === 'admin' || !A[t]) return; if (d.status === 'tolak') { if (A[t].status === 'menunggu') delete A[t] } else A[t].status = d.status }); DB.set('akun', A); return { ok: true } },
  async resetPass(d) { if (!this._adm(d, 1)) return { ok: false, msg: 'Khusus superadmin.' }; const A = DB.get('akun'), salt = rid(); if (!A[d.target]) return { ok: false }; Object.assign(A[d.target], { salt, hash: await sha(salt + d.password) }); DB.set('akun', A); return { ok: true } },
  async saveAudio(d) { try { const b = await idb(); await new Promise((r, j) => { const t = b.transaction('a', 'readwrite'); t.objectStore('a').put({ b64: d.b64, mime: d.mime }, d.rid + '|' + d.bagian); t.oncomplete = r; t.onerror = j }); return { ok: true } } catch (e) { MEM['a|' + d.rid + '|' + d.bagian] = { b64: d.b64, mime: d.mime }; return { ok: true } } },
  async getAudio(d) { try { const b = await idb(), v = await new Promise((r, j) => { const q = b.transaction('a').objectStore('a').get(d.rid + '|' + d.bagian); q.onsuccess = () => r(q.result); q.onerror = j }); if (v) return { ok: true, ...v } } catch (e) { } const m = MEM['a|' + d.rid + '|' + d.bagian]; return m ? { ok: true, ...m } : { ok: false, msg: 'Rekaman tidak ditemukan di perangkat ini.' } }
};
async function panggil(action, d = {}) {
  d = { ...d, token: SESS && SESS.token };
  if (!REMOTE) return Lokal[action](d);
  const r = await fetch(API_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, ...d }) }); return r.json();
}
/* simpan hasil; bila gagal terkirim, antre dan dikirim ulang saat aplikasi dibuka lagi */
const antreK = () => 'tf-antre-' + SESS.user.username;
async function catat(r) { r.id = r.id || rid(); r.ts = r.ts || Date.now(); RES.push(r); lencana(); let ok = false; try { ok = (await panggil('saveResult', { result: r })).ok } catch (e) { } if (!ok) { const a = LS.get(antreK()) || []; a.push(r); LS.set(antreK(), a) } return ok }
async function kirimAntre() { const a = LS.get(antreK()) || []; if (!a.length) return; const s = []; for (const r of a) { try { if (!(await panggil('saveResult', { result: r })).ok) s.push(r) } catch (e) { s.push(r) } } LS.set(antreK(), s) }
async function muatHasil() { try { const x = await panggil('results'); if (x.ok) { RES = x.results || []; GRD = x.grades || []; AIA = !!x.ai; LS.set('tf-salin-' + SESS.user.username, { r: RES, g: GRD }) } } catch (e) { const c = LS.get('tf-salin-' + SESS.user.username) || {}; RES = c.r || []; GRD = c.g || [] } const id = new Set(RES.map(r => r.id)); (LS.get(antreK()) || []).forEach(r => { if (!id.has(r.id)) RES.push(r) }); RES.sort((a, b) => a.ts - b.ts) }

/* ---------- turunan data ---------- */
const langkahSelesai = (R, m) => new Set(R.filter(r => r.kind === 'langkah' && r.mod === m).map(r => r.step));
const tesModul = (R, m) => R.filter(r => r.kind === 'tes' && (m ? r.mod === m : jlMod(r.mod) === JLR));
const ujianDari = R => R.filter(r => r.kind === 'ujian' && jlUji(r.uj) === JLR), sesiUlang = R => R.filter(r => r.kind === 'ulang' && Object.keys(r.det).some(p => PART[p] && PART[p].jl === JLR));
/* nilai W/S sebuah hasil: pembimbing lebih dulu, lalu AI, lalu penilaian mandiri */
function nilaiWS(r, R, G) { const g = (G || []).filter(x => x.rid === r.id && !x.ai).pop(), ai = (G || []).filter(x => x.rid === r.id && x.ai).pop(); const d = R.filter(x => x.kind === 'diri' && x.rid === r.id).pop(); const pil = k => { const f = k === 'w' ? bandW : bandS; const a = g && f(g.nilai, r); if (a != null) return { b: a, dari: 'pembimbing' }; const m = ai && f(ai.nilai, r); if (m != null) return { b: m, dari: 'AI' }; const c = d && f(d.nilai, r); return c != null ? { b: c, dari: 'mandiri' } : { b: null, dari: null } }; return { w: pil('w'), s: pil('s'), grade: g, ai, diri: d } }
function bandUjian(r, R, G) { if (jlUji(r.uj) === 'itp') { const b = {}, v = SKK_S.itp.map(s => b[s] = r.bag[s] ? r.bag[s].band : null); return { ...b, overall: v.every(x => x != null) ? totalItp(v) : null, n: {} } } const n = nilaiWS(r, R, G), b = { reading: r.bag.reading ? r.bag.reading.band : null, listening: r.bag.listening ? r.bag.listening.band : null, writing: r.bag.writing ? n.w.b : null, speaking: r.bag.speaking ? n.s.b : null }; const v = SKK.map(k => b[k]); return { ...b, overall: v.every(x => x != null) ? bulat(rata(v)) : null, dariW: n.w.dari, dariS: n.s.dari, n } }
/* bank soal salah: masuk saat salah, keluar saat dijawab benar sesudahnya */
function bankUlang(R) {
  const S = {}; R.slice().sort((a, b) => a.ts - b.ts).forEach(r => {
    const jl = (pid, no, ok) => { if (!PART[pid] || PART[pid].jl !== JLR) return; const k = pid + '|' + no, x = S[k]; if (!ok) { if (x) { x.salah++; x.sejak = r.ts; x.kuasai = false } else S[k] = { pid, no: +no, salah: 1, sejak: r.ts, kuasai: false, coba: 0 } } else if (x && !x.kuasai) { x.kuasai = true; x.tsK = r.ts } if (x && r.kind === 'ulang') x.coba++ };
    if (r.det) for (const pid in r.det) for (const no in r.det[pid]) jl(pid, no, r.det[pid][no]);
  }); return Object.values(S);
}
/* ketepatan per tipe tugas (atau per jenis pertanyaan bila jenis = true) */
function perTipe(rs, skill, jenis) { const T = {}; rs.forEach(r => { for (const pid in r.det || {}) { const P = PART[pid]; if (!P || (skill && P.skill !== skill) || P.p.type === 'mc') continue; for (const no in r.det[pid]) { const q = P.p.items[no - 1]; if (!q) continue; const k = jenis ? q.kind : TIPE[P.p.type]; if (!k) continue; const t = T[P.skill + '|' + k] = T[P.skill + '|' + k] || { k, skill: P.skill, tp: P.p.type, b: 0, n: 0 }; t.n++; t.b += r.det[pid][no] ? 1 : 0 } } }); return Object.values(T).map(t => ({ ...t, p: t.b / t.n * 100 })) }
/* modul yang membahas suatu tipe tugas */
const MODTIPE = { cw: 'm04', dl: 'm05', ap: 'm06', cr: 'm08', cv: 'm09', an: 'm10', tk: 'm11', bs: 'm12', em: 'm13', ad: 'm14', lr: 'm15', iv: 'm16', pa: 'i02', pb: 'i04', pc: 'i05', st: 'i06', we: 'i08', rp: 'i10' }, modulTipe = t => MODTIPE[t.tp];
/* percobaan pertama & terakhir per modul dan per paket ujian (untuk dashboard mengulang) */
function percobaan(R, G) { const K = {}; tesModul(R).forEach(r => (K['m|' + r.mod] = K['m|' + r.mod] || []).push({ ts: r.ts, v: r.skor, r })); ujianDari(R).forEach(r => { const b = bandUjian(r, R, G); SKK.forEach(s => { if (r.bag[s] && b[s] != null) (K['u|' + r.uj + '|' + s] = K['u|' + r.uj + '|' + s] || []).push({ ts: r.ts, v: b[s], r }) }) }); return Object.entries(K).map(([k, a]) => { const [t, id, s] = k.split('|'); a.sort((x, y) => x.ts - y.ts); const nama = t === 'm' ? 'Modul ' + MOD(id).n + ' · ' + MOD(id).t.split(':')[0] : UJ(id).nama + (UJ(id).latihan ? '' : ' · ' + SK[s]); return { k, t, id, s, a, n: a.length, awal: a[0].v, akhir: a[a.length - 1].v, terbaik: Math.max(...a.map(x => x.v)), nama, pendek: nama } }) }
