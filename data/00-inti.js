/* Inti data Latihan TOEFL: daftar modul, paket ujian, dan pembantu penulisan soal.
   Pada soal pilihan, jawaban benar SELALU ditulis pertama; posisinya diacak otomatis (tetap) saat aplikasi dibuka.
   Complete the Words ditulis [kata|pembahasan]; paruh kedua kata otomatis dihapus.
   Build a Sentence ditulis dengan pemisah | dan tanda = untuk bagian yang sudah tercetak di layar. */
window.MODUL = [];
window.UJIAN = [
  { id: 'u1', nama: 'Ujian 1', tema: 'Asrama kampus, beton Romawi, jalan setapak, lapisan danau, dan lebah' },
  { id: 'u2', nama: 'Ujian 2', tema: 'Magang kampus, cahaya kota, pasar terapung, paus, dan paradoks pilihan' },
  /* muat: 1 berarti isinya ada di data/<id>.js dan baru diambil saat paketnya dibuka */
  { id: 'u3', muat: 1, nama: 'Ujian 3', tema: 'Gurun yang bernyanyi, ladang tanpa tanah, jejak semut, lampu lalu lintas, dan arah utara' },
  { id: 'u4', muat: 1, nama: 'Ujian 4', tema: 'Bahasa siulan, bank benih di kutub, kulit gurita, mi instan, dan angka pertemanan' },
  { id: 'u5', muat: 1, nama: 'Ujian 5', tema: 'Kota yang pindah, gagak pendendam, laba-laba terbang, sejarah garpu, dan gelombang raksasa' },
  { id: 'u6', muat: 1, nama: 'Ujian 6', tema: 'Tembok pohon, penguin berkerumun, es yang licin, klip kertas, dan cap tangan di gua' },
  { id: 'u7', muat: 1, nama: 'Ujian 7', tema: 'Pulau dua negara, berang-berang, badai matahari di kayu, flamingo, dan debu Sahara' },
  { id: 'u8', muat: 1, nama: 'Ujian 8', tema: 'Gerbang laut Venesia, ikan penyumpit, biola Stradivarius, saus tomat, dan Sahara yang hijau' },
  { id: 'u9', muat: 1, nama: 'Ujian 9', tema: 'Percobaan terpanjang, naskah Timbuktu, pulau kerdil dan raksasa, troli belanja, dan hutan satu pohon' },
  { id: 'u10', muat: 1, nama: 'Ujian 10', tema: 'Kota tanpa sinyal, peta dasar laut, ingatan palsu, kaki tokek, dan laut yang mengering' }
];
window.S = (kind, q, o, x) => ({ kind, q, o, a: 0, x });
window.ujian = id => UJIAN.find(u => u.id === id);
window.TAHAP = {
  fondasi: { nama: 'Fondasi', ket: 'Kenali ujiannya, kuatkan tata bahasa dan kosakata akademik' },
  reading: { nama: 'Reading', ket: 'Tiga tipe tugas, dari melengkapi kata sampai bacaan akademik' },
  listening: { nama: 'Listening', ket: 'Empat tipe tugas, dari satu kalimat sampai kuliah singkat' },
  writing: { nama: 'Writing', ket: 'Menyusun kalimat, menulis email, dan diskusi akademik' },
  speaking: { nama: 'Speaking', ket: 'Mengulang kalimat dan wawancara 45 detik' },
  siap: { nama: 'Siap Ujian', ket: 'Strategi ujian adaptif, hari-H, dan rencana belajar' }
};
/* R(suara, ucapan, pilihan, pembahasan, jenis) → satu soal Listen and Choose a Response */
window.R = (v, u, o, x, kind) => ({ kind: kind || 'Makna tersirat', say: [[v, u]], q: '', o, a: 0, x });
/* B(jenis, kalimat pemicu, susunan benar, pembahasan, kata pengecoh, susunan lain yang juga benar) → satu soal Build a Sentence */
window.B = (kind, ctx, s, x, ekstra, alt) => ({ kind, ctx, s, x, ekstra: ekstra || null, alt: alt || [] });
/* C(pertanyaan, pilihan dengan jawaban benar di depan, pembahasan) → cek cepat di dalam langkah */
window.C = (q, o, x) => ({ q, o, a: 0, x });

