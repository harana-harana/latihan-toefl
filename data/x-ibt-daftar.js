/* Daftar hafalan khusus jalur iBT. Daftar lain (kata kerja tak beraturan, idiom, preposisi, dan seterusnya) dipakai bersama jalur ITP. */
Object.entries({ idiom: ['Idiom percakapan', 'Sering muncul di Listen and Choose a Response. Arti harfiahnya biasanya menjadi pengecoh.'], phrasal: [0, 'Sering muncul di percakapan, pengumuman, dan email.'], prep: [0, 'Berguna untuk Complete the Words, email, dan diskusi.'], tukar: [0, 'Periksa pasangan ini saat menyunting email dan diskusi.'], bentuk: [0, 'Untuk Complete the Words: tentukan dulu yang dibutuhkan benda, kerja, sifat, atau keterangan.'], kata: [0, 'Kata yang lazim di bacaan dan kuliah akademik beserta padanan bahasa Inggrisnya.'] }).forEach(([id, [t, k]]) => { const d = DAFTAR.find(x => x.id === id); d.v = { t: t || d.t, k } });
DAFTAR.push(
{ id: 'potong', j: 'ibt', t: 'Kata terpotong', k: 'Untuk Complete the Words. Lihat huruf yang tampak, sebutkan kemungkinannya, lalu hitung hurufnya.', h: 'Terlihat|Kemungkinan|Contoh', b: `a_|an, as, at, am|as cold as ice
a__|and, any, are, all|bread and butter
al__|also|It is also cheap.
al___|alone, along, allow|along the river
af___|after|after the rain
be__|been, best|has been built
bef___|before|before winter
bec___|become, became|become warmer
bet___|better|a better way
bec____|because|because it was late
bet____|between|between two cities
bo__|both|both parents
b__|but, big, buy|small but strong
c__|can, cut|can be seen
co___|could|could not move
d__|did, day|did not know
do__|does, down|does not grow
dur___|during|during the day
ea__|each|each year
ev___|every|every morning
f__|for, few, far|for many years
fi___|first|the first time
fr__|from|from the sea
h__|has, had, how, her|has grown
ha__|have|have found
how____|however|However, it failed.
i_|in, is, it, if|in the soil
in__|into|into the river
i__|its|its leaves
la___|large, later|a large area
le__|less, left|less water
lo__|long|long periods
ma__|many, made, make|many species
mo__|more, most|more than half
mu__|much, must|much larger
n__|not, now, new|not only
o_|of, on, or|the end of the day
ot___|other|other animals
ov__|over|over time
peo___|people|people believe
sho___|should|should be kept
si___|since|since 1950
so__|some|some birds
st___|still|still used
su__|such|such as
th__|this, that, than, they, them, then|larger than
th___|their, these, there, those|their young
thr____|through|through the air
un___|until|until spring
us__|used|used to store food
w__|was, who, way|was built
we__|were, well, went|were found
wh__|when, what|when it rains
wh___|which, where, while, whole|which means
wi__|with, will|with water
wit___|within|within a year
wo___|would, world|would be lost` },
{ id: 'balas', j: 'ibt', t: 'Ucapan dan balasannya', k: 'Tutup dua kolom kanan, lalu balas sendiri dengan suara keras.', h: 'Ucapan|Maksud|Balasan yang wajar', b: `Would you mind closing the door?|meminta|Not at all.
Do you mind if I sit here?|minta izin|Go right ahead.
Could you give me a hand?|minta bantuan|Sure, what do you need?
Need a hand?|menawarkan bantuan|I've got it, thanks.
Why don't we take a break?|mengajak|Good idea. I could use some coffee.
Why don't you ask the teaching assistant?|menyarankan|I hadn't thought of that.
How about Thursday?|mengusulkan|Thursday works for me.
Shall we get started?|mengajak mulai|I'm ready when you are.
You might want to bring a jacket.|menyarankan|Thanks for the tip.
I could use a ride.|butuh tumpangan|I'm leaving at five if you want to come.
How did it go?|menanyakan hasil|Better than I expected.
How come you're so early?|menanyakan alasan|My first class was canceled.
How's it going?|menyapa|Pretty busy, but fine.
What's the matter?|menanyakan masalah|I can't find my keys.
I thought it was closed.|heran, kenyataan berbeda|They reopened last week.
I didn't know you played chess.|baru tahu|My uncle taught me.
You're kidding!|tidak percaya|No, I'm serious.
Isn't it due today?|memastikan dugaan|She gave us until Monday.
You've met Alan, haven't you?|memastikan|Only once, at the orientation.
Tea or coffee?|memberi pilihan|Whichever is easier.
Do you have the time?|menanyakan jam|It's almost four.
Do you have a minute?|minta waktu|Sure, what's up?
I'm afraid the seat is taken.|menolak halus|Oh, sorry. I'll find another one.
I'm not feeling well.|mengeluh|Maybe you should go home and rest.
I failed my driving test.|kabar buruk|That's too bad. You'll get it next time.
I got the scholarship!|kabar baik|Congratulations! You earned it.
Sorry I'm late.|minta maaf|No problem, we just started.
Thanks for covering my shift.|berterima kasih|Any time.
Can I get back to you on that?|menunda jawaban|Of course. Take your time.
It's up to you.|menyerahkan pilihan|Then let's take the bus.
Beats me.|tidak tahu|Maybe Sara knows.
I'd rather not.|menolak halus|That's fine, no pressure.
You can say that again.|sangat setuju|I'm glad it's not just me.
Never mind.|membatalkan permintaan|Are you sure?
Let me sleep on it.|minta waktu berpikir|Sure, tell me tomorrow.
What do you do for fun?|menanyakan hobi|I play badminton on weekends.
Any luck with the job search?|menanyakan perkembangan|I have an interview on Friday.
Is anyone sitting here?|menanyakan kursi kosong|No, go ahead.
Long time no see!|menyapa kawan lama|I know! How have you been?
I'll take care of it.|menyanggupi|Thanks, that's a big help.` },
{ id: 'penanda', j: 'ibt', t: 'Penanda di kuliah dan bacaan', k: 'Begitu mendengar atau membaca ini, Anda tahu apa yang akan datang.', h: 'Penanda|Yang akan datang|Contoh', b: `Today we'll look at|topik|Today we'll look at how bridges fail.
What I want to focus on is|topik utama|What I want to focus on is the cost.
In other words|penjelasan ulang|In other words, it is a cycle.
That is|definisi|nocturnal, that is, active at night
What we call|istilah baru|what we call a food web
Take, for example,|contoh|Take, for example, the honeybee.
Say|contoh pengandaian|Say you drop a ball.
Such as|contoh|minerals such as iron
However|berlawanan|However, the plan failed.
On the other hand|sisi lain|On the other hand, it is slow.
Whereas|perbandingan|Cats hunt alone, whereas wolves hunt in groups.
Unlike|perbedaan|Unlike rivers, lakes are still.
Similarly|persamaan|Similarly, birds use the stars.
As a result|akibat|As a result, prices rose.
Therefore|kesimpulan|Therefore, the theory was changed.
Due to|sebab|due to a lack of rain
This is why|akibat|This is why deserts are cold at night.
In fact|penegasan atau koreksi|In fact, the opposite is true.
You might think|anggapan yang akan dibantah|You might think it is simple.
It turns out|temuan yang mengejutkan|It turns out that plants react to touch.
Surprisingly|hal tak terduga|Surprisingly, the smaller group won.
More importantly|pokok yang ditekankan|More importantly, it was cheap.
The key point is|inti|The key point is timing.
First, second, finally|urutan|First, the seeds are dried.
Meanwhile|terjadi bersamaan|Meanwhile, the city was growing.
Eventually|hasil akhir|Eventually, the lake dried up.
By the time|urutan waktu|By the time they arrived, it was dark.
So much for|membantah anggapan|So much for that idea.
Supposedly|keraguan|Supposedly, it cures colds.
To sum up|rangkuman|To sum up, three things matter.
Which brings us to|pindah topik|Which brings us to the second problem.
As I mentioned|mengulang hal penting|As I mentioned, salt lowers the freezing point.` },
{ id: 'email', j: 'ibt', t: 'Ungkapan email', k: 'Hafalkan satu untuk tiap fungsi supaya tujuh menit dipakai untuk isi, bukan mencari kata.', h: 'Ungkapan|Fungsi|Lanjutan', b: `I am writing to ask whether|membuka permintaan|I could change my appointment.
I am writing about|membuka topik|the workshop on March 3.
I am writing to let you know that|memberi kabar|I will arrive a day late.
Thank you for organizing|berterima kasih|the trip last weekend.
I really appreciated|memuji hal tertentu|the time you spent on our questions.
What I enjoyed most was|menyebut hal terbaik|working with people from other fields.
Unfortunately|membuka kabar buruk|the package arrived damaged.
I noticed that|menyampaikan masalah|the schedule had two errors.
There seems to be|menyampaikan masalah halus|a problem with my account.
As a result|akibat|I missed the first session.
This made it difficult to|akibat|hear the speaker.
Would it be possible to|meminta sopan|meet on Friday instead?
I would be grateful if you could|meminta sopan|send me the form.
I was wondering whether|meminta halus|there is still space in the class.
Could you please let me know|minta kabar|which documents I need?
I would appreciate it if|meminta sopan|someone could look into this.
You might consider|memberi usul|dividing us into two groups.
One solution would be to|memberi usul|open the doors earlier.
Perhaps we could|memberi usul|share the cost.
It would help if|memberi usul|the signs were larger.
I would suggest + V-ing|memberi usul|starting an hour later.
I apologize for + V-ing|minta maaf|not answering sooner.
I am sorry to hear that|bersimpati|you have been ill.
I am afraid I cannot|menolak halus|join you this weekend.
I would be happy to|menawarkan diri|help with the posters.
If you are interested|mengajak|I can send you the details.
As you may know|mengingatkan|our lease ends in June.
Regarding your question about|menanggapi|parking, the lot opens at six.
For this reason|menyimpulkan|I would like to cancel my order.
In case it helps|menambah informasi|I have attached two photographs.
I look forward to hearing from you|menutup|Best regards,
Please let me know if you have any questions|menutup|Sincerely,
Thank you for your time and help|menutup|Best regards,
Let me know what you think|menutup santai|Best,` },
{ id: 'diskusi', j: 'ibt', t: 'Ungkapan diskusi akademik', k: 'Pilih dua atau tiga dari tiap fungsi, lalu pakai terus sampai otomatis.', h: 'Ungkapan|Fungsi|Contoh', b: `In my view|menyatakan sikap|In my view, the first policy is fairer.
I would argue that|menyatakan sikap|I would argue that time matters more than money.
I tend to agree with|setuju|I tend to agree with Hannah.
makes a good point about|mengakui teman|Mateo makes a good point about cost.
I would add that|menambah gagasan|I would add that it saves energy.
I see it differently|tidak setuju|I see it differently from Priya.
overlooks the fact that|membantah|This overlooks the fact that many people lack cars.
One reason is that|alasan|One reason is that habits change slowly.
This is mainly because|alasan|This is mainly because rent is high.
What matters most is|menekankan|What matters most is trust.
For instance|contoh|For instance, my school tried this in 2023.
In my hometown|contoh pribadi|In my hometown, buses stop at eight.
A friend of mine|contoh pribadi|A friend of mine learned to code this way.
As a result|akibat|As a result, fewer students drop out.
This means that|akibat|This means that everyone waits longer.
In turn|akibat lanjutan|This, in turn, lowers prices.
Admittedly|mengakui sisi lain|Admittedly, it is not cheap.
It is true that|mengakui sisi lain|It is true that some will complain.
Even so|membalas pengakuan|Even so, the benefits are clear.
Yet in practice|membalas pengakuan|Yet in practice, few people do.
whereas|membandingkan|Cars pollute, whereas bicycles do not.
by contrast|membandingkan|Small towns, by contrast, have space.
compared with|membandingkan|compared with older students
rather than|memilih|Rather than banning phones, we could limit them.
not only … but also|menggabungkan|It not only saves money but also builds skills.
the more … , the more|hubungan sebanding|The more we practice, the more we notice.
provided that|syarat|It works, provided that everyone takes part.
unless|syarat|It will fail unless prices fall.
is likely to|perkiraan|This is likely to help families.
could lead to|perkiraan|It could lead to longer lines.
In other words|memperjelas|In other words, access is the problem.
For these reasons|menutup|For these reasons, I support the plan.
Overall|menutup|Overall, the gains outweigh the costs.` },
{ id: 'bicara', j: 'ibt', t: 'Ungkapan wawancara', k: 'Ucapkan keras-keras dengan lanjutan milik Anda sendiri.', h: 'Ungkapan|Fungsi|Contoh', b: `Well|memulai|Well, I'd say it depends on the day.
Let me think|membeli waktu|Let me think. It was probably in 2023.
The first thing that comes to mind is|memulai|The first thing that comes to mind is my old bicycle.
I'd say|pendapat santai|I'd say it's about even.
I'm a big fan of|kesukaan|I'm a big fan of street food.
I'm not really into|ketidaksukaan|I'm not really into video games.
What I like most is|alasan suka|What I like most is the quiet.
The main reason is that|alasan|The main reason is that it's close.
I used to|kebiasaan dulu|I used to walk to school.
These days|kebiasaan sekarang|These days, I mostly cook at home.
Whenever I get the chance|frekuensi|I swim whenever I get the chance.
Once in a while|frekuensi|Once in a while, we go camping.
I remember when|memulai cerita|I remember when we first moved here.
At first|urutan cerita|At first, I was terrified.
Before long|urutan cerita|Before long, we were friends.
It turned out that|kejutan cerita|It turned out that the shop was closed.
In the end|akhir cerita|In the end, everything worked out.
Looking back|renungan|Looking back, I should have asked for help.
What I learned was|pelajaran|What I learned was to start early.
I'd much rather|pilihan|I'd much rather take the train.
On the other hand|sisi lain|On the other hand, it's expensive.
It depends on|syarat|It depends on who I'm with.
I partly agree|pendapat|I partly agree with that.
I can see why people think that|mengakui|I can see why people think that, but I don't.
In my experience|dasar pendapat|In my experience, small groups work better.
For me personally|pendapat pribadi|For me personally, sleep comes first.
I imagine|perkiraan|I imagine things will be cheaper.
It's hard to say, but|perkiraan hati-hati|It's hard to say, but I think so.
What I mean is|memperjelas|What I mean is that it takes time.
It's a kind of|menjelaskan kata|It's a kind of soup with coconut.
or rather|memperbaiki|on Monday, or rather, Tuesday
And another thing is|menambah|And another thing is the weather.
That's why|menutup|That's why I still go there.
So overall|menutup|So overall, I think it's worth it.
If I had to choose|menutup|If I had to choose, I'd say the first one.` },
{ id: 'bunyi', j: 'ibt', t: 'Pasangan bunyi', k: 'Ucapkan bergantian. Rekam dengan HP, lalu dengarkan apakah bedanya terdengar.', h: 'Pasangan|Bedanya|Kalimat latihan', b: `three / tree|th dan t|There are three trees.
think / sink|th dan s|I think the sink is full.
thank / tank|th dan t|Thank you for the tank.
mouth / mouse|th dan s|The mouse has a small mouth.
they / day|th bersuara dan d|They left the next day.
van / fan|v dan f|There is a fan in the van.
leave / leaf|v dan f|Leave the leaf there.
vest / best|v dan b|This is my best vest.
pin / bin|p berletup dan b|The pin fell in the bin.
pine / fine|p dan f|The pine table is fine.
live / leave|vokal pendek dan panjang|They live here but leave early.
ship / sheep|vokal pendek dan panjang|The sheep are on the ship.
sit / seat|vokal pendek dan panjang|Sit in the front seat.
fill / feel|vokal pendek dan panjang|Fill the glass and feel the cold.
pull / pool|vokal pendek dan panjang|Pull the chair to the pool.
full / fool|vokal pendek dan panjang|The room is full.
bad / bed|a lebar dan e|It is a bad bed.
man / men|a lebar dan e|One man met two men.
cap / cup|a lebar dan a pendek|The cap is under the cup.
cat / cut|a lebar dan a pendek|The cat cut its paw.
coat / caught|ou dan o panjang|He caught his coat on the door.
low / law|ou dan o panjang|a low wall and a new law
late / let|ei dan e|Let me in, I am late.
pain / pen|ei dan e|The pen is not a pain to use.
price / prize|s dan z|The price of the prize was high.
ice / eyes|s dan z|Cover your eyes from the ice.
loose / lose|s dan z|Do not lose the loose key.
sea / she|s dan sh|She sees the sea.
watch / wash|ch dan sh|Watch me wash the car.
cheap / jeep|ch dan j|It was a cheap jeep.
light / right|l dan r|Turn right at the light.
glass / grass|l dan r|The glass is on the grass.
back / bag|akhir k dan g|Put the bag at the back.
seat / seed|akhir t dan d|There is a seed on the seat.
walk / walked|tanpa dan dengan -ed|I walk today; I walked yesterday.
fifteen / fifty|tekanan akhir dan awal|fifteen or fifty people` });
