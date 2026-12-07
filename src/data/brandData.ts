export type SubjectCategory = 'umum' | 'produktif';

export type SubjectName =
  | 'PAI'
  | 'PKN'
  | 'Bahasa Indonesia'
  | 'Penjaskes'
  | 'Bahasa Inggris'
  | 'Seni Budaya'
  | 'Informatika'
  | 'Sejarah'
  | 'DDK 1'
  | 'DDK 2'
  | 'DDK 3';

export type SubjectFilter = 'Semua' | SubjectName;

export interface SubjectSectionInfo {
  subject: SubjectName;
  category: SubjectCategory;
  number: string;
  subtitle: string;
  tone: 'blue' | 'purple';
}

export const SUBJECT_SECTIONS: SubjectSectionInfo[] = [
  // Pelajaran Umum (urutan sesuai permintaan)
  {
    subject: 'PAI',
    category: 'umum',
    number: '01.',
    subtitle: 'Pendidikan Agama Islam',
    tone: 'blue',
  },
  {
    subject: 'PKN',
    category: 'umum',
    number: '02.',
    subtitle: 'Pendidikan Pancasila & Kewarganegaraan',
    tone: 'purple',
  },
  {
    subject: 'Bahasa Indonesia',
    category: 'umum',
    number: '03.',
    subtitle: 'Keterampilan Berbahasa & Literasi',
    tone: 'blue',
  },
  {
    subject: 'Penjaskes',
    category: 'umum',
    number: '04.',
    subtitle: 'Pendidikan Jasmani, Olahraga & Kesehatan',
    tone: 'purple',
  },
  {
    subject: 'Bahasa Inggris',
    category: 'umum',
    number: '05.',
    subtitle: 'Bahasa Inggris & Komunikasi',
    tone: 'blue',
  },
  {
    subject: 'Seni Budaya',
    category: 'umum',
    number: '06.',
    subtitle: 'Praktik Seni Rupa, Teori Warna & Tipografi (Gabungan DDK 4)',
    tone: 'purple',
  },
  {
    subject: 'Informatika',
    category: 'umum',
    number: '07.',
    subtitle: 'Teknologi Informasi & Komputasi',
    tone: 'blue',
  },
  {
    subject: 'Sejarah',
    category: 'umum',
    number: '08.',
    subtitle: 'Sejarah Diri, Riwayat Hidup & Kronologi Pendidikan',
    tone: 'purple',
  },

  // Pelajaran Produktif / Dasar kompetensi (DDK 1 - DDK 3)
  {
    subject: 'DDK 1',
    category: 'produktif',
    number: '01.',
    subtitle: 'Desain Kartu Identitas (ID Card SMKN 4 PPU X DKV)',
    tone: 'purple',
  },
  {
    subject: 'DDK 2',
    category: 'produktif',
    number: '02.',
    subtitle: 'Ilustrasi K3, Mind Mapping, Sketsa & Poster Kampanye Parkir',
    tone: 'blue',
  },
  {
    subject: 'DDK 3',
    category: 'produktif',
    number: '03.',
    subtitle: 'Penguasaan Aplikasi Desain Vektor CorelDRAW',
    tone: 'purple',
  },
];

export type AccentPresetKey =
  | 'violet'
  | 'cobalt'
  | 'cinnabar'
  | 'emerald'
  | 'obsidian';

export interface AccentPreset {
  key: AccentPresetKey;
  label: string;
  hex: string;
  hoverHex: string;
  softBg: string;
  softText: string;
}

export const ACCENT_PRESETS: Record<AccentPresetKey, AccentPreset> = {
  violet: {
    key: 'violet',
    label: 'Royal Violet',
    hex: '#7E22CE',
    hoverHex: '#6B21A8',
    softBg: '#FAF5FF',
    softText: '#7E22CE',
  },
  cobalt: {
    key: 'cobalt',
    label: 'Cobalt Blue',
    hex: '#1D4ED8',
    hoverHex: '#1E40AF',
    softBg: '#EFF6FF',
    softText: '#1D4ED8',
  },
  cinnabar: {
    key: 'cinnabar',
    label: 'Cinnabar Red',
    hex: '#BE123C',
    hoverHex: '#9F1239',
    softBg: '#FFF1F2',
    softText: '#BE123C',
  },
  emerald: {
    key: 'emerald',
    label: 'Deep Forest',
    hex: '#047857',
    hoverHex: '#065F46',
    softBg: '#ECFDF5',
    softText: '#047857',
  },
  obsidian: {
    key: 'obsidian',
    label: 'Obsidian Ink',
    hex: '#18181B',
    hoverHex: '#09090B',
    softBg: '#F4F4F5',
    softText: '#18181B',
  },
};

export interface BrandProfile {
  name: string;
  role: string;
  location: string;
  headline: string;
  leadCopy: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  email: string;
  availability: string;
  linkedinUrl: string;
  dribbbleUrl: string;
  instagramUrl: string;
  accent: AccentPresetKey;
}

export const DEFAULT_PROFILE: BrandProfile = {
  name: 'Khalisha Khairiyah Hanifah',
  role: 'Ilustrator, Desainer Karakter & Animator',
  location: 'Kalimantan Timur, Indonesia',
  headline: 'Menghidupkan Cerita dan Karakter Lewat Garis & Gerak.',
  leadCopy:
    'Seniman visual dan desainer karakter dengan fokus pada visual storytelling. Berdedikasi menciptakan desain karakter orisinal yang berjiwa serta mengeksplorasi ulang karakter ikonik dari berbagai media melalui perspektif artistik yang unik.',
  aboutHeading:
    'Dalam Proses: Belajar, Mencoba, dan Bercerita Lebih Baik.',
  aboutParagraphs: [
    'Sebagai ilustrator muda, perjalanan berkarya saya adalah sebuah proses belajar yang terus berjalan. Ada kalanya saya menatap kanvas dan merasa jalan di tempat—seolah karya saya belum banyak berubah.',
    'Namun, rasa ragu itulah yang mendorong saya untuk terus mencoba, mengeksplorasi pencahayaan, komposisi, dan emosi demi menangkap efek dramatis yang kuat dalam setiap visual storytelling saya. Website ini adalah catatan perjalanan saya dalam bertumbuh, bereksperimen, dan menghidupkan cerita yang lebih baik dari hari ke hari.',
  ],
  email: 'khalisha.khairiyah23@smk.belajar.id',
  availability: 'Terbuka untuk 2 proyek kurasi pada Q1 2027',
  linkedinUrl: 'https://linkedin.com',
  dribbbleUrl: 'https://dribbble.com',
  instagramUrl: 'https://instagram.com',
  accent: 'violet',
};

