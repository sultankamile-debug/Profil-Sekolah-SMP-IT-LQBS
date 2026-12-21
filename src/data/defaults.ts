import type {
  Achievement,
  GalleryItem,
  NewsArticle,
  SchoolSettings,
  SpmbSettings,
  Testimonial,
} from '../types/school';

export const ASSETS = {
  heroCampus: '/assets/aistudio/AC1898C2-DF3F-4E98-8E9F-E164FF617ED6_L0_001_c843e371.jpg',
  logoOfficial: '/assets/aistudio/LOGO_LQBS_49dd06e6.jpg',
  programTahfidz:
    '/assets/aistudio/1000014954_0da739c9ac9f223330627cc0090ad283-11_19_2025__10_01_31_AM_c3ceec2a.jpg',
  programCoding:
    '/assets/aistudio/1000011506_7a221763de057d734a831ca4d9963ff9-11_17_2025__10_42_53_AM_d0b91e2d.jpg',
  programBilingual: '/assets/aistudio/DSC04079_fde455d2.JPG',
  facilityDormitory: '/src/assets/images/facility_dormitory_1797819146769.jpg',
  facilityMosque: '/src/assets/images/facility_mosque_1797819148503.jpg',
  facilityFutsal: '/src/assets/images/facility_futsal_campus_1797819147328.jpg',
};

export const DEFAULT_SCHOOL_SETTINGS: SchoolSettings = {
  schoolName: "SMP IT Lampung Qur'anic Boarding School",
  shortName: 'LQBS Lampung',
  tagline: 'Pintar Ngaji, Jago IT',
  footerTagline: "Pesantren Qur'an dan Teknologi di Lampung",
  logoUrl: ASSETS.logoOfficial,
  heroTitle: "Membangun Generasi Qur'ani, Cerdas, Kreatif, dan Berdaya Saing.",
  heroSubtitle:
    "Pendidikan Islam Terpadu yang Mengintegrasikan Al-Qur'an, Karakter, Bahasa, dan Teknologi.",
  heroImageUrl: ASSETS.heroCampus,
  history:
    "SMP IT Lampung Qur'anic Boarding School hadir untuk menjawab kebutuhan orang tua akan lembaga pendidikan Islam terpadu tingkat menengah pertama yang tidak hanya menekankan penguatan hafalan dan adab Qur'ani, tetapi juga membekali santri dengan kecakapan bahasa asing serta literasi teknologi modern dalam lingkungan pesantren yang kondusif.",
  vision:
    "MEWUJUDKAN GENERASI QUR'AN YANG BERKARAKTER ISLAMI SERTA UNGGUL DALAM TAHFIDZ TECHNOLOGY, BILINGUAL, DAN SCIENCE.",
  missions: [
    "Menyelenggarakan pembinaan tahsin, tahfidz, dan murojaah Al-Qur'an secara terstruktur dan berkelanjutan.",
    'Menanamkan karakter islami, adab, kemandirian, kedisiplinan, dan pembiasaan ibadah harian dalam kehidupan berasrama.',
    'Mengembangkan kompetensi coding, robotik, desain digital, dan sains sebagai bekal menghadapi tantangan masa depan.',
    'Membiasakan komunikasi aktif Bahasa Arab dan Bahasa Inggris dalam kegiatan belajar dan interaksi sehari-hari.',
  ],
  goals: [
    "Melahirkan lulusan yang mencintai Al-Qur'an serta memiliki fondasi hafalan dan bacaan yang baik.",
    'Membentuk pribadi santri yang berakhlak mulia, bertanggung jawab, dan mandiri di lingkungan masyarakat.',
    'Menumbuhkan logika berpikir kritis, kreativitas, dan kemampuan pemecahan masalah berbasis teknologi.',
    'Mempersiapkan generasi yang percaya diri berkomunikasi dalam dua bahasa internasional (Arab dan Inggris).',
  ],
  principalName: 'Suwarni, S.E',
  principalTitle: "Kepala SMP IT Lampung Qur'anic Boarding School",
  principalGreeting:
    "Assalamu'alaikum warahmatullahi wabarakatuh. Selamat datang di website resmi SMP IT Lampung Qur'anic Boarding School. Melalui pendidikan yang memadukan nilai-nilai Al-Qur'an, pembentukan karakter, penguasaan Bahasa Arab dan Inggris, serta pembelajaran coding dan robotik, kami berikhtiar mendampingi setiap santri tumbuh menjadi generasi yang pintar mengaji sekaligus jago di bidang teknologi.",
  campusCulture:
    'Kehidupan berasrama dibangun dengan rutinitas yang seimbang antara ibadah berjamaah, halaqah tahfidz, pembelajaran akademik di kelas, praktik laboratorium komputer dan robotik, pembiasaan bahasa, olahraga bersama, serta pembinaan kemandirian harian di bawah pendampingan para asatidz dan musyrif.',
  identityNpsn: '70059237',
  identityAccreditation: '',
  identityStatus: 'Swasta — Boarding School',
  identityProgram: 'SMP Islam Terpadu (Asrama)',
  address: 'Jl. Lintas Rawajitu, Kecamatan Banjar Margo, Kabupaten Tulang Bawang, Lampung',
  whatsapp: '081179731113',
  email: 'lampungquranicboardingschool@gmail.com',
  instagram: 'https://www.instagram.com/lampungquranic',
  facebook: 'https://www.facebook.com/search/top?q=Lampungquranic%20Boardingschool',
  tiktok: 'https://www.tiktok.com/@lampungquranicboarding',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Jl.+Lintas+Rawajitu,+Banjar+Margo,+Tulang+Bawang,+Lampung&t=&z=13&ie=UTF8&iwloc=&output=embed',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Jl.+Lintas+Rawajitu,+Banjar+Margo,+Tulang+Bawang,+Lampung',
};

