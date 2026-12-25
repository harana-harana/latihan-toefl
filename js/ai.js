/* Penilaian otomatis Writing dan Speaking (Gemini lewat server). Kunci API hanya ada di server. */
const AIJ = {}, KIRIM = {}; let SEGAR = null;   // status per pekerjaan, unggahan rekaman yang berjalan, halaman yang perlu digambar ulang
const polosAI = h => String(h).replace(/<\/(p|li|div)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/\n{2,}/g, '\n').trim();
function soalAI(r) { const P = r.kind === 'tugas' ? [MOD(r.mod).tugas.p] : (r.bag.writing ? UJ(r.uj).writing.slice(1) : []).concat(r.bag.speaking ? UJ(r.uj).speaking : []), o = {}; P.forEach(p => o[p.type] = p.type === 'lr' ? p.items : p.type === 'iv' ? p.items.map(q => q.q) : polosAI(soalTulis(p))); return o }
const bisaAI = r => r.kind === 'tugas' || (r.kind === 'ujian' && !!((r.bag.writing && ((r.bag.writing.em || '').trim() || (r.bag.writing.ad || '').trim())) || (r.bag.speaking && (r.bag.speaking.audio || []).length)));
/* nilai yang ditampilkan: pembimbing, lalu AI, lalu mandiri */
const nilaiPakai = (r, n, f) => [n.grade, n.ai, n.diri].find(g => g && f(g.nilai, r) != null) || n.grade || n.ai || n.diri;
const simpanNilai = (A, g) => { const i = A.findIndex(x => x.ai && x.rid === g.rid); i < 0 ? A.push(g) : A[i] = g };

async function jalanAI(r, un, paksa) {
  AIJ[r.id] = 'jalan'; segarkan(r); let ok = false;
  try { await Promise.all(KIRIM[r.id] || []); const x = await panggil('nilaiAI', { rid: r.id, username: un, paksa: !!paksa, soal: soalAI(r) }); ok = !!x.ok; AIJ[r.id] = x.ok ? x.galat || '' : x.msg || 'Penilaian otomatis gagal.'; if (x.ok) { if (!un || un === SESS.user.username) simpanNilai(GRD, x.grade); if (ADM) { simpanNilai(ADM.grades, x.grade); lencanaNilai() } } } catch (e) { AIJ[r.id] = 'Tidak bisa terhubung ke server. Coba lagi.' }
  segarkan(r); return ok;
}
/* gambar ulang halaman yang sedang menampilkan pekerjaan ini, kecuali orangnya sedang mengetik, merekam, atau mengisi skor */
function segarkan(r) {
  const E = $(`[data-ai="${r.id}"]`, app); if (!E) return; const sibuk = Rek.s || $('#kr') || document.activeElement === $('#tw') || app.dataset.isi === r.id;
  if (!sibuk && SEGAR) return SEGAR(); const un = E.dataset.un; E.outerHTML = kotakAI(r, null, un) || `<div data-ai="${r.id}" class="tip">Penilaian AI selesai. <button class="btn sm" data-tampil>Tampilkan</button></div>`;
}
function kotakAI(r, n, un) {
  const s = AIJ[r.id], a = n && n.ai, bungkus = (k, h) => `<div class="${k}" data-ai="${r.id}" ${un ? `data-un="${esc(un)}"` : ''} role="status" style="margin:12px 0 18px">${h}</div>`, tb = t => `<button class="btn sm" data-nilaiai="${r.id}">${t}</button>`;
  if (s === 'jalan') return bungkus('tip', '<b>AI Gemini sedang menilai.</b> Biasanya selesai dalam satu atau dua menit. Halaman ini diperbarui sendiri.');
  if (s) return bungkus('jebak', `<b>Belum selesai dinilai otomatis.</b> ${esc(s)} ${AIA ? '<p class="baris" style="margin:10px 0 0">' + tb('Coba lagi') + '</p>' : ''}`);
  if (a) return bungkus('tip', `<b>Dinilai otomatis oleh AI Gemini</b> · ${tglJam(a.ts)}. Skornya perkiraan dan bisa berbeda dari penilai ETS. ${un ? 'Skor di bawah sudah terisi dari AI. Ubah yang tidak cocok, lalu simpan. <p class="baris" style="margin:10px 0 0">' + (AIA ? tb('Nilai ulang dengan AI') : '') + '</p>' : n.grade ? 'Skor yang dipakai adalah skor pembimbing.' : ''}`);
  if (AIA && bisaAI(r) && n && !(n.grade && !un)) return bungkus('tip', `<b>Belum dinilai.</b> AI bisa menilainya sekarang. <p class="baris" style="margin:10px 0 0">${tb('Nilai otomatis')}</p>`); return n ? `<div data-ai="${r.id}" hidden></div>` : '';
}
document.addEventListener('click', e => { const b = e.target.closest('[data-nilaiai],[data-tampil]'); if (!b) return; if (b.dataset.tampil != null) { delete app.dataset.isi; return SEGAR && SEGAR() } const E = b.closest('[data-ai]'), un = E.dataset.un, r = (un ? ADM.results : RES).find(x => x.id === b.dataset.nilaiai); if (r) jalanAI(r, un, un && b.textContent.includes('ulang')) });
/* tandai bahwa skor sedang diisi, supaya hasil AI tidak menimpanya */
document.addEventListener('change', e => { if (e.target.dataset && e.target.dataset.kr) { const k = $('[data-ai]', app); if (k) app.dataset.isi = k.dataset.ai } });