export const WHATSAPP_NUMBER = '081349281909';
export const WHATSAPP_DISPLAY = '0813-4928-1909';
export const WHATSAPP_LINK = 'https://wa.me/6281349281909';

export interface ProofMetric {
  value: string;
  label: string;
  context: string;
}

export const PROOF_METRICS: ProofMetric[] = [
  {
    value: '8+ Tahun',
    label: 'Praktik Desain & Strategi',
    context: 'Agensi independen hingga perusahaan teknologi finansial',
  },
  {
    value: '42 Proyek',
    label: 'Diluncurkan di Asia Tenggara',
    context: 'Mencakup identitas merek, web editorial, dan aplikasi',
  },
  {
    value: '+165%',
    label: 'Pertumbuhan Konversi Klien',
    context: 'Rata-rata kenaikan prospek dalam 6 bulan pascapeluncuran',
  },
  {
    value: '14 Penghargaan',
    label: 'Kurasi Desain Regional',
    context: 'Pengakuan tipografi, arah kreatif, dan desain antarmuka',
  },
];

export interface AssignmentGalleryItem {
  image: string;
  imageAlt: string;
  label?: string;
}

export interface SemesterAssignment {
  id: string;
  subject: SubjectName;
  title: string;
  medium: string;
  semester: string;
  year: string;
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  galleryItems?: AssignmentGalleryItem[];
  description: string;
  glowRgb: string;
  aspectClass?: string;
  isCustom?: boolean;
}

export interface PaiQuranStudy {
  surahName: string;
  topic: string;
  arabic: string;
  latin: string;
  translation: string;
  workEthicPoints: Array<{
    title: string;
    detail: string;
  }>;
}

export const PAI_QURAN_STUDY: PaiQuranStudy = {
  surahName: 'QS. At-Taubah (9): 105',
  topic: 'Etos Kerja & Tanggung Jawab Berkarya',
  arabic:
    'وَقُلِ اعْمَلُوا فَسَيَرَى اللَّهُ عَمَلَكُمْ وَرَسُولُهُ وَالْمُؤْمِنُونَ ۖ وَسَتُرَدُّونَ إِلَىٰ عَالِمِ الْغَيْبِ وَالشَّهَادَةِ فَيُنَبِّئُكُمْ بِمَا كُنْتُمْ تَعْمَلُونَ',
  latin:
    "Wa quli'malū fasayarallāhu 'amalakum wa rasūluhū wal-mu'minūn(a), wa saturaddūna ilā 'ālimil-gaibi wasy-syahādati fa yunabbi'ukum bimā kuntum ta'malūn(a).",
  translation:
    'Dan katakanlah, "Bekerjalah kamu, maka Allah akan melihat pekerjaanmu, begitu juga Rasul-Nya dan orang-orang mukmin, dan kamu akan dikembalikan kepada (Allah) Yang Mengetahui yang gaib dan yang nyata, lalu diberitakan-Nya kepada kamu apa yang telah kamu kerjakan."',
  workEthicPoints: [
    {
      title: 'Bekerja & Berkarya Nyata',
      detail:
        'Mendorong sikap aktif, tekun, dan sungguh-sungguh dalam menghasilkan karya maupun menyelesaikan tanggung jawab belajar tanpa bermalas-malasan.',
    },
    {
      title: 'Kualitas & Kejujuran Kerja',
      detail:
        'Menyadari bahwa setiap hasil usaha dilihat oleh Allah SWT, Rasul-Nya, dan sesama manusia sehingga menuntut etos kerja yang rapi, jujur, dan amanah.',
    },
    {
      title: 'Pertanggungjawaban Amal',
      detail:
        'Menumbuhkan kesadaran bahwa segala perbuatan akan dipertanggungjawabkan kelak di hadapan Allah Yang Maha Mengetahui hal yang tersembunyi maupun tampak.',
    },
  ],
};

export interface EnglishBrandingVideo {
  tag: string;
  title: string;
  medium: string;
  year: string;
  videoUrl: string;
  description: string;
  highlights: Array<{
    label: string;
    detail: string;
  }>;
}

export const ENGLISH_BRANDING_VIDEO: EnglishBrandingVideo = {
  tag: 'Speaking & Self-Introduction · Personal Branding',
  title: 'Video Perkenalan Bahasa Inggris — Personal Branding DKV',
  medium: 'Video Presentasi Diri · Bahasa Inggris',
  year: '2026',
  videoUrl: './assets/aistudio/WhatsApp_Video_2026-12-07_at_12.50.36_4ab4e937.mp4',
  description:
    'Tugas Bahasa Inggris membuat video perkenalan diri untuk membangun personal branding: memperkenalkan identitas sebagai siswa kelas X jurusan Desain Komunikasi Visual (DKV), ketertarikan pada visual storytelling, keahlian utama di bidang ilustrasi dan animasi, serta cita-cita menjadi ilustrator profesional yang karyanya menginspirasi banyak orang.',
  highlights: [
    {
      label: 'Identitas & Jurusan',
      detail: 'Siswa kelas X Desain Komunikasi Visual (DKV) dengan minat kuat pada dunia gambar dan visual storytelling.',
    },
    {
      label: 'Keahlian Utama',
      detail: 'Ilustrasi dan animasi sebagai media menyampaikan emosi, perasaan, serta pesan tanpa harus bergantung pada banyak kata.',
    },
    {
      label: 'Visi Masa Depan',
      detail: 'Menjadikan jurusan DKV sebagai ruang bertumbuh dan menemukan gaya sendiri menuju karier sebagai ilustrator profesional.',
    },
  ],
};

