// CharmLuxy Pro — Complete Book & Knowledge Library (Readable Chapters)

const BOOKS_LIBRARY = [
  {
    id: 'bk_habits',
    pillar: 'Life',
    title: 'Atomic Habits — Sistem Kecil & Efek Kompon',
    author: 'James Clear',
    summary: 'Mengubah hidup tidak bergantung pada lonjakan motivasi sesaat, melainkan pada sistem harian yang mudah diulang dan konsisten.',
    chapters: [
      {
        heading: 'Bab 1: Kenapa Sistem Lebih Penting dari Tujuan',
        body: 'Tujuan menentukan arah, tetapi sistem menentukan proses harianmu. Orang dengan tujuan yang sama bisa mendapat hasil berbeda karena sistem kebiasaannya berbeda. Fokuslah merapikan rutinitas kecil yang bisa dijalankan bahkan saat energi sedang rendah.'
      },
      {
        heading: 'Bab 2: 4 Hukum Kebiasaan (Cue, Craving, Response, Reward)',
        body: 'Setiap kebiasaan bergerak lewat isyarat (cue), dorongan/keinginan (craving), tindakan (response), dan ganjaran (reward). Buat kebiasaan baik terlihat jelas dan mudah dimulai, sementara kebiasaan buruk dibuat tidak praktis dan kurang menarik.'
      },
      {
        heading: 'Bab 3: Aturan 2 Menit & Konsistensi Jangka Panjang',
        body: 'Mulai kebiasaan baru dari versi yang bisa dilakukan dalam 2 menit agar hambatan awalnya rendah. Begitu ritme terbentuk, tingkatkan intensitasnya bertahap tanpa mengorbankan konsistensi.'
      }
    ],
    action: 'Pilih 1 kebiasaan kecil hari ini (misalnya membaca 5 halaman atau olahraga 10 menit) dan kaitkan tepat setelah rutinitas pagi/malammu.'
  },
  {
    id: 'bk_adab_social',
    pillar: 'Adab',
    title: 'How to Win Friends & Etika Relasi Manusia',
    author: 'Dale Carnegie & Prinsip Adab Sosial',
    summary: 'Kesan pertama bisa ditarik oleh kerapian, namun kepercayaan, rasa hormat, dan koneksi sehat lahir dari adab, ketulusan, dan cara mendengarkan.',
    chapters: [
      {
        heading: 'Bab 1: Mendengarkan Penuh Tanpa Terburu Menghakimi',
        body: 'Banyak orang berbicara sambil menunggu giliran memotong. Memberi perhatian penuh, kontak mata wajar, dan mengajukan pertanyaan relevan membuat lawan bicara merasa dihargai.'
      },
      {
        heading: 'Bab 2: Adab Bicara, Nada Suara & Kendali Ego',
        body: 'Nada yang tenang dan kalimat yang jelas sering lebih kuat daripada suara keras atau defensif. Menghindari merendahkan orang lain menunjukkan kedewasaan diri.'
      },
      {
        heading: 'Bab 3: Menepati Janji Kecil & Integritas',
        body: 'Kepercayaan sosial dibangun dari hal-hal kecil yang dilakukan berulang: datang tepat waktu, menepati komitmen sederhana, dan mengakui kesalahan secara jujur.'
      }
    ],
    action: 'Dalam percakapan hari ini, fokuslah 100% mendengarkan tanpa mengecek HP dan akui kesalahan kecil jika memang keliru.'
  },
  {
    id: 'bk_money_psych',
    pillar: 'Money',
    title: 'The Psychology of Money — Emosi & Disiplin Uang',
    author: 'Morgan Housel',
    summary: 'Keberhasilan finansial jangka panjang sangat dipengaruhi oleh perilaku, kesabaran, pengendalian emosi, dan ruang aman—bukan sekadar teori rumit.',
    chapters: [
      {
        heading: 'Bab 1: Tidak Ada yang Benar-Benar Gila soal Uang',
        body: 'Cara seseorang memandang uang dibentuk oleh pengalaman hidup, latar belakang, dan masa yang ia lewati. Memahami ini membantu kita tidak mudah ikut-ikutan arus pengeluaran orang lain.'
      },
      {
        heading: 'Bab 2: Kekayaan vs. Pamer Gaya Hidup',
        body: 'Membeli barang mahal untuk terlihat kaya sering justru menguras tabungan. Kekayaan sejati adalah aset dan cadangan yang belum dibelanjakan, yang memberi kebebasan memilih.'
      },
      {
        heading: 'Bab 3: Margin of Safety & Bertahan Lama',
        body: 'Rencana keuangan terbaik adalah yang tetap bisa bertahan saat keadaan tidak sesuai perkiraan. Sisihkan dana darurat dan hindari mengambil risiko yang bisa menghancurkan fondasi.'
      }
    ],
    action: 'Audit 3 pengeluaran terakhirmu minggu ini: pisahkan mana yang benar-benar kebutuhan/investasi skill dan mana yang sekadar dorongan sesaat.'
  }
];
BOOKS_LIBRARY.push(
  {
    id: 'bk_deep_work',
    pillar: 'Life',
    title: 'Deep Work — Fokus Mendalam di Era Distraksi',
    author: 'Cal Newport',
    summary: 'Kemampuan bekerja secara fokus tanpa gangguan pada tugas bernilai tinggi menjadi keunggulan besar di tengah banjir notifikasi dan multitasking.',
    chapters: [
      {
        heading: 'Bab 1: Biaya Tersembunyi dari Distraksi Konstan',
        body: 'Setiap kali berpindah dari tugas fokus ke notifikasi atau media sosial, otak butuh waktu untuk kembali masuk ke ritme mendalam. Akibatnya, jam kerja panjang sering tidak menghasilkan output bermutu.'
      },
      {
        heading: 'Bab 2: Menjadwalkan Blok Fokus Harian',
        body: 'Tetapkan blok waktu khusus (misalnya 45–60 menit) untuk satu pekerjaan atau belajar skill prioritas. Perlakukan jadwal fokus itu seperti janji penting yang tidak mudah digeser.'
      },
      {
        heading: 'Bab 3: Shutdown Ritual & Pemulihan Mental',
        body: 'Fokus yang kuat butuh pemulihan yang jelas. Tutup pekerjaan pada jam tertentu, catat langkah besok, dan beri jeda mental agar energi tetap terjaga.'
      }
    ],
    action: 'Jalankan 1 sesi fokus 45 menit hari ini dengan HP di mode senyap/jauh dari jangkauan.'
  },
  {
    id: 'bk_looks_halo',
    pillar: 'Looks',
    title: 'Looks, Grooming Sehat & Dinamika Halo Effect',
    author: 'CharmLuxy Looks & Social Lab',
    summary: 'Penampilan yang rapi, sehat, dan proporsional meningkatkan kesan pertama (halo effect), tetapi tetap paling kuat saat beriringan dengan adab dan kualitas diri.',
    chapters: [
      {
        heading: 'Bab 1: Apa Itu Halo Effect?',
        body: 'Halo effect adalah kecenderungan manusia menilai kualitas lain seseorang berdasarkan satu kesan menonjol—seperti kerapian, postur, atau cara tampil. Kesan awal bisa membuka pintu, namun tidak menggantikan karakter.'
      },
      {
        heading: 'Bab 2: Fondasi Grooming & Kebersihan Harian',
        body: 'Kulit bersih dan terawat (pembersih lembut, pelembap, tabir surya di siang hari), potongan rambut/grooming rapi, bau badan terjaga, dan kebersihan gigi/kuku adalah fondasi paling masuk akal.'
      },
      {
        heading: 'Bab 3: Postur & Fit Pakaian',
        body: 'Pakaian yang ukurannya pas (fit) dan bersih sering terlihat jauh lebih rapi dibanding pakaian mahal yang kebesaran atau kusut. Postur tegak juga memengaruhi energi dan rasa percaya diri.'
      }
    ],
    action: 'Cek cermin hari ini: pastikan kebersihan dasar, kerapian rambut/grooming, postur berdiri/duduk, dan ukuran pakaianmu rapi.'
  },
  {
    id: 'bk_character_EQ',
    pillar: 'Adab',
    title: 'Kecerdasan Emosional, Ketenangan & Harga Diri Sehat',
    author: 'CharmLuxy Character Playbook',
    summary: 'Harga diri yang sehat tidak butuh merendahkan orang lain atau memvalidasi diri secara berlebihan; ia bertumbuh dari ketenangan, tanggung jawab, dan konsistensi.',
    chapters: [
      {
        heading: 'Bab 1: Jeda Sebelum Bereaksi',
        body: 'Saat terpancing emosi atau kritik, beri jeda beberapa detik sebelum membalas. Respon yang tenang membantu menjaga martabat diri sekaligus mencegah konflik yang tidak perlu.'
      },
      {
        heading: 'Bab 2: Tanggung Jawab Tanpa Menyalahkan Semua Hal',
        body: 'Mengambil tanggung jawab atas bagian yang berada dalam kendalimu membuatmu lebih matang dan dipercaya, tanpa harus membebani diri atas hal di luar kendali.'
      },
      {
        heading: 'Bab 3: Nilai Diri yang Stabil',
        body: 'Saat nilai dirimu bertumpu pada proses, adab, dan kontribusi nyata, pujian maupun kritik tidak mudah menggoyahkan pijakanmu.'
      }
    ],
    action: 'Catat satu momen hari ini ketika kamu berhasil menahan emosi atau memilih respon yang lebih dewasa.'
  }
);