export const DEFAULT_SPMB_SETTINGS: SpmbSettings = {
  title: "PENERIMAAN SISWA BARU SMP IT LAMPUNG QUR'ANIC BOARDING SCHOOL",
  subtitle: "Siapkan Generasi Qur'ani dan Jago IT Bersama Kami!",
  academicYear: 'Tahun Ajaran Terbaru (Dapat Diperbarui Admin)',
  isOpen: true,
  overview:
    "Pendaftaran peserta didik baru dilakukan secara online maupun melalui konsultasi langsung bersama panitia SPMB. Informasi resmi terkait persyaratan lengkap, jadwal seleksi, dan rincian biaya pendidikan akan disampaikan oleh panitia dan dapat diperbarui sewaktu-waktu oleh administrator sekolah.",
  requirements: [],
  flowSteps: [
    'Mengisi formulir pendaftaran online pada halaman ini secara lengkap.',
    'Melakukan konfirmasi pendaftaran ke WhatsApp panitia SPMB.',
    'Menerima informasi jadwal, persyaratan berkas, dan rincian biaya resmi dari panitia.',
    'Mengikuti tahapan observasi/seleksi sesuai jadwal resmi sekolah.',
  ],
  feeInfo: '',
  scheduleInfo: '',
  note: 'Seluruh informasi resmi biaya, jadwal, dan persyaratan berkas dapat diperbarui langsung oleh pihak sekolah melalui Dashboard Administrator.',
};