export const SEMESTER_ASSIGNMENTS: SemesterAssignment[] = [
  {
    id: 'tugas-ppkn-logo-kkh',
    subject: 'PKN',
    title: 'Logo Identitas Personal — Monogram KKH',
    medium: 'Desain Logo & Simbolisme Identitas',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_11.53.23_4fe893bc.jpeg',
    imageAlt:
      'Desain logo monogram KKH berwarna biru dongker dan emas dengan lengkungan penunjuk waktu, jam pasir, dan bintang kecil',
    description:
      'Tugas PPKN merancang logo identitas diri bermonogram KKH dengan perpaduan warna biru dongker dan emas serta simbol jam pasir dan lengkungan waktu sebagai cerminan nilai disiplin, tanggung jawab, dan menghargai waktu.',
    glowRgb: '30, 58, 138',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'tugas-bahasa-indonesia-deskripsi-foto',
    subject: 'Bahasa Indonesia',
    title: 'Teks Deskripsi Gambar — Ilustrasi "Benang Merah" SPIQZIVA',
    medium: 'Teks Deskripsi Visual · Bahasa Indonesia',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_083105_b24492be.png',
    imageAlt:
      'Ilustrasi karakter bertudung krem dan jubah merah marun memegang gunting dan untaian benang merah di tengah hutan malam yang gelap bertuliskan SPIQZIVA',
    description:
      'Tugas Bahasa Indonesia mendeskripsikan karya ilustrasi digital berjudul "Benang Merah": Di tengah latar hutan malam yang gelap dengan siluet pepohonan biru kehitaman, tampak sesosok karakter berambut hitam berponi ikal mengenakan tudung kain berwarna krem dan jubah merah marun beraksen garis emas. Tangan kanannya mengangkat sepasang gunting logam untuk memotong untaian benang tipis berwarna merah menyala yang terbentang hingga ke jemari tangan kirinya. Cahaya hangat pada wajah dan jubah karakter serta tulisan "SPIQZIVA" berwarna jingga keemasan di bagian bawah menghadirkan kesan dramatis sekaligus misterius.',
    glowRgb: '185, 45, 58',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'tugas-bahasa-indonesia-deskripsi-wemmbu-eggchan',
    subject: 'Bahasa Indonesia',
    title: 'Teks Deskripsi Karya — Karakter "Wemmbu & Eggchan"',
    medium: 'Teks Deskripsi Karakter · Bahasa Indonesia',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.26.03_aca03f0b.jpeg',
    imageAlt:
      'Ilustrasi dua karakter berdampingan bertanda Spiqziva: karakter ungu bertanduk bernama Wemmbu menyapa Sup dan karakter bersayap bernama Eggchan menyapa hi',
    description:
      'Tugas Bahasa Indonesia mendeskripsikan ilustrasi dua karakter "Wemmbu & Eggchan": Di sisi kiri, Wemmbu tampil dengan kulit dan rambut ungu, tanduk kecil bermahkota, ekor runcing, serta busana gelap beraksen zirah bahu dan ornamen mata di pinggang sambil menyapa "Sup". Di sisi kanan, Eggchan berpenampilan kontras dengan rambut putih berponi yang menampakkan satu mata biru vertikal, lingkaran cahaya di kepala, sayap putih kecil, dan mantel panjang abu-abu bergradasi krem sambil menyapa "hi". Perpaduan warna gelap dan terang keduanya menciptakan kesan visual yang harmonis dan penuh karakter.',
    glowRgb: '126, 34, 206',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'tugas-penjaskes-sportivitas',
    subject: 'Penjaskes',
    title: 'Poster Edukasi — Sportivitas dalam Permainan Bola Besar',
    medium: 'Poster Infografis & Kampanye',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_11.53.19_02100450.jpeg',
    imageAlt:
      'Poster ilustrasi berjudul Sportivitas dalam Permainan Bola Besar dengan dua pemain berjabat tangan dan lima poin nilai sportivitas',
    description:
      'Tugas Penjaskes berupa poster ajakan menjunjung sportivitas dalam permainan bola besar: menghormati lawan dan wasit, bermain jujur dan adil, menjaga aturan permainan, mengendalikan emosi, serta menjaga persaudaraan di lapangan.',
    glowRgb: '37, 99, 235',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'tugas-seni-budaya-pointilis-garis-bidang',
    subject: 'Seni Budaya',
    title: 'Studi Teknik Seni Rupa — Pointilis, Garis & Bidang',
    medium: 'Gambar Manual · Pointilis, Garis & Bidang',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/WA_1795939793497_7248d729.jpeg',
    imageAlt:
      'Karya gambar bunga mawar dengan teknik pointilis (titik-titik tinta)',
    galleryItems: [
      {
        image: './assets/aistudio/WA_1795939793497_7248d729.jpeg',
        imageAlt:
          'Karya gambar bunga mawar dengan teknik pointilis (titik-titik tinta)',
        label: 'Pointilis',
      },
      {
        image: './assets/aistudio/IMG-20261129-WA0044_e99459ff.jpg',
        imageAlt:
          'Karya gambar eksplorasi garis lengkung dan ritme visual yang memusat',
        label: 'Garis',
      },
      {
        image: './assets/aistudio/WA_1795939775541_9ae6801f.jpeg',
        imageAlt:
          'Karya gambar komposisi pohon yang membentuk bidang organik',
        label: 'Bidang',
      },
    ],
    description:
      'Tiga karya gambar manual pelajaran Seni Budaya yang digabungkan dalam satu tugas untuk mempraktikkan teknik dan unsur seni rupa: gambar bunga mawar dengan teknik pointilis, eksplorasi komposisi garis berirama, serta pembentukan bidang pada objek pohon.',
    glowRgb: '82, 82, 91',
  },
  {
    id: 'tugas-sejarah-riwayat-hidup',
    subject: 'Sejarah',
    title: 'Daftar Riwayat Hidup — Kronologi Sejarah Pribadi & Pendidikan',
    medium: 'Biografi Diri & Infografis Riwayat Hidup',
    semester: 'Semester Ganjil',
    year: '2026',
    image:
      './assets/aistudio/Putih_Biru_Modern_Lulusan_Baru_CV_Resume_Riwayat_Hidup_20261207_102237_0000.pdf__1__c05f283e.png',
    imageAlt:
      'Dokumen Daftar Riwayat Hidup (CV) berwarna putih dan biru milik Khalisa Khairiah Hanifah yang memuat data pribadi, riwayat pendidikan SDN 002 Waru hingga SMKN 4 PPU, pengalaman, dan keahlian',
    description:
      'Tugas Sejarah mengenai penulisan sejarah diri (autobiografi/daftar riwayat hidup) secara kronologis: merangkum data pribadi, jejak pendidikan dari SDN 002 Waru (2018–2023), SMPN 13 PPU (2023–2026), hingga SMKN 4 PPU (2026–2028), pengalaman pidato serta pembawa acara bahasa Inggris, dan keahlian di bidang ilustrasi serta animasi.',
    glowRgb: '30, 58, 138',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'id-card-dkv',
    subject: 'DDK 1',
    title: 'Desain ID Card — SMKN 4 PPU X DKV',
    medium: 'Tata Letak Cetak & Identitas',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_123503_384858d1.png',
    imageAlt:
      'Desain ID Card vertikal bernuansa biru-hijau teal dengan ornamen floral dan tipografi Khalisa Khairiah Hanifah X DKV SMKN 4 PPU',
    description:
      'Tugas DDK 1 merancang kartu identitas siswa jurusan DKV dengan perpaduan ornamen floral halus, palet warna teal, dan hierarki tipografi resmi sekolah.',
    glowRgb: '45, 138, 144',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'tugas-ddk2-k3',
    subject: 'DDK 2',
    title: 'Ilustrasi Etika & K3 Kerja — Sikap Kerja dan Komunikasi Tim',
    medium: 'Ilustrasi Lineart & Tipografi · Tugas K3',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/TUGAS_K3_9f3af405.png',
    imageAlt:
      'Dua panel ilustrasi lineart hitam putih Tugas K3: sikap duduk tegak fokus bekerja di meja kerja dengan laptop serta cara menegur rekan kerja dengan lembut',
    description:
      'Tugas K3 DDK 2 berupa dua panel ilustrasi lineart mengenai penerapan sikap kerja yang sehat dan etika berkomunikasi di lingkungan kerja: menjaga postur duduk tegak serta fokus di meja kerja sendiri, dan menegur atau mengingatkan rekan kerja secara lembut saat terjadi kekeliruan.',
    glowRgb: '82, 82, 91',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'tugas-ddk2-mind-mapping-poster-parkir',
    subject: 'DDK 2',
    title: 'Brainstorming & Mind Mapping — Pengumpulan Ide Poster Parkir Liar',
    medium: 'Mind Mapping · Catatan Pra-Produksi',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.50.41_009016ff.jpeg',
    imageAlt:
      'Peta pikiran (mind mapping) tulisan tangan di buku catatan berjudul Brainstorming/Mind mapping Poster Parkir Liar yang merinci ide maskot, konsep elemen, pemilihan warna, serta kata dan data yang akan ditampilkan',
    description:
      'Tahap pengumpulan ide (brainstorming & mind mapping) sebelum membuat sketsa poster parkir liar di DDK 2—memetakan gagasan mengenai maskot, konsep elemen dan latar, palet warna yang kontras dan nyaman dilihat, serta pemilihan pesan, peringatan, bahaya, dan konsekuensi aturan parkir.',
    glowRgb: '37, 99, 235',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'tugas-ddk2-sketsa-poster-parkir',
    subject: 'DDK 2',
    title: 'Sketsa Konsep Poster Parkir — Pensil di Kertas',
    medium: 'Sketsa Manual · Pensil di Buku Gambar',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.14.37_e99c98a5.jpeg',
    imageAlt:
      'Sketsa pensil konsep poster tampak atas dua mobil dan tulisan Parkirlah Dengan Benar',
    galleryItems: [
      {
        image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.14.37_e99c98a5.jpeg',
        imageAlt:
          'Sketsa pensil konsep poster tampak atas dua mobil dan tulisan Parkirlah Dengan Benar',
        label: 'Sketsa · Parkirlah Dengan Benar',
      },
      {
        image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.14.36_cdd410df.jpeg',
        imageAlt:
          'Sketsa pensil konsep poster perspektif jalan, rambu P, dan tulisan Stop Parkir Liar!!',
        label: 'Sketsa · Stop Parkir Liar!!',
      },
    ],
    description:
      'Dua sketsa pensil awal di atas kertas sebelum masuk tahap digitalisasi poster DDK 2: rancangan komposisi tampak atas "Parkirlah Dengan Benar" dan rancangan perspektif diagonal rambu P "Stop Parkir Liar!!".',
    glowRgb: '82, 82, 91',
  },
  {
    id: 'tugas-ddk2-poster-parkir-gabungan',
    subject: 'DDK 2',
    title: 'Poster Kampanye & Layanan Publik — Parkir Liar',
    medium: 'Poster Infografis & Ilustrasi Vektor',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/PARKIR_LIAR_POSTER_SIMPLE_1b422f3a.png',
    imageAlt:
      'Poster grafis minimalis berwarna merah bertuliskan Perhatikan Posisi Parkir Anda dengan ilustrasi tampak atas mobil di area parkir',
    galleryItems: [
      {
        image: './assets/aistudio/PARKIR_LIAR_POSTER_SIMPLE_1b422f3a.png',
        imageAlt:
          'Poster grafis minimalis berwarna merah bertuliskan Perhatikan Posisi Parkir Anda dengan ilustrasi tampak atas mobil di area parkir',
        label: 'Perhatikan Posisi Parkir Anda',
      },
      {
        image: './assets/aistudio/Screenshot_2026-11-18_123543_14125525.png',
        imageAlt:
          'Poster kampanye Stop Parkir Liar berwarna merah dengan rambu larangan parkir dan ilustrasi jalan raya diagonal',
        label: 'Stop Parkir Liar',
      },
    ],
    description:
      'Hasil digitalisasi kedua sketsa poster DDK 2 dalam satu kesatuan seri kampanye: poster minimalis tampak atas "Perhatikan Posisi Parkir Anda" serta poster perspektif jalan diagonal "Stop Parkir Liar" dengan kontras warna merah yang tegas.',
    glowRgb: '185, 38, 18',
  },
  {
    id: 'robot-maskot-coreldraw',
    subject: 'DDK 3',
    title: 'Maskot Robot — Menguasai Aplikasi CorelDRAW',
    medium: 'Ilustrasi Vektor · CorelDRAW',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/KHALISA_XDKV_MASKOT_57010ad5.png',
    imageAlt:
      'Ilustrasi vektor maskot robot berwarna abu-abu kebiruan dengan emblem kunci pas kuning-hijau buatan pertama kali di CorelDRAW',
    description:
      'Tugas DDK 3 untuk menguasai aplikasi desain vektor CorelDRAW melalui pembuatan maskot robot pertama—melatih penguasaan kurva, pewarnaan vektor, dan bentuk geometris secara cepat.',
    glowRgb: '102, 148, 158',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'tugas-roda-warna',
    subject: 'Seni Budaya',
    title: 'Color Wheel — Studi Harmoni 12 Warna',
    medium: 'Cat Manual & Teori Warna · DDK 4',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_130356_e6cde9ae.png',
    imageAlt:
      'Karya tugas manual color wheel atau roda warna 12 spektrum dari kuning, oranye, merah, ungu, biru hingga hijau',
    description:
      'Tugas gabungan DDK 4 & Seni Budaya berupa pembuatan color wheel (roda warna) 12 spektrum dengan pencampuran warna primer, sekunder, dan tersier secara manual untuk melatih kepekaan gradasi dan harmoni warna.',
    glowRgb: '192, 72, 168',
    aspectClass: 'aspect-[4/4]',
  },
  {
    id: 'tugas-tipografi-gwendolyn',
    subject: 'Seni Budaya',
    title: 'Tipografi Manual — Font Gwendolyn Bold',
    medium: 'Hand-Lettering & Kaligrafi · DDK 4',
    semester: 'Semester Ganjil',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_130347_74629d4d.png',
    imageAlt:
      'Lembar latihan tipografi tulisan tangan huruf a hingga z meniru gaya huruf sambung Gwendolyn Bold',
    description:
      'Latihan menggambar struktur huruf kaligrafi a sampai z secara manual (gabungan DDK 4 & Seni Budaya) untuk memahami ketebalan garis, lengkung, dan ritme font Gwendolyn Bold.',
    glowRgb: '126, 76, 178',
    aspectClass: 'aspect-[4/4]',
  },
];