/* ---------- jalur TOEFL ITP Level 1 ---------- */
UJIAN.push({ id: 'p1', jalur: 'itp', nama: 'ITP 1', tema: 'Perdagangan es, lumut kerak, gedung pencakar langit, berang-berang laut, dan migrasi burung' }, { id: 'p2', jalur: 'itp', nama: 'ITP 2', tema: 'Geiser, telegraf, hibernasi, perabot Shaker, dan badai debu' }, { id: 'p3', muat: 1, jalur: 'itp', nama: 'ITP 3', tema: 'Kanal Erie, kelahiran pulau, tonggeret, tenun Navajo, dan karet' }, { id: 'p4', muat: 1, jalur: 'itp', nama: 'ITP 4', tema: 'Pony Express, gua, pelukis lanskap, cahaya laut dalam, dan mesin jahit' }, { id: 'p5', muat: 1, jalur: 'itp', nama: 'ITP 5', tema: 'Rel lintas benua, gletser, rumah Prairie, kupu-kupu raja, dan lemari es' }, { id: 'p6', muat: 1, jalur: 'itp', nama: 'ITP 6', tema: 'Mesin kapas, tumbuhan pemangsa, Georgia O\'Keeffe, asal bulan, dan perpustakaan Carnegie' }, { id: 'p7', muat: 1, jalur: 'itp', nama: 'ITP 7', tema: 'Pabrik tekstil Lowell, gelombang gempa, selimut quilt, burung pelatuk, dan Terusan Panama' }, { id: 'p8', muat: 1, jalur: 'itp', nama: 'ITP 8', tema: 'Rumah dari rumput, Gunung St. Helens, lahirnya jazz, kolibri, dan mesin tik' }, { id: 'p9', muat: 1, jalur: 'itp', nama: 'ITP 9', tema: 'Demam emas, tornado, Alexander Calder, pohon sequoia dan api, dan demam sepeda' }, { id: 'p10', muat: 1, jalur: 'itp', nama: 'ITP 10', tema: 'Pulau Ellis, petir, Winslow Homer, burung cowbird, dan Smithsonian' });
window.TAHAP_ITP = {
  fondasi: { nama: 'Fondasi', ket: 'Kenali ujian ITP, cara menghitung skor, dan syarat beasiswanya' },
  listening: { nama: 'Listening', ket: 'Part A, B, dan C: dialog pendek, percakapan panjang, dan kuliah' },
  structure: { nama: 'Structure', ket: 'Structure dan Written Expression: 40 soal tata bahasa dalam 25 menit' },
  reading: { nama: 'Reading', ket: 'Lima bacaan akademik, 50 soal dalam 55 menit' },
  siap: { nama: 'Siap Ujian', ket: 'Strategi waktu, hari-H, dan rencana belajar' }
};
/* A(jenis, ['M ucapan', 'W ucapan'], pertanyaan narator, pilihan, pembahasan) → satu soal Listening Part A. M = pria, W = wanita */
const NARATOR = 'am_michael', SUARA = { M: ['am_fenrir', 'am_puck'], W: ['af_heart', 'af_bella'] };
window.A = (kind, dlg, tanya, o, x) => { const k = dlg.join('').length % 2; return { kind, say: dlg.map(t => [SUARA[t[0]][k], t.slice(2)]).concat([[NARATOR, tanya]]), tanya, q: '', o, a: 0, x } };
/* W(jenis, kalimat dengan empat [bagian], huruf yang salah, perbaikan, pembahasan) → satu soal Written Expression */
window.W = (kind, s, huruf, betul, x) => ({ kind, s, a: 'ABCD'.indexOf(huruf), betul, x });
/* materi lengkap ITP: xs = Structure, xl = Listening, xr = Reading. Isinya ada di x-structure.js dan x-listening-reading.js */
window.MATERI = { xs: { nama: 'Structure', skill: 'structure', d: [], grup: [['Kerangka kalimat', 8], ['Klausa dan penghubung', 12], ['Menyingkat klausa', 4], ['Inversi', 5], ['Perbandingan dan kesejajaran', 7], ['Kesesuaian subjek dan kata kerja', 5], ['Bentuk kata kerja', 9], ['Kata benda, kata ganti, artikel', 6], ['Bentuk dan pilihan kata', 4]] }, xl: { nama: 'Listening', skill: 'listening', d: [], grup: [['Dasar Part A', 6], ['Kalimat negatif', 4], ['Maksud dan nada', 5], ['Ungkapan', 3], ['Part B dan Part C', 2]] }, xr: { nama: 'Reading', skill: 'reading', d: [], grup: [['Isi bacaan', 4], ['Rujukan dan kesimpulan', 3], ['Kosakata', 6], ['Letak dan tujuan', 1]] } };
/* materi lengkap iBT: vr = Reading, vl = Listening, vw = Writing, vs = Speaking. Isinya ada di v-*.js */
Object.assign(MATERI, {
  vr: { jalur: 'ibt', nama: 'Reading', skill: 'reading', d: [], grup: [['Complete the Words', 10], ['Read in Daily Life', 5], ['Read an Academic Passage', 8]] },
  vl: { jalur: 'ibt', nama: 'Listening', skill: 'listening', d: [], grup: [['Listen and Choose a Response', 12], ['Listen to a Conversation', 4], ['Listen to an Announcement', 3], ['Listen to an Academic Talk', 5]] },
  vw: { jalur: 'ibt', nama: 'Writing', skill: 'writing', d: [], grup: [['Build a Sentence: pertanyaan dan kerangka', 5], ['Build a Sentence: klausa', 5], ['Build a Sentence: kata kerja', 4], ['Build a Sentence: rincian', 4], ['Write an Email', 7], ['Write for an Academic Discussion', 7]] },
  vs: { jalur: 'ibt', nama: 'Speaking', skill: 'speaking', d: [], grup: [['Listen and Repeat', 9], ['Take an Interview', 8]] }
});
/* POLA(kunci, judul, penjelasan, contoh, [latihan, latihan], { teks | dok | script+tp | ulang | wwc | tulis }) → satu pola materi iBT */
window.POLA = (k, t, h, c, q, x) => MATERI[k].d.push({ t, h, c, q, ...(x || {}) });
/* K('kalimat dengan [kata|pembahasan]') → soal kecil Complete the Words */
window.K = teks => ({ teks });
