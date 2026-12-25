/* Inti data Latihan TOEFL: daftar modul, paket ujian, dan pembantu penulisan soal.
   Pada soal pilihan, jawaban benar SELALU ditulis pertama; posisinya diacak otomatis (tetap) saat aplikasi dibuka.
   Complete the Words ditulis [kata|pembahasan]; paruh kedua kata otomatis dihapus.
   Build a Sentence ditulis dengan pemisah | dan tanda = untuk bagian yang sudah tercetak di layar. */
window.MODUL = [];
window.UJIAN = [
  { id: 'u1', nama: 'Ujian 1', tema: 'Asrama kampus, beton Romawi, jalan setapak, lapisan danau, dan lebah' },
  { id: 'u2', nama: 'Ujian 2', tema: 'Magang kampus, cahaya kota, pasar terapung, paus, dan paradoks pilihan' }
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