export interface SkillItem {
  title: string;
  tools: string;
  description: string;
}

export const SKILLS: SkillItem[] = [
  {
    title: 'Ilustrasi Karakter & Storytelling',
    tools: 'ibisPaint X · Digital Painting',
    description:
      'Mengolah lineart ekspresif, ekspresi wajah, pencahayaan dramatis, serta komposisi adegan yang bercerita.',
  },
  {
    title: 'Animasi Tweening & Frame-by-Frame',
    tools: 'Alight Motion · FlipaClip',
    description:
      'Menghidupkan gerak karakter melalui animasi bingkai demi bingkai, lip-sync, dan transisi keyframe halus.',
  },
  {
    title: 'Desain Grafis, Poster & Identitas',
    tools: 'CorelDRAW · Tata Letak Cetak',
    description:
      'Merancang poster layanan publik, kartu identitas (ID Card), dan ilustrasi maskot vektor yang komunikatif.',
  },
  {
    title: 'Teori Warna & Tipografi Manual',
    tools: 'Roda Warna · Hand-Lettering',
    description:
      'Memahami harmoni spektrum warna, pencampuran cat manual, serta struktur ketebalan garis huruf kaligrafi.',
  },
  {
    title: 'Desain Karakter Orisinal & Fan Art',
    tools: 'Character Sheet · Concept Art',
    description:
      'Menyusun desain karakter lengkap dengan siluet busana, palet konsisten, dan interpretasi ulang karakter ikonik.',
  },
  {
    title: 'Adaptasi Cepat Alat Desain Baru',
    tools: 'Mandiri & Cepat Belajar',
    description:
      'Mampu menguasai perangkat lunak baru dengan cepat lewat sedikit arahan sambil terus mendalami detail fiturnya.',
  },
];

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  outputs: string[];
  timeline: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01.',
    title: 'Ilustrasi Karakter & Visual Storytelling',
    subtitle: 'Menerjemahkan ide atau kisah Anda ke dalam gambar penuh emosi.',
    description:
      'Melayani pesanan ilustrasi karakter orisinal maupun eksplorasi ulang karakter (fan art) dengan penekanan pada pencahayaan dramatis, ekspresi, dan komposisi naratif—cocok untuk sampul cerita, hadiah personal, maupun aset konten kreator.',
    outputs: [
      'Diskusi Konsep & Penentuan Pose',
      'Persetujuan Sketsa & Pencahayaan',
      'Berkas Resolusi Tinggi (PNG/JPG)',
    ],
    timeline: '5–10 Hari',
  },
  {
    number: '02.',
    title: 'Desain Karakter Orisinal (Character Sheet)',
    subtitle: 'Membangun karakter yang berjiwa, konsisten, dan siap dikembangkan.',
    description:
      'Membantu penulis, kreator, maupun pengembang gim indie merumuskan tampilan karakter dari nol—mulai dari siluet, palet warna, detail busana, hingga lembar ekspresi agar karakter terasa hidup dan mudah direplikasi.',
    outputs: [
      'Lembar Desain Karakter Penuh',
      'Variasi Ekspresi & Detail Atribut',
      'Panduan Palet Warna',
    ],
    timeline: '1–2 Minggu',
  },
  {
    number: '03.',
    title: 'Animasi Pendek & Animatic',
    subtitle: 'Menghidupkan karakter lewat ritme gerak dan penuturan adegan.',
    description:
      'Mengerjakan animasi pendek, animatic cerita, maupun motion loop sederhana yang disesuaikan dengan alunan audio atau naskah Anda—mulai dari tahap papan cerita (storyboard) hingga pewarnaan akhir.',
    outputs: [
      'Storyboard & Animatic Kasar',
      'Animasi Karakter Frame-by-Frame',
      'Video Siap Unggah (MP4)',
    ],
    timeline: '2–4 Minggu',
  },
];

