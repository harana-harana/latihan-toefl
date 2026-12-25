/* Jalur ITP, modul 6–12: Structure and Written Expression, Reading, dan persiapan akhir */
MODUL.push({ id: 'i06', jalur: 'itp', n: 6, tahap: 'structure', t: 'Structure (1): kerangka kalimat', menit: 50,
tujuan: ['Menemukan subjek dan kata kerja utama dalam 5 detik', 'Membedakan kata kerja utama dari participle', 'Mengenali aposisi dan frasa keterangan'],
steps: [
{ t: 'Satu klausa, satu subjek, satu kata kerja', h: `<p>Setiap kalimat bahasa Inggris wajib punya <b>satu subjek dan satu kata kerja utama</b>. Hampir separuh soal Structure selesai dengan memeriksa dua hal ini.</p>
<ol><li>Coret frasa depan (<i>In 1912, …</i>) dan keterangan di antara koma.</li><li>Cari subjeknya. Belum ada? Jawabannya memuat subjek.</li><li>Cari kata kerjanya. Belum ada? Jawabannya memuat kata kerja.</li></ol>
<div class="ctoh"><p><i>The library, <s>built in 1912</s>, ------- more than two million books.</i></p><p>Subjek ada (<i>the library</i>), kata kerja belum → <b>contains</b>, bukan <i>containing</i> atau <i>it contains</i>.</p></div>`,
cek: [C('"The first ------- in the United States opened in 1893." Yang kurang apa?', ['Kata benda sebagai subjek', 'Kata kerja utama', 'Kata sambung'], 'Kata kerjanya sudah ada (<i>opened</i>). <i>The first</i> butuh kata benda.')] },
{ t: 'Participle bukan kata kerja utama', h: `<table class="tb"><tr><th>Bentuk</th><th>Bisa jadi kata kerja utama?</th></tr><tr><td>grows, grew, is growing, has grown</td><td>Ya</td></tr><tr><td>growing, grown (tanpa <i>be/have</i>)</td><td>Tidak, hanya menerangkan benda</td></tr><tr><td>to grow</td><td>Tidak</td></tr></table>
<div class="ctoh"><p><i>Plants <b>growing</b> in the desert <b>need</b> little water.</i> → <i>need</i> kata kerjanya.</p></div>
<div class="jebak">Kata seperti <i>found, built, called</i> bisa lampau, bisa participle. Lihat apakah kalimat sudah punya kata kerja lain.</div>`,
cek: [C('"The boat ------- to the island leaves at noon." Jawabannya …', ['going', 'goes', 'is going'], 'Kata kerja utama sudah ada: <i>leaves</i>. Yang dibutuhkan hanya penerang.')] },
{ t: 'Aposisi: nama lain di antara koma', h: `<p>Aposisi adalah <b>frasa benda</b> yang menjelaskan kata benda di sebelahnya. Tidak ada kata kerja di dalamnya.</p>
<div class="ctoh"><p><i>Marie Curie, <b>a physicist born in Poland</b>, won two Nobel Prizes.</i></p><p><i><b>The largest planet</b>, Jupiter has dozens of moons.</i></p></div>
<p>Pola pengecohnya selalu sama: pilihan dengan <i>is/was</i> atau <i>she was</i> membuat kata kerjanya ganda.</p>`,
cek: [C('"-------, Lake Baikal is in Siberia." Pilihan yang tepat …', ['The deepest lake in the world', 'It is the deepest lake in the world', 'Which is the deepest lake'], 'Yang dibutuhkan frasa benda (aposisi), bukan klausa.')] },
{ t: 'Subjek kosong: it dan there', h: `<ul><li><b>There + be + benda</b>: <i>There are more than 300 kinds of hummingbirds.</i></li><li><b>It + be + sifat + to/that</b>: <i>It is difficult to grow rice without water.</i></li><li>Gerund dan <i>that-clause</i> juga bisa jadi subjek: <i><b>Swimming</b> is …</i>, <i><b>That the Earth is round</b> is …</i></li></ul>`,
cek: [C('"------- is important to stretch before running."', ['It', 'There', 'That'], 'Pola <i>it is + kata sifat + to</i>.')] }],
test: { menit: 9, parts: [{ id: 'i06t', type: 'st', t: 'Structure', items: [
S('Kata kerja utama', 'The Amazon River ------- more water than any other river on Earth.', ['carries', 'carrying', 'to carry', 'it carries'], 'Subjek sudah ada, kata kerja belum: <i>carries</i>.'),
S('Subjek', '------- in the oceans affect the climate of the entire planet.', ['Currents', 'When currents', 'Currents that', 'There are currents'], 'Kata kerjanya <i>affect</i>; yang kurang hanya subjek jamak.'),
S('Aposisi', 'Mercury, ------- to the Sun, has almost no atmosphere.', ['the closest planet', 'is the closest planet', 'it is the closest planet', 'that the closest planet'], 'Frasa benda di antara koma = aposisi, tanpa kata kerja.'),
S('Participle', 'Paper ------- from rice was used in Asia for centuries.', ['made', 'was made', 'makes', 'it was made'], '<i>(which was) made from rice</i>. Kata kerja utama: <i>was used</i>.'),
S('There', '------- about four hundred bones in the body of a large python.', ['There are', 'They are', 'It is', 'Are'], 'Pola <i>there are</i> + benda jamak.'),
S('It', '------- not known exactly when the first boats were built.', ['It is', 'There is', 'What is', 'That is'], '<i>It is not known when …</i>: <i>it</i> sebagai subjek kosong.'),
S('Gerund', '------- salt to water raises the temperature at which it boils.', ['Adding', 'Add', 'It adds', 'Having been added'], 'Subjek kalimat berupa gerund: <i>Adding salt to water raises …</i>'),
S('Kata kerja utama', 'The first bicycles, which had wooden wheels, ------- extremely uncomfortable to ride.', ['were', 'being', 'they were', 'which were'], 'Coret klausa <i>which …</i>; <i>the first bicycles</i> masih butuh kata kerja.'),
S('Aposisi', '------- of modern nursing, Florence Nightingale also made important contributions to statistics.', ['The founder', 'She was the founder', 'Who founded', 'Founding'], 'Aposisi di depan subjek: frasa benda <i>the founder of …</i>'),
S('Subjek', '------- of the desert fox help it lose heat on hot days.', ['The large ears', 'Its ears are large', 'With the large ears', 'The ears are large'], 'Kata kerjanya <i>help</i> (jamak); butuh subjek jamak.'),
S('Participle', 'Archaeologists ------- in Peru discovered a city older than the pyramids.', ['working', 'work', 'they worked', 'are working'], '<i>(who were) working in Peru</i>. Kata kerja utama <i>discovered</i>.'),
S('That sebagai subjek', '------- some birds can sleep while flying has been confirmed by recordings.', ['That', 'Because', 'What', 'There'], 'Seluruh klausa <i>that some birds can sleep …</i> menjadi subjek <i>has been confirmed</i>.'),
S('Kata kerja utama', 'Not all of the water that falls as rain ------- the ground.', ['reaches', 'reaching', 'to reach', 'reach it'], 'Subjek <i>water</i> tunggal, kata kerja utama belum ada.'),
S('Objek', 'The human brain uses about twenty percent of ------- the body takes in.', ['the oxygen', 'the oxygen is', 'which oxygen', 'oxygen it'], '<i>of the oxygen (that) the body takes in</i>: <i>that</i> boleh dihilangkan.'),
S('Frasa preposisi', '------- its bright colors, the coral snake is easy to recognize.', ['With', 'It has', 'Having been', 'Because'], '<i>Its bright colors</i> frasa benda, jadi butuh preposisi <i>with</i>.')] }] } });

