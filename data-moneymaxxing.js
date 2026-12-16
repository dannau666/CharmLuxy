// CharmLuxy Pro — Serious Moneymaxxing System (Cashflow, Skill & Guardrails)

const MONEY_ALLOCATION_RULES = [
  {
    key: 'needs',
    label: 'Kebutuhan Pokok & Operasional (50%)',
    pct: 0.5,
    colorClass: 'bg-emerald-400',
    desc: 'Makan harian, transportasi/kuota pokok, dan kebutuhan esensial yang terukur.'
  },
  {
    key: 'wealth',
    label: 'Tabungan, Dana Darurat & Skill (30%)',
    pct: 0.3,
    colorClass: 'bg-cyan-400',
    desc: 'Disisihkan di awal saat uang masuk—untuk dana darurat, tabungan, atau kursus/alat skill.'
  },
  {
    key: 'life',
    label: 'Gaya Hidup Terkendali & Sosial (20%)',
    pct: 0.2,
    colorClass: 'bg-amber-300',
    desc: 'Hiburan, grooming, atau nongkrong dengan batas jelas agar tidak melewati anggaran.'
  }
];

const MONEY_PILLARS = [
  {
    id: 'mp_skill',
    title: '1. High-Value Skill & Kapasitas Penghasilan',
    subtitle: 'Menaikkan nilai ekonomi diri secara bertahap',
    points: [
      'Pilih 1 skill yang punya permintaan nyata dan bisa dilatih tiap hari (misalnya komunikasi/penjualan, desain/konten, coding, analisis data, atau keterampilan teknis lapangan).',
      'Bangun bukti kerja nyata (portofolio kecil, proyek nyata, atau hasil terukur) alih-alih sekadar menumpuk teori.',
      'Evaluasi progres skill setiap 2 minggu dan tingkatkan kualitas eksekusinya.'
    ],
    checkLabel: 'Sudah menentukan 1 skill prioritas & jadwal latihan minggu ini'
  },
  {
    id: 'mp_cashflow',
    title: '2. Disiplin Arus Kas & "Pay Yourself First"',
    subtitle: 'Mengontrol uang sebelum uang mengontrol keputusanmu',
    points: [
      'Catat setiap pemasukan dan pengeluaran harian agar bocor halus langsung terlihat.',
      'Pisahkan pos tabungan/dana darurat di awal, bukan menunggu sisa di akhir bulan.',
      'Terapkan aturan tunggu 24–48 jam sebelum membeli barang non-esensial agar terhindar dari belanja impulsif.'
    ],
    checkLabel: 'Sudah mencatat pengeluaran & menyisihkan pos tabungan/darurat'
  },
  {
    id: 'mp_guardrail',
    title: '3. Anti Lifestyle Inflation & Utang Konsumtif',
    subtitle: 'Menjaga fondasi tetap kokoh saat penghasilan naik',
    points: [
      'Saat pemasukan naik, jangan langsung menaikkan biaya tetap bulanan ke batas maksimal.',
      'Hindari utang konsumtif berbunga tinggi hanya demi gengsi atau validasi sosial.',
      'Pertahankan margin aman agar tetap tenang saat ada kebutuhan mendadak.'
    ],
    checkLabel: 'Sudah menahan kenaikan gaya hidup yang tidak perlu'
  },
  {
    id: 'mp_audit',
    title: '4. Weekly Money Audit (Evaluasi Mingguan)',
    subtitle: 'Kebiasaan 15 menit tiap akhir pekan',
    points: [
      'Hitung total pengeluaran 7 hari terakhir dan cek kategori mana yang paling besar.',
      'Identifikasi 1 kebocoran uang yang bisa dipangkas minggu depan.',
      'Tetapkan 1 target finansial atau aksi penghasilan spesifik untuk minggu berikutnya.'
    ],
    checkLabel: 'Sudah melakukan evaluasi arus kas mingguan'
  }
];