export interface CreativeStep {
  step: string;
  title: string;
  stage: string;
  description: string;
}

export const CREATIVE_PROCESS: CreativeStep[] = [
  {
    step: '01',
    title: 'Diskusi Ide & Suasana',
    stage: 'Tahap Konsep',
    description:
      'Memahami latar belakang cerita, kepribadian karakter, nuansa emosi, dan referensi visual yang ingin dituju sejak awal.',
  },
  {
    step: '02',
    title: 'Sketsa Kasar & Komposisi',
    stage: 'Tahap Eksplorasi',
    description:
      'Menyusun beberapa pilihan pose, sudut pandang kamera, serta penempatan cahaya agar alur cerita gambar langsung terasa.',
  },
  {
    step: '03',
    title: 'Garis, Warna & Pencahayaan',
    stage: 'Tahap Menggambar · ibisPaint X',
    description:
      'Mengolah lineart ekspresif, palet warna, dan efek pencahayaan dramatis di ibisPaint X sehingga setiap karakter tampak hidup dan berjiwa.',
  },
  {
    step: '04',
    title: 'Gerak & Penyempurnaan',
    stage: 'FlipaClip & Alight Motion',
    description:
      'Menghidupkan gerak frame-by-frame di FlipaClip lalu menyempurnakan tweening, transisi, dan efek pencahayaan gerak di Alight Motion.',
  },
];

export interface CreativeAppTool {
  name: string;
  role: string;
  description: string;
  icon: string;
  iconAlt: string;
}