MODUL.push({ id: 'i07', jalur: 'itp', n: 7, tahap: 'structure', t: 'Structure (2): klausa, inversi, dan perbandingan', menit: 55,
tujuan: ['Memilih penghubung yang tepat untuk tiga jenis klausa', 'Menyingkat klausa menjadi frasa', 'Mengenali pemicu inversi dan pola perbandingan'],
steps: [
{ t: 'Tiga jenis klausa', h: `<table class="tb"><tr><th>Jenis</th><th>Penghubung</th><th>Contoh</th></tr><tr><td>Keterangan</td><td>because, although, when, while, if, since, until</td><td><i>Although it rains, …</i></td></tr><tr><td>Benda</td><td>that, what, how, whether, why</td><td><i>We know <b>that</b> it moves.</i></td></tr><tr><td>Sifat</td><td>who, which, that, whose, where, when</td><td><i>a bird <b>that</b> cannot fly</i></td></tr></table>
<p><b>Hitung kata kerjanya.</b> Dua kata kerja butuh satu penghubung, tiga kata kerja butuh dua.</p>
<div class="jebak"><b>Because / although / while</b> + klausa. <b>Because of / despite / during</b> + frasa benda.</div>`,
cek: [C('"------- the heavy rain, the game continued."', ['Despite', 'Although', 'However'], '<i>The heavy rain</i> frasa benda tanpa kata kerja, jadi pakai <i>despite</i>.'), C('"No one knows ------- causes the lights."', ['what', 'that', 'which it'], 'Klausanya belum punya subjek; <i>what</i> mengisi dua peran sekaligus.')] },
{ t: 'Menyingkat klausa', h: `<p>Buang penghubung + <i>be</i>. Kalau tidak ada <i>be</i>, ubah kata kerjanya menjadi <b>-ing</b>.</p>
<table class="tb"><tr><th>Lengkap</th><th>Singkat</th></tr><tr><td>the bridge <b>that was</b> built in 1883</td><td>the bridge built in 1883</td></tr><tr><td>plants <b>that live</b> in water</td><td>plants living in water</td></tr><tr><td><b>When it is</b> heated, wax melts.</td><td>When heated, wax melts.</td></tr><tr><td><b>Because it was</b> surrounded by water, …</td><td>Surrounded by water, …</td></tr></table>
<p><b>V3</b> untuk yang dikenai tindakan, <b>-ing</b> untuk yang melakukan.</p>`,
cek: [C('"------- by bees, the flowers produce fruit."', ['Pollinated', 'Pollinating', 'They are pollinated'], 'Bunganya <b>diserbuki</b>, jadi V3.')] },
{ t: 'Inversi: urutan pertanyaan tanpa tanda tanya', h: `<p>Kalau ungkapan ini ada di <b>awal kalimat</b>, kata kerja bantu mendahului subjek.</p>
<table class="tb"><tr><th>Pemicu</th><th>Contoh</th></tr><tr><td>Negatif: never, rarely, seldom, hardly, nor, not until, no sooner</td><td><i>Rarely <b>does it</b> snow here.</i></td></tr><tr><td>Only + keterangan</td><td><i>Only then <b>did they</b> leave.</i></td></tr><tr><td>Tempat</td><td><i>On the hill <b>stands a castle</b>.</i></td></tr><tr><td>So / such … that</td><td><i>So cold <b>was it</b> that …</i></td></tr><tr><td>Syarat tanpa <i>if</i></td><td><i><b>Had they</b> known, …</i></td></tr></table>`,
cek: [C('"Never before ------- such a large telescope."', ['had anyone built', 'anyone had built', 'anyone built'], '<i>Never before</i> di awal memicu inversi.')] },
{ t: 'Perbandingan dan pasangan kata', h: `<ul><li>-er / more … <b>than</b> · <b>the</b> -est / most … <b>of/in</b> · <b>as</b> … <b>as</b></li><li><b>The</b> higher you climb, <b>the</b> colder it gets.</li><li>twice <b>as</b> large <b>as</b> · <b>the same</b> size <b>as</b> · <b>different from</b></li><li>both … and · either … or · neither … nor · not only … but also · so/such … that</li></ul>
<div class="tip">Dua sisi pasangan harus <b>sejajar</b>: <i>not only <b>in Asia</b> but also <b>in Africa</b></i>.</div>`,
cek: [C('"The older the tree, ------- its trunk."', ['the thicker', 'thicker', 'the thickest'], 'Pola <i>the -er …, the -er …</i>')] }],
test: { menit: 9, parts: [{ id: 'i07t', type: 'st', t: 'Structure', items: [
S('Klausa keterangan', '------- the koala looks like a bear, it is more closely related to the kangaroo.', ['Although', 'Despite', 'In spite', 'But'], 'Dua klausa, satu penghubung: <i>although</i> + klausa.'),
S('Klausa benda', 'Astronomers can determine ------- a star is made of by studying its light.', ['what', 'that', 'which it', 'how'], '<i>Made of</i> butuh objek; <i>what</i> mengisinya.'),
S('Klausa sifat', 'Dolphins, ------- are mammals, must come to the surface to breathe.', ['which', 'that', 'they', 'what'], 'Di antara koma pakai <i>which</i>; <i>that</i> tidak boleh.'),
S('Klausa singkat', 'When -------, iron becomes soft enough to be shaped.', ['heated', 'heating', 'it heated', 'is heated'], 'Singkatan dari <i>when it is heated</i>.'),
S('Inversi', 'Seldom ------- above freezing in this part of Antarctica.', ['does the temperature rise', 'the temperature rises', 'rises the temperature', 'the temperature does rise'], '<i>Seldom</i> di awal memicu inversi dengan <i>does</i>.'),
S('Perbandingan', 'An ostrich egg is about ------- a chicken egg.', ['twenty times as heavy as', 'as twenty times heavy', 'twenty times as heavy than', 'heavy as twenty times'], 'Pola: angka + <i>times as</i> + sifat + <i>as</i>.'),
S('Pasangan kata', 'The camel stores fat not only for energy ------- for protection from the sun.', ['but also', 'and also', 'or', 'nor'], '<i>Not only … but also …</i>'),
S('Klausa singkat', '------- in a dry cave, the manuscripts survived for two thousand years.', ['Preserved', 'Preserving', 'They were preserved', 'To preserve'], 'Naskahnya <b>diawetkan</b>: V3.'),
S('Syarat tanpa if', '------- the captain received the warning, the ship might have changed its course.', ['Had', 'If', 'Did', 'Has'], '<i>Had the captain received</i> = <i>If the captain had received</i>.'),
S('Klausa sifat', 'The Nobel Prizes were established by a man ------- fortune came from dynamite.', ['whose', 'who', 'whom', 'which his'], 'Kekayaan <b>miliknya</b>: <i>whose fortune</i>.'),
S('Comparative ganda', 'The farther a planet is from the Sun, ------- to complete one orbit.', ['the longer it takes', 'it takes longer', 'longer it takes', 'the longest it takes'], 'Pola <i>the farther …, the longer …</i>'),
S('Klausa benda', 'It is still uncertain ------- the painting is the work of the master or of one of his students.', ['whether', 'if that', 'either', 'which'], '<i>Whether … or …</i> untuk dua kemungkinan.'),
S('Inversi', 'Beneath the ice of the lake ------- several species found nowhere else.', ['live', 'they live', 'living', 'there living'], 'Keterangan tempat di depan, lalu kata kerja, lalu subjek jamak.'),
S('Preposisi atau konjungsi', 'The factory was closed ------- a shortage of raw materials.', ['because of', 'because', 'although', 'so that'], '<i>A shortage of …</i> frasa benda: <i>because of</i>.'),
S('Such … that', 'The storm caused ------- damage that the harbor was closed for a month.', ['such', 'so', 'as', 'too'], '<i>Such</i> + kata benda + <i>that</i>. <i>So</i> dipakai sebelum kata sifat.')] }] } });