export const CORE_PROGRAMS = [
  {
    id: 'islamic-character',
    index: '01',
    title: 'Islamic Character',
    subtitle: 'Adab, Akhlak & Kemandirian',
    description:
      'Pembentukan karakter islami melalui pembiasaan akhlak mulia, kedisiplinan, tanggung jawab, kemandirian, adab, dan pembinaan ibadah sehari-hari.',
    highlights: [
      'Pembiasaan shalat berjamaah & dzikir harian',
      'Pendampingan adab kepada guru, orang tua, dan sesama',
      'Latihan kemandirian dan kedisiplinan hidup berasrama',
      'Bimbingan karakter oleh musyrif dan asatidz',
    ],
    imageUrl: ASSETS.heroCampus,
    fallbackLabel: 'Pembinaan Karakter Islami',
  },
  {
    id: 'tahfidz-quran',
    index: '02',
    title: "Tahfidz Al-Qur'an",
    subtitle: 'Tahsin, Hafalan & Murojaah',
    description:
      "Program pembelajaran Al-Qur'an terstruktur dengan pendampingan halaqah untuk membangun kualitas bacaan sekaligus ketekunan menjaga hafalan.",
    highlights: [
      "Tahsin Al-Qur'an & perbaikan bacaan",
      "Tahfidz Al-Qur'an secara terukur",
      'Murojaah hafalan rutin harian',
      'Pembelajaran makharijul huruf dan tajwid',
    ],
    imageUrl: ASSETS.programTahfidz,
    fallbackLabel: "Halaqah Tahfidz Al-Qur'an",
  },
  {
    id: 'coding-robotik',
    index: '03',
    title: 'Coding & Robotik',
    subtitle: 'Teknologi, Logika & Kreativitas',
    description:
      'Pembelajaran teknologi aplikatif untuk melatih logika, kreativitas, dan kemampuan pemecahan masalah sejak usia SMP.',
    highlights: [
      'Scratch Programming & pembuatan game edukasi',
      'Micro:bit & Tiny:bit Smart Robot',
      'Lego WeDo 2.0 & proyek robotik kreatif',
      'Tinkercad 3D Design & literasi komputer',
    ],
    imageUrl: ASSETS.programCoding,
    fallbackLabel: 'Laboratorium Coding & Robotik',
  },
  {
    id: 'bilingual-bahasa',
    index: '04',
    title: 'Bilingual Bahasa',
    subtitle: 'Bahasa Arab & Bahasa Inggris',
    description:
      'Penguatan kemampuan komunikasi dua bahasa internasional secara bertahap melalui kosakata harian, percakapan, dan pembiasaan di asrama.',
    highlights: [
      'Hafalan mufrodat Bahasa Arab harian',
      'Vocabulary memorization Bahasa Inggris',
      'Daily conversation & praktik komunikasi aktif',
      'Pembiasaan bahasa dalam aktivitas sekolah',
    ],
    imageUrl: ASSETS.programBilingual,
    fallbackLabel: 'Pembiasaan Bilingual Arab & Inggris',
  },
];

export const DEFAULT_FACILITIES: {
  key: string;
  name: string;
  description: string;
  imageUrl: string;
}[] = [
  {
    key: 'ruang-kelas',
    name: 'Ruang Kelas',
    description: 'Ruang belajar yang nyaman dan mendukung kegiatan pembelajaran interaktif.',
    imageUrl: '',
  },
  {
    key: 'asrama',
    name: 'Asrama',
    description:
      'Lingkungan tempat tinggal santri yang mendukung pembinaan karakter, kemandirian, dan kedisiplinan.',
    imageUrl: ASSETS.facilityDormitory,
  },
  {
    key: 'dapur-ruang-makan',
    name: 'Dapur & Ruang Makan',
    description:
      'Fasilitas penyediaan makanan dan ruang makan untuk mendukung kebutuhan santri.',
    imageUrl: '',
  },
  {
    key: 'lab-komputer',
    name: 'Lab Komputer',
    description:
      'Fasilitas pembelajaran teknologi, komputer, coding, dan pengembangan keterampilan digital.',
    imageUrl: ASSETS.programCoding,
  },
  {
    key: 'masjid',
    name: 'Masjid',
    description:
      "Pusat kegiatan ibadah, pembelajaran Al-Qur'an, dan pembinaan spiritual santri.",
    imageUrl: ASSETS.facilityMosque,
  },
  {
    key: 'lapangan-futsal',
    name: 'Lapangan Futsal',
    description:
      'Fasilitas olahraga untuk mendukung kesehatan, kebugaran, dan pengembangan bakat santri.',
    imageUrl: ASSETS.facilityFutsal,
  },
];