/* ---------- rincian per jawaban ---------- */
const rincianLR = (s, c) => !c ? '' : `<div class="aiR">${c.ucap ? `<p><b>Terdengar:</b> ${esc(c.ucap)}</p>${(c.hilang || []).length ? `<p><b>Yang terlewat atau berubah:</b> ${s.split(/\s+/).map((w, i) => c.hilang.includes(i) ? `<mark>${esc(w)}</mark>` : esc(w)).join(' ')}</p>` : '<p><b>Semua kata aslinya terucap.</b></p>'}` : ''}${c.catatan ? `<p>${esc(c.catatan)}</p>` : ''}</div>`;
const rincianIV = c => !c ? '' : `<div class="aiR">${c.ucap ? `<details><summary>Transkrip jawaban</summary><p>${esc(c.ucap)}</p></details>` : ''}${c.catatan ? `<p>${esc(c.catatan)}</p>` : ''}${c.kuat ? `<p><b>Sudah kuat:</b> ${esc(c.kuat)}</p>` : ''}${c.saran ? `<p><b>Perbaiki:</b> ${esc(c.saran)}</p>` : ''}${c.lebih ? `<p><b>Contoh kalimat yang lebih kuat:</b> ${esc(c.lebih)}</p>` : ''}</div>`;
const rincianTulis = c => !c ? '' : `<div class="aiR"><h4>Catatan AI</h4>${c.ringkas ? `<p>${esc(c.ringkas)}</p>` : ''}${c.kuat ? `<p><b>Sudah kuat:</b> ${esc(c.kuat)}</p>` : ''}${c.saran ? `<p><b>Perbaiki:</b> ${esc(c.saran)}</p>` : ''}${(c.betulkan || []).length ? `<ul>${c.betulkan.map(f => `<li><s>${esc(f.s)}</s> menjadi <b>${esc(f.b)}</b>${f.k ? '. ' + esc(f.k) : ''}</li>`).join('')}</ul>` : ''}</div>`;

/* ---------- pengaturan kunci (superadmin) ---------- */
async function aturKunci(E) {
  let x; try { x = await panggil('infoAI') } catch (e) { x = { ok: false, msg: 'Tidak bisa terhubung ke server.' } } if (!E.isConnected) return; const kep = '<h3>Penilaian otomatis (AI Gemini)</h3>';
  if (!x.ok) { E.innerHTML = kep + `<p class="mute">${esc(x.msg)}</p>`; return } if (x.lokal) { E.innerHTML = kep + '<p>Setelah aplikasi dipasang di situs sendiri, kunci Gemini diisi di sini. Email, diskusi, dan Speaking lalu dinilai otomatis begitu dikumpulkan. Pada mode uji coba, contoh hasilnya bisa dilihat di simulasi terakhir Rani dan Sari.</p>'; return }
  E.innerHTML = kep + `<p>${x.terpasang ? `<span class="pil ok">Aktif</span> Kunci berakhiran <b>${esc(x.ujung)}</b> terpasang. Tulisan dan rekaman baru dinilai begitu dikumpulkan.` : '<span class="pil wr">Belum aktif</span> Buat kunci di <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">aistudio.google.com/apikey</a>, lalu tempel di bawah.'}</p>
  <div class="krit"><label>Kunci API Gemini<input class="isian" id="aK" name="kunci-gemini" type="text" style="-webkit-text-security:disc" autocomplete="off" autocapitalize="none" spellcheck="false" data-lpignore="true" data-1p-ignore placeholder="${x.terpasang ? 'Kosongkan bila tidak diganti' : 'Tempel kunci di sini'}"></label><label>Model<input class="isian" id="aM" value="${esc(x.model)}" autocomplete="off" spellcheck="false"></label></div>
  <p class="baris"><button class="btn p" id="aS">Simpan dan uji</button>${x.terpasang ? '<button class="btn" id="aH">Hapus kunci</button>' : ''}<span id="aP" role="status"></span></p>
  <p class="mute">Dengan kunci gratis, Google boleh memakai tulisan dan rekaman peserta untuk mengembangkan produknya, dan petugasnya bisa ikut mendengarkan. Pada kunci berbayar, data tidak dipakai untuk itu. Google mensyaratkan aplikasi yang memakai API ini ditujukan untuk usia 18 tahun ke atas.</p>`;
  const P = t => { const p = $('#aP'); if (p) p.textContent = t }; $('#aS').onclick = async () => { const kk = $('#aK').value.trim(); if (kk && kk.length < 30) { P('Isian itu bukan kunci Gemini. Kosongkan kolomnya, atau tempel kunci yang lengkap.'); return } $('#aS').disabled = true; P('Menguji kunci…'); try { const y = await panggil('aturAI', { kunci: $('#aK').value.trim(), model: $('#aM').value.trim() }); if (y.ok) { AIA = true; await aturKunci(E); P(!y.catatan ? 'Kunci tersimpan dan berfungsi.' : /pro|argon/.test(y.model) ? 'Kunci tersimpan, tetapi model ini ditolak karena jatahnya kosong. Model Pro biasanya perlu kunci berbayar. Untuk kunci gratis, isi Model dengan gemini-3.8-flash.' : y.catatan) } else P(y.msg) } catch (e) { P('Tidak bisa terhubung ke server.') } if ($('#aS')) $('#aS').disabled = false };
  if ($('#aH')) $('#aH').onclick = async () => { if (!(await dialog('Hapus kunci Gemini?', '<p>Penilaian otomatis berhenti. Nilai yang sudah ada tetap tersimpan.</p>', 'Hapus'))) return; await panggil('aturAI', { hapus: true }); AIA = false; aturKunci(E) };
}