MODUL.push({ id: 'i08', jalur: 'itp', n: 8, tahap: 'structure', t: 'Written Expression (1): kesesuaian, paralel, dan kata kerja', menit: 50,
tujuan: ['Memeriksa kesesuaian subjek dan kata kerja walau terpisah jauh', 'Menemukan unsur yang tidak sejajar', 'Menguji bentuk kata kerja setelah have, be, dan to'],
steps: [
{ t: 'Cara mengerjakan 25 soal ini', h: `<p>Ada empat bagian bergaris bawah; <b>tepat satu</b> salah. Anda tidak perlu menuliskan perbaikannya.</p>
<ol><li>Baca kalimatnya utuh sekali. Telinga sering langsung menangkap yang janggal.</li><li>Kalau belum ketemu, periksa <b>kata kerja</b>, lalu <b>kata benda</b>, lalu <b>bentuk kata</b>.</li><li>Lewat 40 detik? Tebak dan lanjut.</li></ol>
<div class="jebak">Kesalahannya selalu di bagian yang <b>bergaris bawah</b>. Jangan mencari di bagian lain.</div>`,
cek: [C('Berapa bagian yang salah di setiap soal?', ['Tepat satu', 'Satu atau dua', 'Kadang tidak ada'], 'Selalu tepat satu dari empat bagian bergaris bawah.')] },
{ t: 'Subjek yang terpisah jauh', h: `<p>Coret keterangan di antara subjek dan kata kerja.</p>
<div class="ctoh"><p><i>The <b>quality</b> <s>of the paintings in these rooms</s> <b>varies</b>.</i></p></div>
<table class="tb"><tr><th>Tunggal</th><th>Jamak</th></tr><tr><td>each, every, one of the …, the number of …, gerund</td><td>both, many, several, a number of …</td></tr><tr><td>news, economics, physics</td><td>people, children, bacteria, data</td></tr></table>`,
cek: [C('Mana yang benar?', ['One of the engines is broken.', 'One of the engines are broken.', 'One of the engine is broken.'], 'Subjeknya <i>one</i>; benda sesudah <i>one of the</i> tetap jamak.')] },
{ t: 'Paralel', h: `<p>Unsur yang dihubungkan <i>and, or, but</i> harus berbentuk sama.</p>
<table class="tb"><tr><th>Salah</th><th>Benar</th></tr><tr><td>to read, to write, and <b>speaking</b></td><td>to read, to write, and <b>to speak</b></td></tr><tr><td>light, strong, and <b>it is cheap</b></td><td>light, strong, and <b>cheap</b></td></tr><tr><td>by walking or <b>to ride</b></td><td>by walking or <b>riding</b></td></tr></table>`,
cek: [C('"The job requires patience, skill, and ------."', ['courage', 'courageous', 'being courageous'], 'Dua unsur pertama kata benda.')] },
{ t: 'Bentuk kata kerja', h: `<table class="tb"><tr><th>Setelah</th><th>Bentuk</th><th>Contoh</th></tr><tr><td>have / has / had</td><td>V3</td><td>has <b>written</b></td></tr><tr><td>be (pasif)</td><td>V3</td><td>was <b>built</b></td></tr><tr><td>can, may, must, to, help</td><td>dasar</td><td>can <b>fly</b></td></tr><tr><td>preposisi</td><td>-ing</td><td>by <b>using</b></td></tr></table>
<div class="tip"><i>Consist of, occur, appear, happen, belong</i> tidak punya bentuk pasif. <i>Is consisted of</i> selalu salah.</div>`,
cek: [C('"The ship has ------- in the harbor since May."', ['lain', 'lay', 'laying'], 'Setelah <i>has</i> dipakai V3. <i>Lie – lay – lain</i> = berada, terletak.')] }],
test: { menit: 9, parts: [{ id: 'i08t', type: 'we', t: 'Written Expression', items: [
W('Kesesuaian subjek', 'The [color] of the feathers [on] a flamingo [depend on] the food [it eats].', 'C', 'depends on', 'Subjeknya <i>the color</i> (tunggal), bukan <i>feathers</i>.'),
W('Paralel', '[The museum] [offers] tours, [lectures], and [to paint] classes for visitors of all ages.', 'D', 'painting', 'Sejajar dengan kata benda: <i>painting classes</i>.'),
W('Bentuk kata kerja', 'Astronauts [have] [bring] more than 380 kilograms [of rock] back [from] the Moon.', 'B', 'brought', 'Setelah <i>have</i> dipakai V3: <i>brought</i>.'),
W('Kesesuaian subjek', 'One of the [oldest] [universities] in Europe [are located] [in] Bologna, Italy.', 'C', 'is located', 'Subjeknya <i>one</i>: tunggal.'),
W('Pasif', 'The Panama Canal [was opened] in 1914 and is [use] by [thousands] of ships [each year].', 'B', 'used', 'Pasif: <i>is used</i>.'),
W('Paralel', '[To play] the violin [well], a student needs [patience], a good ear, and [practicing] every day.', 'D', 'practice', 'Sejajar dengan <i>patience</i> dan <i>a good ear</i>: kata benda.'),
W('Bentuk waktu', '[Since] 1990, the population [of] the town [grew] by [nearly] forty percent.', 'C', 'has grown', '<i>Since</i> + tahun memakai present perfect.'),
W('Bentuk kata kerja', '[Some] spiders [catch] their prey [without] [build] a web.', 'D', 'building', 'Setelah preposisi <i>without</i>: -ing.'),
W('Kesesuaian subjek', 'Physics [are] [considered] one of [the most] demanding [subjects] in high school.', 'A', 'is', 'Nama ilmu seperti <i>physics</i> selalu tunggal.'),
W('Bentuk kata kerja', 'A chameleon can [to move] [each of] its eyes [separately] [from] the other.', 'A', 'move', 'Setelah <i>can</i>: kata kerja dasar tanpa <i>to</i>.'),
W('Paralel', 'The gorilla is, [contrary to] popular [belief], shy, [peaceful], and [it is intelligent].', 'D', 'intelligent', 'Tiga kata sifat sejajar.'),
W('Pasif', 'Earthquakes [are occurred] when [large] plates of rock [move] [suddenly].', 'A', 'occur', '<i>Occur</i> tidak punya bentuk pasif.'),
W('Kesesuaian subjek', 'A number of [ancient] coins [was found] [by] workers [digging] a tunnel.', 'B', 'were found', '<i>A number of</i> + jamak → kata kerja jamak.'),
W('Bentuk waktu', 'When Columbus [reached] the Americas, people [have lived] there [for] thousands [of years].', 'B', 'had lived', 'Lebih dulu dari peristiwa lampau: past perfect.'),
W('Bentuk kata kerja', 'The committee [decided] [postponing] the vote [until] [more members] could attend.', 'B', 'to postpone', '<i>Decide</i> diikuti <i>to</i> + kata kerja dasar.')] }] } });