export const CREATIVE_APPS: CreativeAppTool[] = [
  {
    name: 'ibisPaint X',
    role: 'Menggambar Ilustrasi & Karakter',
    description:
      'Digunakan untuk sketsa konsep, lineart bersih, pewarnaan detail, hingga pengolahan pencahayaan dramatis pada karya ilustrasi.',
    icon: './assets/aistudio/66fb72c44a7b547237f7a3bd7159a01c_d35a8b31.jpg',
    iconAlt: 'Ikon aplikasi menggambar digital ibisPaint X',
  },
  {
    name: 'Alight Motion',
    role: 'Animasi Tweening & Kompositing',
    description:
      'Digunakan untuk mengolah gerak tweening keyframe yang halus, pergerakan kamera, dan penyatuan efek pencahayaan adegan.',
    icon: './assets/aistudio/eed1701d6a84524662f9ba0a6a775346_36be5bc6.jpg',
    iconAlt: 'Ikon aplikasi animasi tweening Alight Motion',
  },
  {
    name: 'FlipaClip',
    role: 'Animasi Frame per Frame',
    description:
      'Digunakan untuk menggambar animasi bingkai demi bingkai agar ekspresi wajah, lip-sync, dan gerak karakter terasa organik.',
    icon: './assets/aistudio/c67690f174bda4aa56f8d3e05158c12a_7133f625.jpg',
    iconAlt: 'Ikon aplikasi animasi frame per frame FlipaClip',
  },
];

export interface ArtisticFocus {
  title: string;
  medium: string;
  description: string;
}

export const ARTISTIC_FOCUSES: ArtisticFocus[] = [
  {
    title: 'Desain Karakter Orisinal & Interpretasi Ulang',
    medium: 'Character Sheet · Fan Art · Concept Art',
    description:
      'Merancang karakter baru dengan siluet dan busana yang mudah dikenali, sekaligus mengeksplorasi ulang karakter ikonik lewat sudut pandang artistik personal.',
  },
  {
    title: 'Pencahayaan Dramatis & Visual Storytelling',
    medium: 'Ilustrasi Adegan · Mood & Color Key',
    description:
      'Mengutamakan kontras cahaya hangat, siluet, dan ekspresi wajah untuk membangun ketegangan maupun kehangatan naratif dalam satu bingkai gambar.',
  },
  {
    title: 'Animatic & Animasi Pendek Berbasis Audio',
    medium: 'Frame-by-Frame · Lip-sync · Motion Loop',
    description:
      'Menyatukan alur musik atau dialog dengan gerak karakter yang ekspresif untuk menyampaikan emosi cerita secara dinamis.',
  },
];

export type ArtworkCategory =
  | 'Semua'
  | 'Ilustrasi Karakter'
  | 'Desain Karakter'
  | 'Poster & Editorial';

export interface GalleryArtwork {
  id: string;
  title: string;
  category: Exclude<ArtworkCategory, 'Semua'>;
  medium: string;
  year: string;
  image: string;
  imageAlt: string;
  description: string;
  glowRgb: string;
  aspectClass?: string;
  isCustom?: boolean;
}

export const GALLERY_ARTWORKS: GalleryArtwork[] = [
  {
    id: 'karya-benang-merah',
    title: 'Benang Merah — Ilustrasi Karakter SPIQZIVA',
    category: 'Ilustrasi Karakter',
    medium: 'Digital Painting · ibisPaint X',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_083105_b24492be.png',
    imageAlt:
      'Ilustrasi karakter berkerudung dan jubah merah maroon memegang gunting dan benang merah di latar hutan malam gelap bertuliskan SPIQZIVA',
    description:
      'Ilustrasi visual storytelling bernuansa dramatis yang menonjolkan kontras cahaya hangat di balik kegelapan hutan serta simbolisme benang merah.',
    glowRgb: '185, 45, 58',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'karya-dua-karakter-orisinal',
    title: 'Dua Karakter Orisinal — Concept Sheet',
    category: 'Desain Karakter',
    medium: 'Character Design · Lineart & Flat Color',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_104422_dabeca32.png',
    imageAlt:
      'Lembar desain dua karakter orisinal berdampingan: karakter berambut cokelat dengan syal yin-yang dan karakter berkepala monitor TV warna',
    description:
      'Eksplorasi desain karakter orisinal yang memadukan siluet busana kontras, palet warna seimbang, serta karakter berkepala monitor CRT bergaya retro.',
    glowRgb: '99, 102, 241',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'karya-angelic-traveler',
    title: 'Komposisi Tiga Panel — Angelic Traveler',
    category: 'Ilustrasi Karakter',
    medium: 'Ilustrasi Multi-Panel · ibisPaint X',
    year: '2026',
    image: './assets/aistudio/Screenshot_2026-11-18_104438_a1d3acd6.png',
    imageAlt:
      'Ilustrasi karakter bersayap bertopi lebar dalam komposisi tiga panel langit awan dan pepohonan senja dengan watermark SPIQZIVA',
    description:
      'Studi komposisi tiga panel bertingkat untuk membangun kesan gerak melayang serta transisi suasana langit cerah menuju senja hangat.',
    glowRgb: '202, 138, 68',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'karya-spiqziva-sky-lens',
    title: 'Langit & Lensa — Ilustrasi Karakter Spiqziva',
    category: 'Ilustrasi Karakter',
    medium: 'Digital Painting · ibisPaint X',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.00.09_a67288eb.jpeg',
    imageAlt:
      'Ilustrasi karakter berambut putih bermata biru vertikal dalam jas motif floral gelap dengan kolase jendela awan biru serta lingkaran bidik dan garis merah bertanda Spiqziva',
    description:
      'Eksplorasi komposisi digital dengan efek kolase potongan langit berawan, gradasi cahaya biru dingin, serta aksen garis dan lingkaran bidik merah yang kontras.',
    glowRgb: '37, 99, 235',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'karya-spiqziva-samudra-hijau',
    title: 'Samudra Zamrud — Ilustrasi Karakter SPIQZIVA',
    category: 'Ilustrasi Karakter',
    medium: 'Digital Painting · ibisPaint X',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.00.39_25ac762a.jpeg',
    imageAlt:
      'Lukisan digital karakter bermahkota dan kalung kerang berbaring di atas ombak air hijau zamrud di bawah langit berpendar bertuliskan SPIQZIVA',
    description:
      'Lukisan digital bernuansa mistis samudra yang menonjolkan sapuan kuas prismatik, pencahayaan lembut dari arah cakrawala, dan palet hijau toska.',
    glowRgb: '13, 148, 136',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'karya-wemmbu-eggchan-spiqziva',
    title: 'Wemmbu & Eggchan — Desain Karakter SPIQZIVA',
    category: 'Desain Karakter',
    medium: 'Character Design · Digital Illustration',
    year: '2026',
    image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.26.03_aca03f0b.jpeg',
    imageAlt:
      'Ilustrasi dua karakter berdampingan bertanda Spiqziva: karakter ungu bertanduk bernama Wemmbu menyapa Sup dan karakter bersayap bernama Eggchan menyapa hi',
    description:
      'Eksplorasi desain dua karakter bertolak belakang—Wemmbu dengan palet ungu gelap bertanduk dan Eggchan berjubah abu-abu dengan sayap putih—menonjolkan kontras siluet serta ekspresi sapaan ringan.',
    glowRgb: '126, 34, 206',
    aspectClass: 'aspect-[4/3]',
  },
];

