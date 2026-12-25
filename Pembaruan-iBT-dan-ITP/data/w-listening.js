/* Latihan Listening iBT per bagian: tahap 1 (32 soal), lalu jalur bawah atau atas (15 soal) */
UJIAN.push({ id: 'wl1', latihan: 'listening', nama: 'Latihan Listening 1', tema: '' }, { id: 'wl2', latihan: 'listening', nama: 'Latihan Listening 2', tema: '' });
ujian('wl1').listening = {
router: [
{ id: 'wl1a', type: 'cr', items: [
 R('af_heart', 'What time does the tutoring center open?', ['Not until ten, I think.', 'Yes, it is quite open.', 'In the basement of the library.', 'For about an hour.'], '<i>What time</i>: baru pukul sepuluh. Pilihan ketiga menjawab <i>where</i>, keempat menjawab <i>how long</i>.', 'Jawaban langsung'),
 R('am_michael', 'Have you seen my blue folder anywhere?', ['Did you look under the newspaper?', 'I saw him yesterday.', "Yes, blue has always been my favorite color.", 'Fold it in half.'], 'Bertanya balik sambil memberi petunjuk tempat. <i>Fold</i> hanya mirip bunyi dengan <i>folder</i>.'),
 R('bf_emma', "This coffee machine isn't giving me any change.", ['You should call the number on the front.', "I changed my shirt right before dinner, actually.", 'I drink two cups a day.', 'It opens at eight.'], 'Keluhan: mesin tidak mengeluarkan kembalian. Solusi: telepon nomor yang tertera.'),
 R('am_puck', "You're presenting first tomorrow, aren't you?", ['No, I traded places with Lena.', 'It was a birthday present.', 'The first floor is closed.', "Yes, I was there yesterday."], '<i>Trade places</i> = bertukar giliran, jadi bukan yang pertama. <i>Present</i> pada pilihan kedua berarti hadiah.'),
 R('af_nova', 'Shall I send you the link?', ['That would be great, thanks.', 'It was a missing link.', "I sent it to my mother last week.", 'Yes, you shall not.'], 'Tawaran diterima dengan ucapan terima kasih.', 'Fungsi ujaran'),
 R('bm_george', 'How did you find the new textbook?', ['Clearer than the old one.', 'I found it on the bus.', 'It is on page nine.', 'By next Monday.'], '<i>How did you find …?</i> = bagaimana pendapatmu tentang. Pilihan kedua memakai arti harfiah "menemukan".'),
 R('am_fenrir', "I can't make it to practice tonight.", ["I'll let the coach know.", 'We made it out of wood.', 'Practice makes perfect.', 'It was a long night.'], '<i>Make it</i> = datang. Balasan yang membantu: akan kuberi tahu pelatih.'),
 R('af_bella', 'Should I wear something formal to the interview?', ["It wouldn't hurt.", 'The interview was on television.', 'I wore it last week.', 'He asked me ten questions.'], '<i>It wouldn\'t hurt</i> = tidak ada ruginya, jadi sebaiknya ya.'),
 R('bf_isabella', 'Who should I give this form to?', ["Just leave it in the tray by the window.", "He gave me a ride home after the meeting.", 'It was formed last year.', 'By the end of the week.'], 'Tidak menyebut orang, tetapi tetap menjawab: cukup taruh di baki.'),
 R('am_michael', "Wasn't Professor Kim supposed to be here by now?", ['She just called. Her flight was delayed.', 'She teaches biology and chemistry.', "I'm supposed to be careful.", 'Yes, I can hear you now.'], 'Penanya heran Prof. Kim belum datang. Balasan menjelaskan sebabnya.'),
 R('af_heart', 'Would you like to try the soup or the salad?', ['What do you recommend?', 'Yes, I would like to.', 'I tried to call you.', 'The soup was made yesterday.'], 'Pertanyaan pilihan boleh dibalas dengan meminta saran. <i>Yes</i> tidak menjawab.', 'Fungsi ujaran'),
 R('bm_lewis', 'The elevator is out of order again.', ["Good thing we're only on the second floor.", 'I ordered it online.', 'Put them in order, please.', "It goes all the way up to the tenth floor."], 'Menanggapi masalah dengan sisi baiknya: untung hanya di lantai dua.')] },
{ id: 'wl1b', type: 'cv', t: 'Percakapan: kamera pinjaman', script: [
 ['af_bella', "Hi, I reserved a camera for this weekend, but I only got one battery. Is that normal?"],
 ['am_michael', "You should have two. Let me see. Ah, the second one is still charging in the back."],
 ['af_bella', "Can I wait for it? We're filming outdoors all day tomorrow."],
 ['am_michael', "It needs another hour. We close at six, so come back around five thirty and I'll have it ready."],
 ['af_bella', "Perfect. That gives me time to pick up the tripod."]], items: [
 S('Gagasan utama', "What is the woman's problem?", ['Part of the equipment is missing.', 'Her camera is broken.', 'She forgot to make a reservation.', 'The weather may be bad tomorrow.'], 'Baterai kedua belum diberikan karena masih diisi.'),
 S('Rincian', 'When should the woman return?', ['Shortly before closing time', "At six o'clock tomorrow morning", 'In fifteen minutes', 'After the weekend'], 'Tutup pukul enam, ia diminta datang sekitar 17.30.')] },
{ id: 'wl1c', type: 'cv', t: 'Percakapan: kelas renang', script: [
 ['bf_emma', "I'm thinking of dropping the swimming class."],
 ['am_puck', "Already? It's only been two weeks. Is it too hard?"],
 ['bf_emma', "Not really. It's the time. By the time I've dried my hair, I'm late for economics."],
 ['am_puck', "There's an evening section, you know. My roommate's in it, and he says it's half empty."],
 ['bf_emma', "Oh, I had no idea. I'll ask at the sports office before I do anything."]], items: [
 S('Rincian', 'Why does the woman want to leave the class?', ['It makes her late for another class.', 'It is too difficult for her.', 'The pool is too crowded.', "She does not get along with the teacher."], '<i>It\'s the time … I\'m late for economics</i>. Ia berkata kelasnya tidak terlalu sulit.'),
 S('Prediksi', 'What will the woman probably do?', ['Ask about changing to the evening section', "Drop her economics class instead of swimming", 'Buy a hair dryer', 'Talk to the man\'s roommate'], 'Ia akan bertanya di kantor olahraga tentang kelas malam.')] },
{ id: 'wl1d', type: 'cv', t: 'Percakapan: tiket teater', script: [
 ['am_fenrir', "Did you get the theater tickets?"],
 ['af_nova', "I did, but not for Friday. That was sold out. I got two for Saturday afternoon."],
 ['am_fenrir', "Saturday afternoon? I promised to help my cousin move."],
 ['af_nova', "Oh no. They don't give refunds, but you're allowed to exchange them once. There's a Sunday show."],
 ['am_fenrir', "Sunday works. Let me pay the exchange fee, since it's my fault."]], items: [
 S('Rincian', 'When will the speakers most likely see the play?', ['On Sunday', 'On Friday', 'On Saturday afternoon', 'On Saturday evening'], 'Jumat habis, Sabtu ia berhalangan, lalu <i>Sunday works</i>.'),
 S('Rincian', 'What does the man offer to do?', ['Cover the cost of changing the tickets', 'Ask for his money back', 'Move his cousin\'s furniture on Sunday', 'Buy better seats'], '<i>Let me pay the exchange fee</i>.')] },
{ id: 'wl1e', type: 'an', t: 'Pengumuman kelas sejarah', script: [
 ['bm_lewis', "Before we start, a word about the midterm. Several of you have asked whether it will cover chapter seven. It won't. We're a little behind, so the exam stops at the end of chapter six. The format is the same as last year: ten short questions and one essay. There will be a review session on Wednesday evening, and I strongly suggest you bring your own questions, because I won't be giving a lecture."]], items: [
 S('Rincian', 'What does the professor say about chapter seven?', ['It will not be on the exam.', 'It is the most important chapter.', 'It will be taught by someone else.', 'It should be read before Wednesday.'], '<i>The exam stops at the end of chapter six</i>.'),
 S('Rincian', 'What should students bring to the review session?', ['Things they want to ask', 'A finished essay', 'Last year\'s exam', 'A copy of the lecture'], '<i>Bring your own questions</i> karena tidak ada ceramah.')] },
{ id: 'wl1f', type: 'an', t: 'Pengumuman perpustakaan', script: [
 ['bf_isabella', "Good evening. The library will close in thirty minutes. If you'd like to borrow anything, please come to the front desk now, because the self-service machines are being updated tonight. The study area on the ground floor stays open until midnight as usual, but you'll need your student card to get in after ten."]], items: [
 S('Rincian', 'Why should people go to the front desk?', ['The machines cannot be used.', 'They need new cards.', 'The desk closes at midnight.', 'The books there are free.'], 'Mesin mandiri sedang diperbarui malam ini.'),
 S('Rincian', 'What is true of the ground-floor study area?', ['It can be used after the library closes.', "It is closed tonight because of the repairs.", 'It is open only to staff.', 'It opens at ten.'], '<i>Stays open until midnight as usual</i>.')] },
{ id: 'wl1g', type: 'an', t: 'Pengumuman lomba lari', script: [
 ['am_michael', "Attention, runners. Because of the heat, we're making two changes. The race will begin at seven instead of eight, and there will be an extra water station at the top of the hill. The route itself hasn't changed. Number cards can be picked up tonight at the gym or tomorrow morning from six. If you feel dizzy at any point, stop and look for someone in a yellow shirt."]], items: [
 S('Gagasan utama', 'Why have changes been made to the race?', ['The weather is very hot.', 'Too many people signed up.', 'The hill is being repaired.', 'The gym is closed.'], '<i>Because of the heat</i>.'),
 S('Prediksi', 'What should a runner who feels ill do?', ['Find a helper wearing yellow', 'Go directly to the gym', 'Drink water at the finish line', 'Call the race office'], '<i>Look for someone in a yellow shirt</i>.')] },
{ id: 'wl1h', type: 'tk', t: 'Kuliah: warna daun musim gugur', script: [
 ['af_heart', "Every autumn, people drive for hours to look at leaves that are, essentially, shutting down. Let's talk about what's happening inside them."],
 ['af_heart', "In summer, a leaf is green because it's full of chlorophyll, the substance that captures sunlight. Chlorophyll breaks down constantly, and the tree keeps making more. That costs energy. When the days get shorter, the tree stops replacing it. The green fades, and yellow and orange substances, which were there all summer, finally become visible. So yellow isn't added. It's uncovered."],
 ['af_heart', "Red is different. Red is made fresh in autumn, from sugar trapped in the leaf. Why would a dying leaf make something new? One idea is that red works like sunscreen. It protects the leaf while the tree pulls useful materials, such as nitrogen, back into its branches."],
 ['af_heart', "That's also why the best red years come after sunny days and cool nights. Sun means more sugar, and cool nights keep the sugar in the leaf."]], items: [
 S('Gagasan utama', 'What is the talk mainly about?', ['Why leaves change color in autumn', 'How trees survive a cold winter', 'Why people enjoy traveling in autumn', 'How sunscreen was invented'], 'Pembicara menjelaskan asal warna kuning, jingga, dan merah.'),
 S('Rincian', 'What does the speaker say about yellow substances?', ['They are in the leaf all summer.', 'They are produced in autumn.', 'They protect the leaf from insects.', 'They need cool nights to form.'], '<i>Yellow isn\'t added. It\'s uncovered</i>.'),
 S('Tujuan penyebutan', 'Why does the speaker mention sunscreen?', ['To explain what red color may do for the leaf', 'To warn students about the sun', 'To compare summer and autumn', 'To give an example of a yellow substance'], 'Warna merah diduga melindungi daun saat pohon menarik kembali bahan berguna.'),
 S('Hubungan gagasan', 'What weather produces the brightest red leaves?', ['Sunny days with cool nights', 'Cloudy days with warm nights', 'Heavy rain in early autumn', 'Strong wind after a dry summer'], 'Matahari menghasilkan gula, malam sejuk menahannya di daun.')] },
{ id: 'wl1i', type: 'tk', t: 'Siniar: sejarah pensil', script: [
 ['bm_george', "Welcome back to Everyday Things. Today, the pencil. And let me start with a correction. There is no lead in a lead pencil, and there never was."],
 ['bm_george', "The story begins in the 1500s in the north of England, when a storm is said to have uprooted a tree and exposed a soft black material. Shepherds used it to mark their sheep. People thought it was a kind of lead. In fact, it was graphite, a form of carbon. It was so useful, and so valuable, that the mine was guarded."],
 ['bm_george', "Then came a war. In the 1790s, France was cut off from English graphite. Nicolas-Jacques Conté was asked to find a replacement, and he did it within days, or so the story goes. He mixed poor-quality graphite powder with clay and baked it. And he noticed something. The more clay he used, the harder the pencil became. That's why your pencil has a number or a letter on it today."],
 ['bm_george', "And the yellow paint? In the 1890s, the finest graphite came from Asia, and a maker chose yellow to suggest luxury. Everyone else simply copied."]], items: [
 S('Rincian', 'What mistake did people make about graphite?', ['They believed it was a type of lead.', 'They believed it was dangerous.', 'They thought it came from trees.', 'They thought it was worthless.'], '<i>People thought it was a kind of lead</i>.'),
 S('Hubungan gagasan', 'What led Conté to develop a new kind of pencil?', ['France could not obtain graphite from England.', 'French artists asked for softer pencils.', 'The English mine had run out of graphite.', 'Clay had become too expensive.'], 'Perang memutus pasokan dari Inggris.'),
 S('Rincian', 'What determines how hard a pencil is?', ['The amount of clay in it', 'The color of the paint', 'The age of the graphite', 'The kind of wood around it'], '<i>The more clay he used, the harder the pencil became</i>.'),
 S('Inferensi', 'What does the speaker imply about most yellow pencils?', ['Their color was an imitation of a successful product.', "They write more smoothly than pencils of other colors.", 'They contain graphite from Asia.', 'They are used mostly by artists.'], '<i>Everyone else simply copied</i>.')] }],
lower: [
{ id: 'wl1j', type: 'cr', items: [
 R('af_nova', 'Where can I buy a bus pass?', ['At the window next to the gate.', "It costs about thirty dollars a month.", 'The bus is blue.', 'I passed the exam.'], '<i>Where</i>: loket di sebelah gerbang.', 'Jawaban langsung'),
 R('am_michael', 'Is this seat taken?', ["No, go ahead.", 'I took it to class.', 'Yes, it is a chair.', 'Take two of them.'], 'Menanyakan apakah kursi kosong. <i>No, go ahead</i> = kosong, silakan.', 'Fungsi ujaran'),
 R('bf_emma', 'When did you start learning English?', ['When I was seven.', 'For my new job.', 'With my sister.', 'It starts at nine.'], '<i>When</i>: waktu mulai belajar.', 'Jawaban langsung'),
 R('am_puck', "I'm so tired today.", ['Did you sleep badly?', 'The tire is flat.', 'Today is Tuesday.', 'Good for you.'], 'Tanggapan yang peduli. <i>Tire</i> hanya mirip bunyi.'),
 R('af_bella', 'Can you turn on the light, please?', ["Sure, where's the switch?", 'It is very light.', 'Turn left here.', 'I like bright colors.'], 'Menyanggupi sambil bertanya letak saklarnya.', 'Fungsi ujaran'),
 R('bm_george', 'Did you enjoy the film?', ['I fell asleep in the middle.', "It starts at eight this evening.", 'I filmed my cat.', 'Two tickets, please.'], 'Tertidur di tengah film berarti tidak terlalu menikmati.'),
 R('af_heart', "Let's meet in front of the library.", ['OK, see you there.', 'I read it already.', 'The library has two floors.', 'Nice to meet you.'], 'Ajakan diterima.', 'Fungsi ujaran')] },
{ id: 'wl1k', type: 'cv', t: 'Percakapan: di toko buku', script: [
 ['am_michael', "Excuse me, do you have this book in a cheaper copy?"],
 ['af_nova', "Let me check. Yes, there's a used one for twelve dollars."],
 ['am_michael', "Great. Is it in good condition?"],
 ['af_nova', "There's some writing in it, but all the pages are there."],
 ['am_michael', "That's fine. I'll take it."]], items: [
 S('Rincian', 'What does the man want?', ['A book at a lower price', 'A book with no writing in it', 'A job in the bookstore', 'A notebook'], '<i>In a cheaper copy</i>.'),
 S('Rincian', 'What is wrong with the book?', ['Someone has written in it.', 'Some pages are missing.', 'It is the wrong book.', 'It is too old to read.'], '<i>There\'s some writing in it</i>; semua halamannya lengkap.')] },
{ id: 'wl1l', type: 'cv', t: 'Percakapan: ulang tahun', script: [
 ['bf_emma', "It's Hugo's birthday on Friday. Should we make a cake?"],
 ['am_fenrir', "He doesn't like cake. What about pizza?"],
 ['bf_emma', "Good idea. I'll order it. Can you buy the drinks?"],
 ['am_fenrir', "Sure. And I'll ask Mina to bring her guitar."]], items: [
 S('Rincian', 'What will they eat on Friday?', ['Pizza', 'Cake', 'Sandwiches', 'Ice cream'], 'Hugo tidak suka kue, jadi pizza.'),
 S('Rincian', 'What will the man buy?', ['Drinks', 'A guitar', 'Pizza', 'A present'], '<i>Can you buy the drinks? — Sure</i>.')] },
{ id: 'wl1m', type: 'an', t: 'Pengumuman kereta', script: [
 ['af_bella', "Attention, please. The ten fifteen train to Oakdale is running twenty minutes late. It will now leave from platform four, not platform two. We're sorry for the delay. Passengers may get free hot drinks at the café near the entrance."]], items: [
 S('Rincian', 'What has changed besides the time?', ['The platform', 'The price of the ticket', 'The final station', 'The number of the train'], '<i>Platform four, not platform two</i>.'),
 S('Rincian', 'What can passengers get for free?', ['Something hot to drink', "A ticket for the next train", 'A newspaper', 'A taxi ride'], '<i>Free hot drinks at the café</i>.')] },
{ id: 'wl1n', type: 'an', t: 'Pengumuman kunjungan museum', script: [
 ['am_michael', "OK, class, tomorrow is our trip to the science museum. Please be here at eight thirty. Bring a jacket, because the museum is cold. You don't need lunch money. We will eat together, and the school will pay. Don't forget your permission slip. Without it, you can't come."]], items: [
 S('Rincian', 'Why should students bring a jacket?', ['The museum is cold.', 'It will rain tomorrow.', 'They will eat outside.', 'The bus has no windows.'], '<i>Because the museum is cold</i>.'),
 S('Rincian', 'What must every student have?', ['A permission slip', 'Money for lunch', 'A museum ticket', 'A notebook'], '<i>Without it, you can\'t come</i>.')] }],
upper: [
{ id: 'wl1o', type: 'cr', items: [
 R('bm_lewis', "I wouldn't put too much weight on that survey.", ['Because so few people answered it?', 'I weighed it this morning.', "It was too heavy to carry by myself.", 'Yes, I surveyed the land.'], '<i>Put weight on</i> = menganggap penting. Balasan menebak alasan surveinya lemah.'),
 R('bf_isabella', 'Any chance you could look over my cover letter before noon?', ["I'm in meetings until one, I'm afraid.", "The letter came yesterday with the other mail.", 'I looked over the wall.', 'There is a good chance of rain.'], 'Rapat sampai pukul satu berarti tidak bisa sebelum tengah hari.'),
 R('am_puck', 'So the grant came through after all!', ["I know, I'd nearly given up on it.", 'It went through the window.', "Yes, after all of the others had left.", 'We granted him permission.'], '<i>Came through</i> = akhirnya disetujui. Balasannya lega karena sudah hampir putus asa.')] },
{ id: 'wl1p', type: 'cv', t: 'Percakapan: data yang aneh', script: [
 ['bf_emma', "Did you see the numbers from the last run? The third sample is way off."],
 ['bm_george', "I saw. My first thought was to leave it out, but I don't think we can just do that."],
 ['bf_emma', "Not without a reason, no. I went back to the notebook, though. The heater was replaced that morning, and nobody tested the new one."],
 ['bm_george', "So it might not be the sample at all. Then let's run the same sample again with a thermometer in it."],
 ['bf_emma', "And if it comes out normal, we report both results and explain what happened."]], items: [
 S('Inferensi', 'What do the speakers suspect caused the strange result?', ['A piece of equipment that had not been checked', 'A sample that had been mislabeled', 'A mistake in the calculations', 'A student who did not follow instructions'], 'Pemanas baru belum diuji.'),
 S('Sikap dan maksud', 'What do the speakers agree about?', ['Results should not be removed without an explanation.', 'The third sample should be thrown away.', "The experiment was a waste of time from the beginning.", 'The new heater should be returned.'], '<i>Not without a reason</i>, dan keduanya akan melaporkan kedua hasil.')] },
{ id: 'wl1q', type: 'cv', t: 'Percakapan: tawaran asisten riset', script: [
 ['am_fenrir', "Professor Adler offered me the research assistant position."],
 ['af_heart', "That's wonderful! You don't look very happy about it, though."],
 ['am_fenrir', "It starts in June, and I'd already accepted a place on the field project in Peru."],
 ['af_heart', "Have you told her that? She was on that project herself for years. She might hold the position until you're back."],
 ['am_fenrir', "I assumed I'd have to turn one of them down. I suppose there's no harm in asking."]], items: [
 S('Gagasan utama', "What is the man's difficulty?", ['Two opportunities take place at the same time.', 'He was not chosen for a position.', 'He does not get along with Professor Adler.', 'He cannot pay for a trip to Peru.'], 'Posisi asisten mulai Juni, bersamaan dengan proyek di Peru.'),
 S('Inferensi', 'Why does the woman mention Professor Adler\'s past?', ['To suggest that she will understand his situation', 'To explain why she is famous', "To warn him that the project is not well organized", 'To show that she is too busy'], 'Ia pernah ikut proyek itu, jadi mungkin mau menunggu.')] },
{ id: 'wl1r', type: 'tk', t: 'Kuliah: efek kepemilikan', script: [
 ['am_michael', "Here's a simple experiment. Half of a class is given coffee mugs. The other half gets nothing. Then a market opens. Owners name the lowest price they'd accept, and the others name the highest price they'd pay. In theory, the two numbers should be close. After all, the mugs were handed out at random."],
 ['am_michael', "They aren't close. In the well-known version from 1990, owners wanted roughly twice as much as buyers were willing to give. Very few mugs changed hands. Richard Thaler had already given this a name: the endowment effect. Merely owning something makes us value it more."],
 ['am_michael', "Why? The usual explanation is that losses hurt more than equal gains please. Giving up the mug feels like a loss."],
 ['am_michael', "But I'd urge a little caution. When John List studied people who trade sports cards, he found that the effect was much weaker among experienced dealers. They'd learned to see objects as things that pass through their hands. So perhaps it isn't a fixed feature of the mind. It may be something that practice can wear away."]], items: [
 S('Gagasan utama', 'What is the talk mainly about?', ['How ownership changes the value people give to things', 'How to run a successful market', 'Why coffee mugs are a popular gift', "How stores decide which prices will attract more buyers"], '<i>Merely owning something makes us value it more</i>.'),
 S('Rincian', 'What was surprising about the mug experiment?', ['Sellers asked for much more than buyers offered.', 'Nobody wanted to own a mug.', 'Buyers paid more than the mugs were worth.', 'Most of the mugs were sold quickly.'], 'Pemilik meminta sekitar dua kali lipat, sehingga sedikit yang berpindah tangan.'),
 S('Tujuan penyebutan', 'Why does the speaker mention dealers of sports cards?', ['To show that the effect can become weaker', 'To give an example of a risky business', 'To prove that losses hurt more than gains please', 'To explain how the mugs were sold'], 'Pedagang berpengalaman hampir tidak terpengaruh.'),
 S('Sikap dan maksud', 'What is the speaker\'s view of the endowment effect?', ['It is real, but it may depend on experience.', 'It has been shown to be false.', 'It is found only among students.', 'It is stronger than most people believe.'], '<i>I\'d urge a little caution … perhaps it isn\'t a fixed feature</i>.')] },
{ id: 'wl1s', type: 'tk', t: 'Kuliah: lensa mercusuar', script: [
 ['bf_isabella', "Around 1820, a ship approaching the French coast at night had a problem. The lighthouses were there, but their light was weak. Most of it went up into the sky or down onto the rocks. Mirrors helped a little, but they absorbed about half of the light."],
 ['bf_isabella', "The obvious answer was a lens. A lens big enough for a lighthouse, however, would have been enormously thick and heavy, and the thick glass would have absorbed light as well. Augustin Fresnel saw a way out. A lens bends light at its surface. The glass in the middle does almost nothing. So he removed it. He kept only the curved surfaces and arranged them in rings, like steps around a central circle."],
 ['bf_isabella', "The result was thin, and it was astonishing. A single lamp could be seen more than thirty kilometers away. Within a few decades, there were Fresnel lenses on coasts around the world."],
 ['bf_isabella', "They haven't gone away, by the way. Look at the flat plastic sheet some people use to enlarge a page. You'll see the rings."]], items: [
 S('Rincian', 'What was wrong with the mirrors used in early lighthouses?', ['They wasted much of the light.', 'They were too heavy to lift.', 'They broke in storms.', 'They pointed toward the rocks.'], '<i>They absorbed about half of the light</i>.'),
 S('Rincian', 'What was Fresnel\'s key insight?', ['Only the surface of a lens is needed to bend light.', "A thicker piece of glass always produces a stronger light.", 'Two lamps are better than one.', 'Plastic is lighter than glass.'], 'Bagian tengah kaca hampir tidak berguna, jadi dibuang.'),
 S('Rincian', 'How does the speaker describe the shape of the lens?', ['As a set of rings like steps', 'As a large hollow ball', 'As two mirrors facing each other', 'As a thick block of glass'], '<i>Arranged them in rings, like steps around a central circle</i>.'),
 S('Tujuan penyebutan', 'Why does the speaker mention a flat plastic sheet?', ['To show that the idea is still in use', 'To explain why glass was replaced', 'To describe how lighthouses are cleaned', 'To recommend a product to students'], '<i>They haven\'t gone away</i> diikuti contoh masa kini.')] }]
};
ujian('wl2').listening = {
router: [
{ id: 'wl2a', type: 'cr', items: [
 R('bf_emma', 'Which building is the art department in?', ['The one with the red doors.', "I took an art class last year.", 'They built it in May.', 'It departs at noon.'], '<i>Which building</i>: yang berpintu merah. <i>Departs</i> hanya mirip bunyi dengan <i>department</i>.', 'Jawaban langsung'),
 R('am_michael', 'Do you know if the pharmacy is still open?', ['It closed ten minutes ago.', 'I still have a headache.', 'Yes, I know the farmer.', 'Keep it open, please.'], 'Tutup sepuluh menit lalu, jadi sudah tidak buka.', 'Jawaban langsung'),
 R('af_nova', 'My flight leaves at five in the morning.', ['You had better take a taxi, then.', "The morning class is already full.", 'I left it on the plane.', 'Five of them, please.'], 'Pagi sekali belum ada angkutan umum, jadi sarannya naik taksi.'),
 R('am_fenrir', "You haven't by any chance seen Rosa, have you?", ['She was heading to the gym a minute ago.', 'Roses need a lot of water.', "There is almost no chance of snow tonight.", 'I saw it on television.'], 'Memberi petunjuk keberadaan Rosa. <i>Roses</i> hanya mirip bunyi.'),
 R('af_heart', 'How about going over the slides one more time?', ["I think we've done enough.", 'The slide is in the playground.', "I'm going to France.", 'It was about whales.'], 'Usul ditolak halus: sudah cukup.', 'Fungsi ujaran'),
 R('bm_george', "I don't see how anyone could finish this in an hour.", ['It does seem like a lot.', 'I can see it from here.', 'The clock is on the wall.', 'He finished his soup.'], 'Keluhan tugas terlalu banyak, ditanggapi dengan setuju.'),
 R('af_bella', 'Are you coming to the lake with us or staying here?', ['It depends on the weather.', 'Yes, I am.', 'The lake is very deep.', 'We stayed for a week.'], 'Pertanyaan pilihan: jawabannya bergantung cuaca. <i>Yes</i> tidak memilih.', 'Fungsi ujaran'),
 R('am_puck', 'Would it be all right if I turned in the form tomorrow?', ['As long as it arrives before noon.', "Turn right at the corner by the bank.", 'The form has two pages.', 'I was all right yesterday.'], 'Diizinkan dengan syarat sebelum tengah hari.', 'Fungsi ujaran'),
 R('bf_isabella', 'I heard you moved off campus.', ['Yes, the rent was half the price.', 'I heard it too, very clearly.', 'We moved the table.', 'The campus is beautiful.'], 'Membenarkan sambil memberi alasan pindah.'),
 R('bm_lewis', "Why isn't the projector working?", ["Someone must have unplugged it.", 'He works on Fridays.', "The project is due at the end of May.", 'Because I like films.'], 'Menduga sebabnya: kabelnya dicabut. <i>Project</i> hanya mirip bunyi.', 'Jawaban langsung'),
 R('am_michael', 'That was the best lecture so far this year.', ['She really knows how to tell a story.', 'It is not far from here.', 'The lecture is on the second floor.', 'It happens once a year.'], 'Setuju dengan pujian sambil memberi alasan.'),
 R('af_nova', 'Could I get you anything from the store?', ["I'm good, thanks.", 'I stored it in the garage.', 'Yes, I got there early.', 'Anything is possible.'], '<i>I\'m good</i> = tidak usah, terima kasih.', 'Fungsi ujaran')] },
{ id: 'wl2b', type: 'cv', t: 'Percakapan: paket yang hilang', script: [
 ['am_puck', "I got a message that my package arrived yesterday, but it isn't on the shelf."],
 ['bf_isabella', "What's your last name? ... Here it is. It was too big for the shelf, so it's in the storage room."],
 ['am_puck', "That makes sense. It's a desk chair."],
 ['bf_isabella', "I can't leave the counter alone, I'm afraid. My coworker gets back at two. Could you come then?"],
 ['am_puck', "I have a lab at two. Would three thirty be all right?"],
 ['bf_isabella', "Fine. We're here until five."]], items: [
 S('Rincian', 'Why was the package not on the shelf?', ['It is too large.', 'It was sent to the wrong address.', 'It has not arrived yet.', 'Someone else picked it up.'], '<i>It was too big for the shelf</i>.'),
 S('Rincian', 'When will the man get his package?', ['At three thirty', 'At two', 'At five', 'Tomorrow morning'], 'Pukul dua ia ada praktikum, jadi 15.30.')] },
{ id: 'wl2c', type: 'cv', t: 'Percakapan: presentasi kelompok', script: [
 ['af_heart', "I've been thinking about our presentation. Twenty slides in ten minutes is too many."],
 ['am_michael', "I was worried about that too. What if we cut the history part?"],
 ['af_heart', "I'd rather keep that. It's the only part people will remember. The tables of numbers, on the other hand..."],
 ['am_michael', "Fair point. We could put those on a handout."],
 ['af_heart', "Exactly. I'll make the handout tonight if you shorten the slides."]], items: [
 S('Rincian', 'What will the speakers do with the tables of numbers?', ['Give them to the audience on paper', 'Put them on more slides', 'Read them aloud', "Remove them from the talk completely"], '<i>Put those on a handout</i>.'),
 S('Rincian', 'What does the woman think about the history part?', ['It is the most memorable part.', 'It is too long.', 'It should be on a handout.', 'It contains mistakes.'], '<i>The only part people will remember</i>.')] },
{ id: 'wl2d', type: 'cv', t: 'Percakapan: kebun kampus', script: [
 ['bf_emma', "Are you still looking for people to help in the campus garden?"],
 ['bm_lewis', "Always. Have you done any gardening?"],
 ['bf_emma', "Honestly? I've killed every plant I ever owned."],
 ['bm_lewis', "Then you'll fit right in. Half of us started that way. We meet on Saturdays at nine, and the first thing you'll learn is when not to water."],
 ['bf_emma', "Ha! OK, I'll be there. Do I need gloves?"],
 ['bm_lewis', "We have plenty. Just wear old shoes."]], items: [
 S('Sikap dan maksud', 'What does the man mean when he says, "Then you\'ll fit right in"?', ['Many members also began without experience.', 'The garden has enough space for her plants.', 'The gloves are the right size.', 'She arrived at the right time.'], '<i>Half of us started that way</i>.'),
 S('Rincian', 'What should the woman bring or wear?', ['Old shoes', 'Gloves', 'A watering can', 'Her own plants'], 'Sarung tangan sudah tersedia; <i>just wear old shoes</i>.')] },
{ id: 'wl2e', type: 'an', t: 'Pengumuman jaringan internet', script: [
 ['am_michael', "This is a message for everyone in East Hall. The internet will be switched off tonight from one to four in the morning so that we can install faster equipment. If you have an assignment to submit online, please don't leave it until the last minute. The computers in the library won't be affected. After four, you may need to enter your password again."]], items: [
 S('Gagasan utama', 'Why will the internet be switched off?', ['To make it faster', 'To save electricity', 'To stop students from staying up late', 'To repair the library computers'], '<i>So that we can install faster equipment</i>.'),
 S('Rincian', 'What might students have to do after four o\'clock?', ['Sign in again', 'Buy new equipment', 'Go to the library', 'Restart their assignments'], '<i>Enter your password again</i>.')] },
{ id: 'wl2f', type: 'an', t: 'Pengumuman tugas wawancara', script: [
 ['af_bella', "Let me clear up one thing about the interview assignment. You need to interview someone over sixty about their first job. It can be a relative, but it can't be someone you work with now. Please record the conversation, but don't send me the recording. I only want your two-page summary. And ask for permission before you press the button. That's not just polite, it's required."]], items: [
 S('Rincian', 'Whom may students interview?', ['A grandparent', 'A classmate', 'A current coworker', 'A child'], 'Di atas enam puluh tahun, kerabat boleh, rekan kerja saat ini tidak.'),
 S('Rincian', 'What should students hand in?', ['A written summary', 'A recording', 'A list of questions', 'A signed photograph'], '<i>I only want your two-page summary</i>.')] },
{ id: 'wl2g', type: 'an', t: 'Pengumuman tur observatorium', script: [
 ['bm_george', "Good evening and welcome to the observatory. It's cloudy at the moment, so we'll do things in a different order. First, there's a short film downstairs. By the time it's over, the sky should be clear enough for the telescope. If it isn't, your ticket will be good for any other Friday this season. Please switch your phones off now. Even a small screen makes it harder for everyone's eyes to adjust to the dark."]], items: [
 S('Rincian', 'Why will visitors see the film first?', ['The sky is not clear yet.', 'The telescope is broken.', 'Some visitors are late.', 'The film explains the rules.'], '<i>It\'s cloudy at the moment</i>.'),
 S('Rincian', 'Why should phones be switched off?', ['Their light makes it hard to see in the dark.', 'Their sound disturbs the film.', 'They damage the telescope.', "Photographs are not allowed inside the building."], '<i>Even a small screen makes it harder for everyone\'s eyes to adjust</i>.')] },
{ id: 'wl2h', type: 'tk', t: 'Kuliah: perangko pertama', script: [
 ['bf_emma', "Before 1840, if someone in Britain wrote to you, you paid for the letter, not the writer. The price depended on the distance and on the number of sheets. It was high, and people found ways around it."],
 ['bf_emma', "Here's one trick. A traveler would write a small mark on the outside of the letter, meaning, say, 'I arrived safely.' The family looked at the mark, understood the message, and refused to accept the letter. No payment. The post office had done all that work for nothing."],
 ['bf_emma', "A reformer named Rowland Hill studied the costs and found something surprising. Distance hardly mattered. Most of the expense came from handling and collecting money at the door. So he proposed one low price for the whole country, paid in advance by the sender. The proof of payment was a small piece of paper with glue on the back."],
 ['bf_emma', "In the first year, the number of letters more than doubled. It took longer than Hill had promised for the post office to earn its money back, but the idea spread around the world."]], items: [
 S('Rincian', 'Before 1840, who usually paid for a letter?', ['The person who received it', 'The person who wrote it', 'The government', 'The person who delivered it'], '<i>You paid for the letter, not the writer</i>.'),
 S('Tujuan penyebutan', 'Why does the speaker describe a mark on the outside of a letter?', ['To show how people avoided paying', 'To explain how letters were sorted', 'To describe the first stamp', 'To show that few people could read'], 'Keluarga membaca tandanya lalu menolak surat.'),
 S('Rincian', 'What did Rowland Hill discover?', ['Carrying letters a long way cost little.', 'People wrote fewer letters than before.', 'Stamps were expensive to print.', 'Most letters were lost.'], '<i>Distance hardly mattered</i>; biaya terbesar ada di penanganan.'),
 S('Inferensi', 'What can be inferred about the post office after 1840?', ['It did not make as much money at first as Hill expected.', 'It delivered fewer letters than before.', 'It returned to the old system.', "It charged more for letters that had to travel a long way."], '<i>It took longer than Hill had promised … to earn its money back</i>.')] },
{ id: 'wl2i', type: 'tk', t: 'Siniar: mengapa menguap menular', script: [
 ['am_puck', "I'm going to do something unfair. Yawn. ... There. In the next few minutes, a good number of you will yawn too. Some people yawn just from reading the word."],
 ['am_puck', "So why is it catching? Let's clear away the old answer first. Many of us learned at school that yawning brings extra oxygen to the blood. In the 1980s, the psychologist Robert Provine tested that. He had students breathe air with extra oxygen. They yawned just as much."],
 ['am_puck', "As for catching a yawn, small children don't do it. It appears at around the age of four or five, roughly when children learn to read other people's feelings. That led some researchers to connect it with empathy. And a few studies found that we catch yawns more easily from family than from strangers."],
 ['am_puck', "But I should be honest. Other studies found no link with empathy at all. So for now, the best answer is that we know who yawns, and when. We're still working on why."]], items: [
 S('Rincian', 'What did Robert Provine\'s experiment show?', ['Extra oxygen did not reduce yawning.', 'Yawning brings oxygen to the blood.', 'Students yawn more than other people.', 'Reading makes people sleepy.'], '<i>They yawned just as much</i>.'),
 S('Rincian', 'What is true of very young children?', ['They do not catch yawns from others.', 'They yawn more than adults.', 'They yawn only when they are hungry.', 'They understand the feelings of others well.'], 'Baru muncul di usia sekitar empat atau lima tahun.'),
 S('Tujuan penyebutan', 'Why does the speaker mention family members?', ['As evidence for a link with empathy', 'To show that yawning is inherited', 'To explain how children learn to yawn', 'To give an example of tired people'], 'Lebih mudah tertular dari keluarga mendukung gagasan empati.'),
 S('Sikap dan maksud', 'What is the speaker\'s attitude toward the empathy explanation?', ['He thinks it has not been proved.', 'He is sure that it is correct.', 'He finds it foolish.', 'He believes it applies only to children.'], '<i>I should be honest. Other studies found no link</i>.')] }],
lower: [
{ id: 'wl2j', type: 'cr', items: [
 R('af_heart', 'How much are these apples?', ['Two dollars a kilo.', 'They are very sweet.', 'About ten of them.', 'I ate one already.'], '<i>How much</i> menanyakan harga.', 'Jawaban langsung'),
 R('am_puck', 'Whose jacket is this?', ["I think it's Maria's.", 'It is very warm.', 'On the chair.', 'I bought a jacket.'], '<i>Whose</i> menanyakan pemilik.', 'Jawaban langsung'),
 R('bf_emma', 'I forgot my pen.', ['Here, use mine.', 'It is a red pen.', 'I remember him.', 'Open the door.'], 'Menawarkan solusi.'),
 R('bm_george', 'Do you want some more tea?', ["No, thanks. I'm fine.", 'I wanted to go home.', 'There are more people today.', 'It is on the stove.'], 'Menolak tawaran dengan sopan.', 'Fungsi ujaran'),
 R('af_nova', 'What did the teacher say?', ['The test is next week.', 'She is from Canada.', 'She said it loudly.', 'I sat next to her.'], 'Menyampaikan isi ucapan guru.', 'Jawaban langsung'),
 R('am_michael', "I'm sorry I'm late.", ["Don't worry, we just started.", 'It is a late lunch.', 'I was sorry to hear that.', 'See you later.'], 'Menerima permintaan maaf.', 'Fungsi ujaran'),
 R('af_bella', 'Is it going to rain this afternoon?', ['Take an umbrella, just in case.', 'It was sunny yesterday.', 'After noon, I had a class.', 'The train is late.'], 'Saran membawa payung berarti mungkin hujan. <i>Train</i> hanya mirip bunyi.')] },
{ id: 'wl2k', type: 'cv', t: 'Percakapan: di klinik kampus', script: [
 ['af_nova', "Hello. I'd like to see a nurse. I have a sore throat."],
 ['am_michael', "Do you have an appointment?"],
 ['af_nova', "No, I don't. Is that a problem?"],
 ['am_michael', "Not at all, but you'll have to wait about forty minutes. You can also come back at three. It's quieter then."],
 ['af_nova', "I'll come back at three. Thank you."]], items: [
 S('Rincian', 'Why does the woman want to see a nurse?', ['Her throat hurts.', 'She has a headache.', 'She needs a new card.', 'She cut her hand.'], '<i>I have a sore throat</i>.'),
 S('Rincian', 'What will the woman do?', ['Return in the afternoon', 'Wait for forty minutes', 'Call a doctor', 'Go to another clinic'], '<i>I\'ll come back at three</i>.')] },
{ id: 'wl2l', type: 'cv', t: 'Percakapan: tugas bahasa', script: [
 ['am_fenrir', "Did you finish the Spanish homework?"],
 ['af_heart', "Almost. I don't understand number five."],
 ['am_fenrir', "I had trouble with that one too. Let's ask Diego. He grew up in Mexico."],
 ['af_heart', "Good idea. He's usually in the café after lunch."]], items: [
 S('Rincian', 'What do both speakers find difficult?', ['One question in their homework', 'The food in the café', 'Finding Diego\'s room', 'Speaking in front of the class'], 'Nomor lima.'),
 S('Inferensi', 'Why do they want to ask Diego?', ['He speaks Spanish well.', 'He wrote the homework.', 'He works in the café.', 'He is their teacher.'], 'Ia besar di Meksiko, jadi bahasa Spanyolnya baik.')] },
{ id: 'wl2m', type: 'an', t: 'Pengumuman toko', script: [
 ['bf_isabella', "Good afternoon, shoppers. The store will close at eight tonight because of the holiday. All bread and cakes are half price until then. Tomorrow we will be closed all day. We open again on Monday at the usual time, nine o'clock."]], items: [
 S('Rincian', 'What can shoppers buy at half price?', ['Bread', 'Fruit', 'Drinks', 'Holiday cards'], '<i>All bread and cakes are half price</i>.'),
 S('Rincian', 'When will the store open again?', ['On Monday', 'Tomorrow', 'At eight tonight', 'On Sunday morning'], '<i>We open again on Monday</i>.')] },
{ id: 'wl2n', type: 'an', t: 'Pengumuman kelas musik', script: [
 ['am_puck', "Hi, everyone. I have good news. Our concert is not in this room. It will be in the big hall, because so many people want to come. Please be there at six, one hour before the concert. Wear black trousers and a white shirt. And practice the last song at home!"]], items: [
 S('Rincian', 'Why was the concert moved?', ['Many people want to see it.', 'The room is too dark.', "The piano in the room is broken.", 'The date was changed.'], '<i>Because so many people want to come</i>.'),
 S('Rincian', 'What time does the concert begin?', ['At seven', 'At six', 'At five', 'At eight'], 'Datang pukul enam, <i>one hour before the concert</i>: mulai pukul tujuh.')] }],
upper: [
{ id: 'wl2o', type: 'cr', items: [
 R('am_michael', "I'm on the fence about graduate school.", ['What would make you decide either way?', "The fence behind the school needs painting.", 'I graduated in June.', 'The school is behind the park.'], '<i>On the fence</i> = belum bisa memutuskan. Balasan membantu ia menimbang.'),
 R('bf_emma', "If I'd known the lecture was being recorded, I'd have stayed in bed.", ["You can still watch it again before the exam, though.", "The bed in my new room is a lot more comfortable, too.", 'He broke a world record.', 'Yes, I know the lecturer.'], 'Ia menyesal datang. Balasan memberi sisi baik: rekamannya bisa ditonton lagi.'),
 R('bm_lewis', 'You could have told me the reading was optional.', ['I only found out this morning myself.', 'I told him a story.', "There are three options on the last page.", 'Reading is good for you.'], 'Teguran halus dijawab dengan pembelaan: ia sendiri baru tahu.')] },
{ id: 'wl2p', type: 'cv', t: 'Percakapan: ulasan artikel', script: [
 ['af_nova', "How's the review coming along?"],
 ['bm_george', "Slowly. The book's well written, but the author never says where his figures come from."],
 ['af_nova', "That's a serious problem in a history of prices."],
 ['bm_george', "It is. I don't want to be unkind, though. It's his first book."],
 ['af_nova', "You can be generous about the style and still be firm about the sources. Readers need to know."],
 ['bm_george', "You're right. I'll open with what works, and then I won't soften the rest."]], items: [
 S('Rincian', 'What is the man\'s main criticism of the book?', ['It does not identify the sources of its data.', 'It is poorly written.', 'It is too short.', "It repeats large parts of the author's earlier work."], '<i>Never says where his figures come from</i>.'),
 S('Prediksi', 'How will the man write his review?', ['He will praise the style and state the problem clearly.', "He will avoid mentioning the problem to protect the author.", 'He will ask the woman to write it.', 'He will criticize the style of the book.'], '<i>Open with what works, and then I won\'t soften the rest</i>.')] },
{ id: 'wl2q', type: 'cv', t: 'Percakapan: jadwal laboratorium', script: [
 ['am_fenrir', "I see the microscope's booked solid through next Thursday."],
 ['bf_isabella', "By one person, if you look closely. She reserves every morning just in case."],
 ['am_fenrir', "Is that allowed?"],
 ['bf_isabella', "Technically. But if a slot isn't used in the first fifteen minutes, anyone can take it. Hardly anybody knows that."],
 ['am_fenrir', "So I should just show up at a quarter past eight?"],
 ['bf_isabella', "I would. But I'd also have a word with her. She probably has no idea she's in the way."]], items: [
 S('Rincian', 'What rule does the woman explain?', ['An unused reservation can be taken over by others.', 'Each person may reserve only one morning.', 'Reservations must be made on Thursday.', 'The microscope may not be used before nine.'], '<i>If a slot isn\'t used in the first fifteen minutes, anyone can take it</i>.'),
 S('Sikap dan maksud', 'What does the woman think of the person who books every morning?', ['She does not realize she is causing a problem.', "She is trying to keep other people out of the lab.", 'She should lose her place in the lab.', 'She works harder than anyone else.'], '<i>She probably has no idea she\'s in the way</i>.')] },
{ id: 'wl2r', type: 'tk', t: 'Kuliah: garis Wallace', script: [
 ['af_heart', "In 1856, the naturalist Alfred Russel Wallace sailed from Bali to Lombok. The two islands are only about thirty-five kilometers apart. The climate is the same, and so is the soil. He expected to see the same birds. Instead, he felt he had crossed into another world."],
 ['af_heart', "On Bali, he'd seen woodpeckers and other birds related to those of Asia. On Lombok, there were cockatoos, which belong to Australia. He later drew a line on the map between the two islands and continued it north, between Borneo and Sulawesi. We still call it the Wallace Line."],
 ['af_heart', "What Wallace guessed, and what we now know, is that the answer lies under the water. During the ice ages, sea levels were more than a hundred meters lower. Bali was joined to Java, Sumatra, and the Asian mainland. Tigers could walk there. But the strait between Bali and Lombok is so deep that it never dried out."],
 ['af_heart', "So a narrow but deep channel turned out to be a stronger barrier than a wide, shallow sea. Distance on a map can be misleading. What matters is history."]], items: [
 S('Gagasan utama', 'What is the main topic of the talk?', ['A boundary between two groups of animals', 'The best route from Bali to Lombok', 'The effect of climate on birds', 'The life of Asian tigers'], 'Garis Wallace memisahkan hewan Asia dan Australia.'),
 S('Rincian', 'What surprised Wallace when he reached Lombok?', ['The birds were unlike those on Bali.', "The soil was much richer than on Bali.", 'The weather was colder.', 'There were no birds at all.'], 'Ia menduga akan menemukan burung yang sama.'),
 S('Hubungan gagasan', 'Why did animals from the mainland not reach Lombok on foot?', ['The water in between was always there.', 'The island was too dry.', 'Lombok was covered with ice.', 'Tigers prevented them from crossing.'], 'Selatnya sangat dalam sehingga tidak pernah kering.'),
 S('Inferensi', 'What does the speaker imply about Bali during the ice ages?', ['It was not an island.', 'It was much warmer.', 'It had Australian birds.', 'It was farther from Lombok.'], '<i>Bali was joined to Java, Sumatra, and the Asian mainland</i>.')] },
{ id: 'wl2s', type: 'tk', t: 'Kuliah: bias penyintas', script: [
 ['bm_lewis', "During the Second World War, the American military wanted to add armor to its bombers. Armor is heavy, so you can't put it everywhere. Officers studied the planes that came back and counted the holes. There were many in the wings and the body, and very few in the engines. So, more armor on the wings, right?"],
 ['bm_lewis', "The statistician Abraham Wald said no. Put it where the holes aren't. Think about it for a moment. ... These were the planes that returned. A plane could be hit in the wing and still fly home. The planes that were hit in the engine weren't in the sample, because they were at the bottom of the sea."],
 ['bm_lewis', "We call this survivorship bias: drawing conclusions from the cases that made it through a selection, and forgetting the ones that didn't. It's everywhere. A magazine interviews ten successful founders and finds that nine of them left college. Should you leave college? You'd need to know how many people left college and failed. Nobody interviews them."],
 ['bm_lewis', "So whenever you're shown a set of winners, ask a simple question. Who isn't in the room?"]], items: [
 S('Rincian', 'What did Abraham Wald recommend?', ['Protecting the parts with few holes', "Adding more armor to both of the wings", 'Making the planes lighter', 'Counting the holes again'], '<i>Put it where the holes aren\'t</i>.'),
 S('Inferensi', 'What did the small number of holes in the engines actually show?', ['Planes hit there rarely returned.', 'Engines were already well protected.', 'Enemies did not aim at engines.', 'The officers had counted badly.'], 'Pesawat yang kena mesinnya jatuh, sehingga tidak ikut terhitung.'),
 S('Tujuan penyebutan', 'Why does the speaker mention successful founders?', ['To give another example of the same error', 'To encourage students to start a business', 'To show that college is unnecessary', 'To explain how magazines choose stories'], 'Contoh kedua dari bias penyintas.'),
 S('Sikap dan maksud', 'What does the speaker mean by the question, "Who isn\'t in the room?"', ['We should think about the cases that are missing.', 'Some students are absent today.', 'Winners prefer to be alone.', "Meetings should include more people from outside."], 'Tanyakan kasus yang gagal dan tidak terlihat.')] }]
};