MODUL.push({ id: 'i09', jalur: 'itp', n: 9, tahap: 'structure', t: 'Written Expression (2): bentuk kata, benda, dan preposisi', menit: 50,
tujuan: ['Membedakan kata sifat, keterangan, dan benda dari akhirannya', 'Memeriksa benda tunggal, jamak, dan tak terhitung', 'Menghafal pasangan preposisi yang sering diuji'],
steps: [
{ t: 'Bentuk kata: paling sering keluar', h: `<table class="tb"><tr><th>Jenis</th><th>Akhiran</th><th>Tempatnya</th></tr><tr><td>Benda</td><td>-tion, -ment, -ness, -ity, -ance, -er</td><td>setelah <i>the, a, of</i></td></tr><tr><td>Sifat</td><td>-ful, -ous, -ive, -al, -ic, -able</td><td>sebelum benda, setelah <i>be</i></td></tr><tr><td>Keterangan</td><td>-ly</td><td>menerangkan kata kerja atau sifat</td></tr></table>
<div class="ctoh"><p>a <b>rapid</b> change · changed <b>rapidly</b> · a <b>highly</b> <b>unusual</b> case</p></div>
<div class="jebak">Setelah <i>be, become, seem, look, feel, remain</i> pakai <b>kata sifat</b>: <i>The water feels cold.</i></div>`,
cek: [C('"The experiment was ------ successful."', ['surprisingly', 'surprising', 'surprise'], 'Menerangkan kata sifat <i>successful</i>: keterangan.')] },
{ t: 'Tunggal, jamak, tak terhitung', h: `<table class="tb"><tr><th>Dapat dihitung</th><th>Tidak dapat dihitung</th></tr><tr><td>many, few, fewer, a number of, several</td><td>much, little, less, an amount of</td></tr><tr><td>coins, machines, suggestions</td><td>money, equipment, information, advice, furniture, research</td></tr></table>
<p>Petunjuk jamak: <i>one of the, many, several, both, these</i>, angka. Petunjuk tunggal: <i>a, each, every, another</i>.</p>`,
cek: [C('Mana yang salah?', ['many informations', 'a great deal of research', 'fewer accidents'], '<i>Information</i> tak terhitung: <i>much information</i>.')] },
{ t: 'Kata ganti dan artikel', h: `<ul><li>Kata ganti harus cocok dengan bendanya: <i>The ant … <b>its</b></i>, <i>ants … <b>their</b></i>.</li><li><b>its</b> = miliknya, <b>it's</b> = it is.</li><li>Jangan ulang subjek: <s>The Nile, it flows</s> → <i>The Nile flows</i>.</li><li><b>an</b> sebelum <b>bunyi</b> vokal: <i>an hour, an umbrella</i>, tetapi <i>a university, a European city</i>.</li></ul>`,
cek: [C('Mana yang benar?', ['a university', 'an university', 'a hour'], '<i>University</i> diawali bunyi /y/, jadi <i>a</i>. <i>Hour</i> diawali bunyi vokal, jadi <i>an hour</i>.')] },
{ t: 'Pasangan preposisi dan kata serupa', h: `<table class="tb"><tr><th>Dengan</th><th>Pasangan</th></tr><tr><td>in</td><td>interested in, rich in, result in, participate in</td></tr><tr><td>on</td><td>depend on, based on, effect on</td></tr><tr><td>to</td><td>similar to, related to, contribute to, due to</td></tr><tr><td>of</td><td>capable of, consist of, aware of</td></tr><tr><td>for</td><td>responsible for, known for</td></tr><tr><td>from</td><td>different from, prevent … from</td></tr></table>
<p>Kata serupa yang sering ditukar: <i>other / another / others</i>, <i>like / alike</i>, <i>affect / effect</i>, <i>make / do</i>, <i>near / nearly</i>, <i>hard / hardly</i>.</p>`,
cek: [C('"Oil and water are ------- in many ways."', ['alike', 'like', 'likely'], '<i>Alike</i> dipakai setelah <i>be</i> tanpa benda sesudahnya.')] }],
test: { menit: 9, parts: [{ id: 'i09t', type: 'we', t: 'Written Expression', items: [
W('Bentuk kata', 'The [success] launch of the satellite [was watched] [by] millions [of people].', 'A', 'successful', 'Sebelum benda <i>launch</i>: kata sifat.'),
W('Benda tak terhitung', 'The laboratory [has] [many] equipment [that] is [used] only once a year.', 'B', 'much', '<i>Equipment</i> tak terhitung.'),
W('Kata ganti', 'A mother kangaroo [carries] [their] young in a [pouch] [on] her stomach.', 'B', 'her', 'Cocokkan dengan <i>a mother kangaroo … her stomach</i>.'),
W('Preposisi', 'The success [of] a farm [largely] [depends] [of] the quality of its soil.', 'D', 'on', '<i>Depend on</i>.'),
W('Artikel', 'It took [nearly] [a] hour [for] the smoke [to clear].', 'B', 'an', '<i>Hour</i> diawali bunyi vokal.'),
W('Bentuk kata', 'Honey is [one of] [the few] foods that [remain] [safely] to eat for many years.', 'D', 'safe', 'Setelah <i>remain</i> dipakai kata sifat.'),
W('Tunggal atau jamak', '[Several] new [species] of frog were found in [this] [forests].', 'C', 'these', '<i>Forests</i> jamak: <i>these forests</i>.'),
W('Kata serupa', 'The two [brothers] [looked] so [like] that even their teachers [were] confused.', 'C', 'alike', 'Tanpa benda sesudahnya, pakai <i>alike</i>.'),
W('Bentuk kata', 'The [strong] of a rope [depends on] the material [from which] it is [made].', 'A', 'strength', 'Setelah <i>the</i> dan sebelum <i>of</i>: kata benda.'),
W('Kata serupa', '[Some] of the desks [are made] of wood, [while] [another] are made of metal.', 'D', 'others', 'Menggantikan benda jamak: <i>others</i>.'),
W('Benda dapat dihitung', 'There were [less] accidents [on] the highway after [the speed limit] [was lowered].', 'A', 'fewer', '<i>Accidents</i> dapat dihitung.'),
W('Bentuk kata kerja', 'The new [treatment] [prevents] the disease [from] [spread] to other parts of the body.', 'D', 'spreading', '<i>Prevent … from</i> + -ing.'),
W('Subjek ganda', '[Most] maps [they] show north [at] the top [of the page].', 'B', 'tanpa they', 'Subjek <i>most maps</i> sudah ada; <i>they</i> harus dibuang.'),
W('Bentuk kata', 'The old theater was [complete] [destroyed] [by] fire [in 1911].', 'A', 'completely', 'Menerangkan <i>destroyed</i>: keterangan.'),
W('Tunggal atau jamak', 'Every [students] in the program [is required] to spend [a semester] [abroad].', 'A', 'student', '<i>Every</i> diikuti benda tunggal.')] }] } });