export interface IpasToolItem {
  id: string;
  order: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  description: string;
  fitMode: 'cover' | 'contain';
  tone: 'blue' | 'purple';
}

export interface IpasProcessPhoto {
  id: string;
  stepLabel: string;
  title: string;
  medium: string;
  year: string;
  image: string;
  imageAlt: string;
  description: string;
  glowRgb: string;
}

export interface IpasCustomResult {
  title: string;
  summary: string;
  videoUrl?: string;
  mediaUrl?: string;
  externalUrl?: string;
}

export const IPAS_PROJECT = {
  eyebrow: 'Proyek IPAS',
  heading: 'Animasi Edukasi IPAS: Permasalahan, Solusi & Proses Berkarya.',
  lead: 'Dokumentasi lengkap tugas Ilmu Pengetahuan Alam dan Sosial (IPAS) bertema pengelolaan sampah 3R (Reduce, Reuse, Recycle) dan Ecobrick yang diproduksi menjadi film animasi pendek.',
  pillars: [
    {
      index: '01',
      label: 'Permasalahan',
      title: 'Sampah Plastik & Kebiasaan Buang Sampah Sembarangan',
      description:
        'Kurangnya kepedulian terhadap sampah plastik sekali pakai di lingkungan sekolah dapat memicu bau tak sedap, penyakit, pencemaran kualitas air, hingga banjir apabila dibiarkan menumpuk tanpa pengelolaan.',
      tone: 'blue' as const,
    },
    {
      index: '02',
      label: 'Latar Belakang',
      title: 'Mengajak Siswa Peduli Lewat Cerita Sehari-hari',
      description:
        'Pesan pelestarian lingkungan dalam mata pelajaran IPAS akan lebih mudah diterima oleh pelajar bila disampaikan melalui dialog akrab dua sahabat mengenai kebiasaan bersih-bersih dan pemanfaatan ecobrick.',
      tone: 'purple' as const,
    },
    {
      index: '03',
      label: 'Solusi',
      title: 'Animasi Edukasi Gerakan 3R (Reduce, Reuse, Recycle)',
      description:
        'Menyajikan film animasi pendek yang menjelaskan langkah nyata 3R—mengurangi plastik sekali pakai dengan tumbler/tas kain, memakai ulang botol dan wadah, serta mengolah sampah menjadi kompos dan kerajinan ecobrick.',
      tone: 'blue' as const,
    },
  ],
  toolsTitle: 'Perangkat Keras & Aplikasi Produksi Proyek IPAS',
  toolsDescription:
    'Kombinasi perangkat tablet portabel dengan aplikasi menggambar dan aplikasi penyuntingan gerak untuk memproduksi animasi dari sketsa hingga hasil akhir.',
  tools: [
    {
      id: 'ipas-alat-tablet',
      order: '01 · Perangkat Utama',
      name: 'Tablet Gambar',
      role: 'Perangkat Keras Produksi',
      image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_06.32.48_df13adca.jpeg',
      imageAlt:
        'Foto tablet dengan sampul lipat gelap di atas meja putih yang digunakan untuk menggambar dan membuat animasi IPAS',
      description:
        'Perangkat utama yang digunakan selama pengerjaan proyek IPAS, mulai dari pembuatan sketsa karakter, penataan layer, hingga proses penyuntingan animasi.',
      fitMode: 'cover',
      tone: 'blue',
    },
    {
      id: 'ipas-alat-ibispaintx',
      order: '02 · Aplikasi Menggambar',
      name: 'ibisPaint X',
      role: 'Sketsa, Lineart & Aset Warna',
      image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.12.23_8d16b274.jpeg',
      imageAlt: 'Ikon aplikasi ibisPaint X dengan logo huruf ip dan roda warna pelangi',
      description:
        'Digunakan untuk menggambar aset karakter, ragam ekspresi wajah, latar adegan, serta merapikan lineart dan warna dasar sebelum dianimasikan.',
      fitMode: 'contain',
      tone: 'purple',
    },
    {
      id: 'ipas-alat-alightmotion',
      order: '03 · Aplikasi Animasi',
      name: 'Alight Motion',
      role: 'Animasi, Gerak & Penggabungan Adegan',
      image: './assets/aistudio/WhatsApp_Image_2026-12-07_at_12.12.37_a962d554.jpeg',
      imageAlt: 'Ikon aplikasi Alight Motion dengan simbol pusaran garis hijau mint di latar gelap',
      description:
        'Digunakan untuk menggerakkan aset gambar, mengatur keyframe transisi adegan, serta menyusun keseluruhan alur animasi edukasi IPAS.',
      fitMode: 'contain',
      tone: 'blue',
    },
  ] as IpasToolItem[],
  processTitle: 'Tahap Pembuatan Aset, Lineart Adegan & Timelapse Pengerjaan',
  processDescription:
    'Mulai dari video timelapse proses menggambar aset dan latar di ibisPaint X hingga tangkapan layar lineart dialog, blocking objek, dan sketsa ekspresi karakter.',
  processVideo: {
    label: 'Video Proses Pengerjaan · Timelapse ibisPaint X',
    title: 'Proses Menggambar Aset, Latar & Ilustrasi 3R',
    videoUrl:
      './assets/aistudio/WhatsApp_Video_2026-12-07_at_12.32.34__1__bea5e5f8.mp4',
    description:
      'Rekaman timelapse proses pembuatan animasi tugas IPAS di ibisPaint X—memperlihatkan pembuatan sketsa karakter, penataan latar kelas dan halaman sekolah, penggambaran diagram 3R (Reduce, Reuse, Recycle), serta pewarnaan setiap adegan sebelum digabungkan menjadi animasi.',
  },
  processPhotos: [
    {
      id: 'ipas-proses-dialog-lineart',
      stepLabel: 'Tahap 01 · Lineart Adegan Dialog',
      title: 'Frame Dialog Dua Karakter — ibisPaint',
      medium: 'Lineart Animasi · ibisPaint',
      year: '2026',
      image: './assets/aistudio/Screenshot_2026-12-07_120043_c0cf9ca7.png',
      imageAlt:
        'Tangkapan layar ibisPaint lineart hitam putih dua karakter sedang berdialog, satu tersenyum dan satu berkacamata merah serta berhijab',
      description:
        'Penyusunan ekspresi wajah dan kontak mata antara dua karakter utama pada adegan percakapan pembuka sebelum pewarnaan.',
      glowRgb: '37, 99, 235',
    },
    {
      id: 'ipas-proses-blocking-objek',
      stepLabel: 'Tahap 02 · Blocking & Objek Adegan',
      title: 'Frame Aksi Karakter & Objek Hijau — ibisPaint',
      medium: 'Blocking Gerak & Flat Color · ibisPaint',
      year: '2026',
      image: './assets/aistudio/Screenshot_2026-12-07_120052_d606b259.png',
      imageAlt:
        'Tangkapan layar ibisPaint frame animasi karakter berdiri di depan objek tempat atau meja berwarna hijau muda',
      description:
        'Pemisahan layer gerak lengan karakter dan objek berwarna hijau sebagai penanda visual adegan aksi pada animasi IPAS.',
      glowRgb: '126, 34, 206',
    },
    {
      id: 'ipas-proses-sketsa-karakter',
      stepLabel: 'Tahap 03 · Kanvas Sketsa Aset',
      title: 'Sketsa Aset & Ragam Ekspresi — ibisPaint X',
      medium: 'Sketsa Konsep · ibisPaint X',
      year: '2026',
      image: './assets/aistudio/Screenshot_2026-11-18_124103_9cccfbc0.png',
      imageAlt:
        'Tangkapan layar sketsa kasar aset karakter dan ragam ekspresi wajah animasi tugas IPAS di aplikasi ibisPaint X',
      description:
        'Kanvas persiapan ragam ekspresi karakter, pose, dan properti pendukung sebelum dirapikan garisnya menjadi frame animasi.',
      glowRgb: '99, 102, 241',
    },
  ] as IpasProcessPhoto[],
  defaultResult: {
    title: 'Hasil Akhir Animasi Edukasi IPAS — Gerakan 3R & Ecobrick',
    summary:
      'Film animasi pendek IPAS yang mengisahkan dua sahabat menerapkan prinsip 3R (Reduce, Reuse, Recycle) dan pembuatan ecobrick untuk menjaga kebersihan sekolah, ditutup dengan pesan: "Sampah kecil yang kamu jatuhkan, bisa menjadi luka besar untuk bumi. Tapi dari tanganmu juga, sampah itu bisa berubah menjadi manfaat."',
    videoUrl:
      './assets/aistudio/WhatsApp_Video_2026-12-07_at_12.51.50_76fed0b1.mp4',
  } as IpasCustomResult,
};