export const ACTIVITY_AREAS = [
  'Kegiatan Tahfidz',
  'Tahsin dan Murojaah',
  'Pembelajaran Coding & Robotik',
  'Praktik Bahasa Arab & Inggris',
  'Kegiatan Olahraga',
  'Kegiatan Kepramukaan',
  'Kompetisi Akademik & Nonakademik',
  'Keislaman & Pembinaan Karakter',
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-asrama',
    title: 'Asrama Santri',
    category: 'fasilitas',
    description: 'Lingkungan hunian bersih dan tertata untuk mendukung kemandirian serta disiplin santri.',
    imageUrl: ASSETS.facilityDormitory,
    facilityKey: 'asrama',
  },
  {
    id: 'gal-masjid',
    title: 'Masjid Kampus',
    category: 'fasilitas',
    description: "Pusat shalat berjamaah, halaqah Al-Qur'an, dan pembinaan spiritual.",
    imageUrl: ASSETS.facilityMosque,
    facilityKey: 'masjid',
  },
  {
    id: 'gal-lab-komputer',
    title: 'Lab Komputer & Robotik',
    category: 'fasilitas',
    description: 'Ruang praktik Scratch, Micro:bit, Tiny:bit, Lego WeDo 2.0, dan Tinkercad 3D.',
    imageUrl: ASSETS.programCoding,
    facilityKey: 'lab-komputer',
  },
  {
    id: 'gal-futsal',
    title: 'Lapangan Futsal',
    category: 'fasilitas',
    description: 'Sarana olahraga santri untuk menjaga kebugaran dan sportivitas.',
    imageUrl: ASSETS.facilityFutsal,
    facilityKey: 'lapangan-futsal',
  },
  {
    id: 'gal-tahfidz',
    title: "Halaqah Tahfidz Al-Qur'an",
    category: 'kegiatan',
    description: 'Sesi setoran hafalan, tahsin, dan murojaah pagi bersama musyrif.',
    imageUrl: ASSETS.programTahfidz,
  },
  {
    id: 'gal-lingkungan',
    title: 'Lingkungan Sekolah Asri',
    category: 'lingkungan',
    description: "Suasana kampus yang hijau dan kondusif untuk belajar Al-Qur'an dan teknologi.",
    imageUrl: ASSETS.heroCampus,
  },
];

export const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'sample-1',
    name: 'Contoh Testimoni Wali Santri 1',
    role: 'Orang Tua / Wali Santri (Contoh — dapat diganti admin)',
    quote:
      "Alhamdulillah, perkembangan kedisiplinan ibadah dan semangat menghafal Al-Qur'an ananda sangat terasa sejak belajar di lingkungan boarding school yang memadukan tahfidz dan teknologi.",
    isSample: true,
  },
  {
    id: 'sample-2',
    name: 'Contoh Testimoni Wali Santri 2',
    role: 'Orang Tua / Wali Santri (Contoh — dapat diganti admin)',
    quote:
      'Kami mencari sekolah Islam yang juga membekali anak keterampilan masa depan. Program coding dan robotik membuat ananda semakin kreatif dan terlatih berpikir sistematis.',
    isSample: true,
  },
  {
    id: 'sample-3',
    name: 'Contoh Testimoni Alumni',
    role: 'Alumni (Contoh — dapat diganti admin)',
    quote:
      'Kebiasaan Bahasa Arab, Bahasa Inggris, dan kemandirian selama tinggal di asrama menjadi bekal berharga saat melanjutkan ke jenjang pendidikan berikutnya.',
    isSample: true,
  },
];

export const DEFAULT_NEWS: NewsArticle[] = [];
export const DEFAULT_ACHIEVEMENTS: Achievement[] = [];