MODUL.push({ id: 'i10', jalur: 'itp', n: 10, tahap: 'reading', t: 'Reading (1): gagasan utama, rincian, dan soal EXCEPT', menit: 45,
tujuan: ['Membagi waktu 11 menit per bacaan', 'Menemukan gagasan utama tanpa membaca kata demi kata', 'Mencari rincian dengan kata kunci'],
steps: [
{ t: 'Sebelas menit per bacaan', h: `<p>Lima bacaan dalam 55 menit. Pakai pembagian ini:</p>
<ol><li><b>2–3 menit:</b> baca paragraf pertama utuh, lalu kalimat pertama tiap paragraf.</li><li><b>7 menit:</b> jawab 10 soal, sekitar 40 detik per soal.</li><li><b>1 menit:</b> kembali ke soal yang ditandai.</li></ol>
<p>Teksnya sekitar 300–350 kata, bertema sejarah, sains, atau seni. <b>Semua jawaban ada di teks</b>; tidak perlu pengetahuan khusus.</p>
<div class="tip">Di naskah asli, soal menunjuk <b>nomor baris</b> (<i>in line 12</i>). Di aplikasi ini penunjuknya nomor paragraf, karena panjang baris di layar HP berbeda-beda.</div>`,
cek: [C('Berapa waktu yang wajar untuk satu bacaan dan sepuluh soalnya?', ['Sekitar 11 menit', 'Sekitar 5 menit', 'Sekitar 20 menit'], '55 menit dibagi lima bacaan.')] },
{ t: 'Gagasan utama', h: `<p>Pertanyaannya: <i>What is the passage mainly about? · What is the best title?</i> Kunci harus <b>mencakup semua paragraf</b>.</p>
<table class="tb"><tr><th>Pengecoh</th><th>Cirinya</th></tr><tr><td>Terlalu sempit</td><td>Hanya dibahas di satu paragraf</td></tr><tr><td>Terlalu luas</td><td>Lebih besar dari isi teks</td></tr><tr><td>Tidak dibahas</td><td>Memakai kata dari teks, tetapi isinya lain</td></tr></table>
<p>Kerjakan soal ini <b>terakhir</b>, setelah soal lain membuat Anda paham isinya.</p>`,
cek: [C('Teks membahas asal kopi, penyebarannya, dan dampaknya pada perdagangan. Judul terbaik?', ['The History of Coffee', 'Coffee Growing in Ethiopia', 'World Trade'], '"Ethiopia" terlalu sempit, "World Trade" terlalu luas.')] },
{ t: 'Rincian: cari, jangan ingat', h: `<ol><li>Ambil kata kunci dari soal: nama, angka, istilah.</li><li>Telusuri teks sampai menemukan kata itu atau padanannya.</li><li>Baca satu kalimat sebelum dan sesudahnya.</li></ol>
<p>Urutan soal rincian biasanya <b>searah dengan teks</b>. Kunci memakai kata berbeda: teks <i>expensive and unreliable</i> → kunci <i>costly and undependable</i>.</p>`,
cek: [C('Pilihan yang memakai kata persis seperti di teks …', ['belum tentu benar, periksa maknanya', 'pasti benar', 'pasti salah'], 'Pengecoh sering menyalin kata dari teks dengan makna yang diputar.')] },
{ t: 'Soal NOT dan EXCEPT', h: `<p>Tiga pilihan <b>benar menurut teks</b>, satu tidak. Yang dicari yang <b>tidak</b> ada atau berlawanan.</p>
<ol><li>Cari tiap pilihan di teks dan beri tanda ✓.</li><li>Yang tidak mendapat tanda adalah jawabannya.</li></ol><p>Soal ini memakan waktu. Kalau tergesa, tandai dan kerjakan belakangan.</p>`,
cek: [C('Pada soal EXCEPT, pilihan yang jelas tertulis di teks adalah …', ['bukan jawabannya', 'jawabannya', 'tidak bisa ditentukan'], 'Yang dicari justru yang tidak disebut.')] }],
test: { menit: 11, parts: [{ id: 'i10t', type: 'rp', t: 'The Pencil', paras: [
`The object that English speakers call a lead pencil has never contained lead. In the 1560s, a storm in the north of England is said to have uprooted a large tree, exposing a deposit of an unknown black substance. Shepherds found that it left a dark mark and used it to identify their sheep. Because it looked like lead, it was called "black lead," and more than two centuries passed before a chemist showed that it was a form of carbon. In 1789 it was given the name graphite, from a Greek word meaning "to write."`,
`The graphite from this mine was so pure that it could be sawed into thin sticks, wrapped in string, and used for drawing. It was also valuable for another reason. Molds lined with graphite produced smoother cannonballs, and for this the English government placed guards at the mine and at times flooded it to discourage thieves. Other countries, whose graphite was found only as powder, depended on supplies from England.`,
`This became a serious problem for France in 1794, when the two countries were at war and trade had stopped. The French minister of war turned to Nicolas-Jacques Conté, an officer and inventor, who is said to have solved the problem in a few days. He mixed powdered graphite with clay and water, pressed the paste into narrow forms, and baked it in an oven. Conté's method not only made use of poor graphite but also gave the manufacturer control over the result: the more clay in the mixture, the harder the pencil and the lighter its mark. The same process is used today.`,
`American pencils were considered inferior until the 1840s, when the writer Henry David Thoreau, whose father owned a small pencil factory in Massachusetts, improved the family product by adding clay. Erasers were not attached to pencils until 1858. Teachers objected at first, fearing that students would become careless if mistakes were easy to correct.`], items: [
S('Gagasan utama', 'What is the main topic of the passage?', ['The development of the pencil', 'The discovery of carbon in England', 'The inventions of Nicolas-Jacques Conté', 'The history of writing instruments'], 'Semua paragraf membahas perkembangan pensil. "Writing instruments" terlalu luas.'),
S('Rincian', 'How did shepherds use the black substance?', ['To mark their animals', 'To build fires', 'To write letters', 'To make weapons'], '<i>Used it to identify their sheep.</i>'),
S('Rincian', 'Why was graphite first called "black lead"?', ['It resembled lead.', 'It contained some lead.', 'It was found near a lead mine.', 'It was as heavy as lead.'], '<i>Because it looked like lead.</i>'),
S('Rincian', 'Why did the English government guard the mine?', ['Graphite was useful in making cannonballs.', 'Graphite was needed to make pencils for schools.', 'The mine was in danger of being flooded.', 'The shepherds had claimed to own the mine.'], 'Paragraf 2: cetakan berlapis grafit menghasilkan peluru meriam yang lebih halus.'),
S('Rincian', 'What was the difficulty with graphite found outside England?', ['It existed only as powder.', 'It was too hard to cut.', 'It left a very light mark.', 'It cost too much to transport.'], '<i>Whose graphite was found only as powder.</i>'),
S('KECUALI', 'All of the following were part of Conté\'s process EXCEPT', ['wrapping the mixture in string', 'adding clay to graphite', 'pressing the paste into forms', 'baking the mixture'], 'Membungkus dengan tali adalah cara lama di Inggris (paragraf 2).'),
S('Rincian', 'According to paragraph 3, a pencil with a large amount of clay', ['makes a lighter mark', 'breaks more easily', 'is cheaper to produce', 'must be baked for longer'], '<i>The more clay in the mixture, the harder the pencil and the lighter its mark.</i>'),
S('Rincian', 'How did Thoreau improve American pencils?', ['By changing the mixture used in them', 'By attaching erasers to them', 'By importing graphite from England', 'By building a larger factory'], '<i>Improved the family product by adding clay.</i>'),
S('Rincian', 'Why did teachers object to pencils with erasers?', ['They thought students would take less care.', 'They thought the erasers would damage paper.', 'They thought the pencils were too expensive.', 'They thought students would lose them.'], '<i>Fearing that students would become careless.</i>'),
S('NOT', 'Which of the following is NOT stated in the passage?', ['Graphite pencils are easier to use than pens.', 'France and England were at war in 1794.', 'Graphite is a form of carbon.', 'Thoreau\'s family made pencils.'], 'Perbandingan dengan pena tidak pernah dibahas.')] }] } });