export interface AnimationItem {
  id: string;
  title: string;
  platform: string;
  duration: string;
  year: string;
  thumbnail: string;
  thumbnailAlt: string;
  description: string;
  watchUrl: string;
}

export const ANIMATIONS: AnimationItem[] = [
  {
    id: 'anim-terashite',
    title: 'Terashite Agetai Na — Animasi Karakter SPIQZIVA',
    platform: 'YouTube',
    duration: '01:18',
    year: '2026',
    thumbnail: './assets/aistudio/Screenshot_2026-11-17_091854_0a55824a.png',
    thumbnailAlt:
      'Cuplikan animasi Terashite Agetai Na menampilkan karakter SPIQZIVA berjas putih dan empat karakter mini',
    description:
      'Animasi musikal pendek dengan sinkronisasi gerak karakter, ekspresi chibi, dan transisi pencahayaan pastel.',
    watchUrl: 'https://www.youtube.com',
  },
  {
    id: 'anim-my-moon-my-man',
    title: 'My Moon My Man — Animatic & Ekspresi CRT',
    platform: 'Instagram',
    duration: '00:45',
    year: '2026',
    thumbnail: './assets/aistudio/Screenshot_2026-11-18_085447_fee4e0c3.png',
    thumbnailAlt:
      'Cuplikan animasi My Moon My Man dengan karakter berkepala monitor CRT dan tipografi editorial',
    description:
      'Eksperimen animatic ritmis yang memadukan efek layar statis retro, pencahayaan dramatis, dan tipografi kinetik.',
    watchUrl: 'https://www.instagram.com',
  },
  {
    id: 'anim-golden-hour',
    title: 'Golden Hour — Studi Gerak & Pencahayaan Senja',
    platform: 'TikTok',
    duration: '00:52',
    year: '2026',
    thumbnail: './assets/aistudio/Screenshot_2026-11-18_082845_8299a626.png',
    thumbnailAlt:
      'Cuplikan animasi Golden Hour dengan siluet karakter berambut hijau muda di bawah cahaya senja',
    description:
      'Cuplikan animasi pendek berfokus pada atmosfer cahaya senja hangat, gerak kain syal, dan komposisi sinematis.',
    watchUrl: 'https://www.tiktok.com',
  },
];

export interface SocialAccountItem {
  id: string;
  platform: string;
  handle: string;
  url: string;
  description: string;
}

export const SOCIAL_ACCOUNTS: SocialAccountItem[] = [
  {
    id: 'social-instagram',
    platform: 'Instagram',
    handle: '@spiqziva',
    url: 'https://www.instagram.com',
    description:
      'Galeri utama untuk ilustrasi karakter, lembar konsep, dan proses mewarnai.',
  },
  {
    id: 'social-youtube',
    platform: 'YouTube',
    handle: 'SPIQZIVA',
    url: 'https://www.youtube.com',
    description:
      'Kanal video animasi pendek, animatic cerita, dan proses berkarya penuh.',
  },
  {
    id: 'social-tiktok',
    platform: 'TikTok',
    handle: '@spiqziva',
    url: 'https://www.tiktok.com',
    description:
      'Cuplikan gerak tweening, frame-by-frame, dan eksperimen pencahayaan.',
  },
  {
    id: 'social-x',
    platform: 'X (Twitter)',
    handle: '@spiqziva',
    url: 'https://x.com',
    description:
      'Sketsa cepat harian, eksplorasi ide karakter, serta info pembukaan komisi.',
  },
];