MODUL.push({ id: 'i11', jalur: 'itp', n: 11, tahap: 'reading', t: 'Reading (2): kosakata, rujukan, dan kesimpulan', menit: 45,
tujuan: ['Menebak arti kata dari konteks', 'Menemukan rujukan kata ganti', 'Menarik kesimpulan tanpa melampaui teks'],
steps: [
{ t: 'Kosakata: sekitar sepertiga soal', h: `<p>Pola: <i>The word "X" in paragraph 2 is closest in meaning to …</i></p>
<ol><li>Tutup katanya, baca kalimatnya, isi dengan kata Anda sendiri.</li><li>Pilih pilihan yang paling dekat dengan isian itu.</li><li>Masukkan kembali ke kalimat untuk memeriksa.</li></ol>
<table class="tb"><tr><th>Petunjuk konteks</th><th>Contoh</th></tr><tr><td>Penjelasan</td><td><i>nocturnal, that is, active at night</i></td></tr><tr><td>Lawan</td><td><i>Unlike the <b>arid</b> south, the north is wet.</i></td></tr><tr><td>Contoh</td><td><i>rodents such as mice and squirrels</i></td></tr><tr><td>Sebab-akibat</td><td><i>It was so <b>brittle</b> that it broke at once.</i></td></tr></table>
<div class="jebak">Kata yang sudah dikenal sering diuji dengan <b>arti keduanya</b>: <i>state</i> (keadaan), <i>argument</i> (alasan), <i>practice</i> (kebiasaan).</div>`,
cek: [C('"The rope was so <b>frayed</b> that no one dared to climb it." <i>Frayed</i> berarti …', ['usang dan berjumbai', 'panjang sekali', 'baru dibeli'], 'Tidak ada yang berani memanjat, jadi talinya rusak.')] },
{ t: 'Rujukan kata ganti', h: `<p>Pola: <i>The word "they" in paragraph 3 refers to …</i> Jawabannya hampir selalu <b>sebelum</b> kata ganti itu, di kalimat yang sama atau sebelumnya.</p>
<ol><li>Tentukan tunggal atau jamak.</li><li>Kumpulkan calon benda yang cocok.</li><li>Ganti kata gantinya dengan tiap calon; pilih yang masuk akal.</li></ol>
<div class="ctoh"><p><i>Farmers planted trees beside the fields because <b>they</b> slowed the wind.</i> → yang memperlambat angin: <b>trees</b>.</p></div>`,
cek: [C('"Engineers replaced the pipes because they had begun to leak." <i>They</i> = …', ['the pipes', 'the engineers', 'the leaks'], 'Yang bocor adalah pipanya.')] },
{ t: 'Kesimpulan: satu langkah saja', h: `<p>Pola: <i>It can be inferred that … · The author implies that …</i> Kunci <b>tidak tertulis</b>, tetapi pasti benar bila teksnya benar.</p>
<div class="ctoh"><p>Teks: <i>By 1900 the town had three banks; twenty years earlier it had had none.</i></p><p>Kesimpulan sah: kotanya berkembang antara 1880 dan 1900.<br>Terlalu jauh: penduduknya kaya raya.</p></div>
<p>Hindari pilihan dengan kata mutlak seperti <i>always, never, only, all</i>, kecuali teks memang menyebutnya.</p>`,
cek: [C('"Unlike most owls, this species hunts by day." Kesimpulannya …', ['Kebanyakan burung hantu berburu malam hari', 'Spesies ini tidak bisa melihat di malam hari', 'Semua burung hantu jarang ditemukan'], '<i>Unlike most owls</i> menyiratkan yang lain sebaliknya.')] }],
test: { menit: 11, parts: [{ id: 'i11t', type: 'rp', t: 'Mangrove Forests', paras: [
`Along sheltered tropical coasts, where rivers bring mud to the sea, grow forests that stand with their roots in salt water. The trees, known as mangroves, belong to some seventy species that are not all closely related. What they share is a set of solutions to the problems of life in a place where most plants would <b>perish</b>.`,
`The first problem is salt. Some mangroves block most of it at the roots. Others take it in and then <b>get rid of</b> it through their leaves, which may be covered with tiny white crystals by the end of a dry day. The second is the lack of oxygen in the mud. Many species have roots that grow upward out of the soil like rows of pencils, taking in air at low tide. The third is that seeds dropped into moving water would be carried away. In several species the seed therefore begins to grow while it is still attached to the parent tree. When the young plant finally falls, <b>it</b> may take root within hours.`,
`For a long time mangrove forests were regarded as <b>worthless</b> swamps, and governments encouraged people to clear them for ports, rice fields, and ponds in which shrimp could be raised. By some estimates, a fifth or more of the world's mangroves disappeared between 1980 and 2005. Only as they vanished did their value become clear. Their tangled roots shelter young fish and crabs, on which coastal villages depend. They hold the shore in place and weaken storm waves. They also trap carbon in their waterlogged soil, where it may remain for thousands of years, in amounts several times greater than those stored by an equal area of forest on dry land.`,
`Efforts to replant mangroves have had <b>mixed</b> results. In many places volunteers have set out thousands of seedlings in neat rows, only to find most of them dead within a year, usually because they had been planted too low on the shore, where the water was too deep. Projects that first restore the natural flow of water, and then allow seeds to arrive on their own, have generally done better.`], items: [
S('Kosakata', 'The word "<b>perish</b>" in paragraph 1 is closest in meaning to', ['die', 'flower', 'spread', 'bend'], 'Kebanyakan tanaman tidak bisa hidup di sana: <i>perish</i> = mati.'),
S('Kesimpulan', 'What can be inferred from paragraph 1 about mangroves?', ['Different kinds of trees have adapted in similar ways.', 'All mangroves come from a single ancestor.', 'Mangroves grow best on rocky and windy shores.', 'Mangroves cannot survive near the mouths of rivers.'], 'Tidak semuanya berkerabat dekat, tetapi berbagi solusi yang sama.'),
S('Kosakata', 'The phrase "<b>get rid of</b>" in paragraph 2 is closest in meaning to', ['eliminate', 'collect', 'require', 'imitate'], '<i>Get rid of</i> = membuang.'),
S('Rincian', 'According to paragraph 2, why do some mangrove roots grow upward?', ['To obtain oxygen', 'To avoid salt', 'To catch seeds', 'To reach sunlight'], 'Lumpur kekurangan oksigen, jadi akar mengambil udara saat surut.'),
S('Rujukan', 'The word "<b>it</b>" in paragraph 2 refers to', ['the young plant', 'the parent tree', 'the moving water', 'the soil'], 'Yang jatuh lalu berakar adalah tanaman muda.'),
S('Kosakata', 'The word "<b>worthless</b>" in paragraph 3 is closest in meaning to', ['having no value', 'having no water', 'hard to reach', 'full of danger'], '<i>Worth</i> + <i>less</i> = tidak berharga.'),
S('KECUALI', 'All of the following are mentioned as benefits of mangroves EXCEPT', ['providing wood for ships', 'protecting young fish', 'reducing the force of storms', 'storing carbon in the soil'], 'Kayu untuk kapal tidak disebut.'),
S('Kosakata', 'The word "<b>mixed</b>" in paragraph 4 indicates that the results were', ['partly good and partly bad', 'carefully combined', 'difficult to measure', 'better than expected'], '<i>Mixed results</i> = sebagian berhasil, sebagian gagal.'),
S('Rincian', 'Why did many of the planted seedlings die?', ['They were placed where the water was too deep.', 'They were planted too close to each other.', 'They were eaten by crabs and young fish.', 'They were taken from the wrong species.'], '<i>Planted too low on the shore, where the water was too deep.</i>'),
S('Kesimpulan', 'The author implies that the most successful projects', ['let natural processes do much of the work', 'use the largest number of volunteers', 'plant the seedlings in straight rows', 'replace mangroves with other trees'], 'Memulihkan aliran air lalu membiarkan biji datang sendiri <i>have generally done better</i>.')] }] } });

MODUL.push({ id: 'i12', jalur: 'itp', n: 12, tahap: 'siap', t: 'Strategi waktu, hari-H, dan rencana belajar', menit: 35,
tujuan: ['Mengatur waktu di ketiga bagian', 'Menyusun rencana enam minggu', 'Menguji kecepatan tata bahasa: 20 soal dalam 12 menit'],
steps: [
{ t: 'Target jumlah benar', h: `<p>Dengan tabel latihan yang umum, kira-kira inilah jumlah benar yang dibutuhkan bila ketiga bagian seimbang:</p>
<table class="tb"><tr><th>Target total</th><th>Skor tiap bagian</th><th>Listening (50)</th><th>Structure (40)</th><th>Reading (50)</th></tr><tr><td>500</td><td>50</td><td>±30</td><td>±26</td><td>±33</td></tr><tr><td>530</td><td>53</td><td>±34</td><td>±29</td><td>±37</td></tr><tr><td>550</td><td>55</td><td>±37</td><td>±31</td><td>±40</td></tr><tr><td>575</td><td>57–58</td><td>±40</td><td>±34</td><td>±42</td></tr></table>
<p>Bagian yang kuat bisa menutup bagian yang lemah. Structure paling cepat naik karena polanya terbatas.</p>`,
cek: [C('Bagian mana yang biasanya paling cepat naik lewat latihan pola?', ['Structure', 'Listening', 'Reading'], 'Jenis kesalahannya terbatas dan berulang.')] },
{ t: 'Strategi per bagian', h: `<ul><li><b>Listening:</b> jawab langsung, lalu pakai sisa detik untuk melirik pilihan nomor berikutnya. Terlewat satu? Tebak, jangan dikejar.</li><li><b>Structure:</b> 15 soal pertama ±8 menit, 25 soal berikutnya ±15 menit, sisanya untuk memeriksa.</li><li><b>Reading:</b> 11 menit per bacaan. Mulai dari topik yang paling Anda kenal, tetapi hati-hati menandai nomornya.</li></ul>
<div class="jebak"><b>Lembar jawaban kertas:</b> cocokkan nomor setiap lima soal. Satu baris meleset bisa merusak satu bagian.</div>`,
cek: [C('Anda terlewat satu dialog di Part A. Sebaiknya …', ['menebak dan fokus ke dialog berikutnya', 'terus mengingat dialog tadi', 'mengosongkan jawabannya'], 'Mengejar satu soal sering membuat soal berikutnya ikut hilang.')] },
{ t: 'Rencana enam minggu', h: `<table class="tb"><tr><th>Minggu</th><th>Kegiatan</th></tr><tr><td>1</td><td>Modul 1, lalu Modul 6–7 (Structure)</td></tr><tr><td>2</td><td>Modul 8–9 (Written Expression) dan Soal Ulang</td></tr><tr><td>3</td><td>Modul 2–3 (Part A). Dengarkan 15 dialog setiap hari</td></tr><tr><td>4</td><td>Modul 4–5 (Part B dan C), Modul 10–11 (Reading)</td></tr><tr><td>5</td><td>Simulasi ITP 1 sekali duduk, lalu pelajari semua yang salah</td></tr><tr><td>6</td><td>Soal Ulang, Modul 12, lalu Simulasi ITP 2 beberapa hari sebelum tes</td></tr></table>
<p>Di sela-sela modul, selesaikan tab <b>Structure</b> (60 pola) sekitar 5 pola per hari, tab <b>Listening</b> dan <b>Reading</b> 2 pola per hari, dan hafalkan 10 baris dari <b>Daftar hafalan</b>. Pakai <b>Latihan per bagian</b> untuk membiasakan waktu.</p>
<p>Skor yang paling jujur adalah <b>percobaan pertama</b>. Skor ulang terbantu ingatan.</p>`,
cek: [C('Kapan sebaiknya ITP 2 dikerjakan?', ['Beberapa hari sebelum tes', 'Di hari pertama belajar', 'Setelah tes sebenarnya'], 'Simpan sebagai ukuran kesiapan terakhir, dengan soal yang masih segar.')] },
{ t: 'Hari-H', h: `<ul><li>Bawa kartu identitas asli yang namanya sama dengan pendaftaran, serta alat tulis sesuai petunjuk penyelenggara.</li><li>Datang 30 menit lebih awal, dan duduk di tempat yang suara rekamannya jelas.</li><li>Tidak ada istirahat antarbagian, jadi ke toilet sebelum mulai.</li><li>Isi semua jawaban. Tidak ada pengurangan nilai.</li></ul>
<p>Tes modul ini berupa <b>uji kecepatan</b>: 8 soal Structure dan 12 soal Written Expression dalam 12 menit, sama dengan irama ujian.</p>`,
cek: [C('Lima detik terakhir dan tiga soal belum terjawab. Lakukan …', ['isi semuanya dengan satu huruf yang sama', 'biarkan kosong', 'baca ulang soal pertama'], 'Tebakan masih punya peluang, kosong tidak.')] }],
test: { menit: 12, parts: [
{ id: 'i12a', type: 'st', t: 'Structure', items: [
S('Kata kerja utama', 'The Statue of Liberty ------- to the United States by the people of France.', ['was given', 'giving', 'it was given', 'gave'], 'Patungnya <b>diberikan</b>: pasif, dan menjadi kata kerja utama.'),
S('Klausa keterangan', 'Snakes flick their tongues ------- they are searching for food.', ['when', 'during', 'despite', 'which'], '<i>They are searching</i> klausa, jadi butuh konjungsi <i>when</i>.'),
S('Klausa singkat', 'Animals ------- in caves often have poor eyesight.', ['living', 'live', 'they live', 'are living'], '<i>(that are) living in caves</i>; kata kerja utama <i>have</i>.'),
S('Inversi', 'Not only ------- light, but it also gives off heat.', ['does the bulb produce', 'the bulb produces', 'produces the bulb', 'the bulb does produce'], '<i>Not only</i> di awal kalimat memicu inversi.'),
S('Klausa benda', '------- the pyramids were built is still debated by historians.', ['Exactly how', 'It is how', 'That how', 'Because of'], 'Subjek berupa klausa: <i>Exactly how the pyramids were built</i>.'),
S('Perbandingan', 'Tea is ------- popular drink in the world after water.', ['the most', 'more', 'most of', 'the more'], 'Superlatif: <i>the most popular … in the world</i>.'),
S('Aposisi', 'Rachel Carson, -------, warned the public about the dangers of pesticides.', ['a marine biologist', 'was a marine biologist', 'she was a marine biologist', 'who a marine biologist'], 'Aposisi: frasa benda saja.'),
S('Paralel', 'The new law protects forests, rivers, and -------.', ['wildlife', 'to protect wildlife', 'wild', 'protecting wildlife'], 'Sejajar: tiga kata benda.')] },
{ id: 'i12b', type: 'we', t: 'Written Expression', items: [
W('Kesesuaian subjek', 'The roots of [a] tree usually [spreads] much [farther] than [its] branches.', 'B', 'spread', 'Subjek <i>the roots</i> jamak.'),
W('Bentuk kata', 'Gold is [extreme] [soft] and can be [beaten] into [very thin] sheets.', 'A', 'extremely', 'Menerangkan kata sifat <i>soft</i>.'),
W('Paralel', 'Early sailors [used] the stars, the wind, and [watching] birds [to find] [their] way.', 'B', 'flying', 'Unsur ketiga harus kata benda seperti <i>the stars</i> dan <i>the wind</i>: <i>flying birds</i>, bukan kegiatan <i>watching</i>.'),
W('Perbandingan', 'The Nile is [longer] [that] any [other] river [in Africa].', 'B', 'than', '<i>Longer than</i>.'),
W('Tunggal atau jamak', 'Beethoven continued [to write] music for [many] [year] after he [became] deaf.', 'C', 'years', 'Setelah <i>many</i>: jamak.'),
W('Kata ganti', 'The company sold [its] old computers because [it] [were] too [slow].', 'B', 'they', 'Yang lambat <i>computers</i> (jamak).'),
W('Bentuk kata kerja', 'Sugar [was once] so expensive that [only] the rich [could afford] [buying] it.', 'D', 'to buy', '<i>Afford</i> diikuti <i>to</i> + kata kerja dasar.'),
W('Bentuk kata kerja', '[Bananas] are [rich in] potassium, a mineral [that] helps the muscles [working].', 'D', 'work', '<i>Help</i> + benda + kata kerja dasar.'),
W('Urutan kata', 'No one [knows] exactly [when was] the wheel [first] [used].', 'B', 'when', 'Klausa benda memakai urutan biasa: <i>when the wheel was first used</i>. Bagian <i>when was</i> yang salah tempat.'),
W('Kata jumlah', 'A camel can lose [a large] [number] of water [without] [becoming] ill.', 'B', 'amount', '<i>Water</i> tak terhitung: <i>amount</i>.'),
W('Bentuk kata', 'The [invent] of the printing press [made] books [available] to [ordinary people].', 'A', 'invention', 'Kata benda setelah <i>the</i>.'),
W('Bentuk waktu', 'The volcano [has erupted] [in 1883] and [destroyed] most [of the island].', 'A', 'erupted', 'Waktu lampau yang jelas (<i>in 1883</i>) memakai past tense.')] }] } });
