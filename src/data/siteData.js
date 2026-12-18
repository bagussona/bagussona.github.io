export function getSiteHost(fallback = "bagussona.github.io") {
  if (typeof window === "undefined") return fallback;
  const host = window.location.hostname;
  if (!host || host === "localhost" || host === "127.0.0.1") {
    return fallback;
  }
  return host;
}

export const PROFILE = {
  fullName: "BAGUS SONARANGGA RAMADHAN",
  shortName: "Bagus Sonarangga",
  initials: ["B", "S"],
  role: "Software Engineer",
  subtitle: "Fullstack Web & System Integration",
  summary:
    "Software Engineer dengan pengalaman membangun sistem informasi bisnis, REST API lintas platform (web & mobile), serta integrasi perangkat keras. Berawal dari pembelajaran intensif di Pondok Programmer, saya terbiasa menangani pengembangan end-to-end mulai dari perancangan arsitektur back-end, basis data, hingga antarmuka front-end untuk sistem HRIS, WMS, dan E-Commerce. Saya memiliki ketertarikan tinggi terhadap perkembangan teknologi, IoT, dan AI, serta terbiasa menganalisis masalah secara terstruktur dan berkolaborasi efektif dalam tim.",
  shortSummary:
    "Software Engineer dengan fokus pada pengembangan sistem informasi bisnis, REST API lintas platform (web & mobile), serta integrasi perangkat keras. Terbiasa menangani pengembangan end-to-end mulai dari arsitektur back-end, basis data, hingga antarmuka front-end.",
  location: "Bandung, Indonesia",
  githubUsername: "bagussona",
  blogUrl: "https://bagussona.github.io/blog/",
  emails: {
    primary: "bagus.sonarangga@mutif.id",
    secondary: "bagussona87@gmail.com",
  },
  phones: {
    waDisplay: "(+62) 82128 796431",
    waHref: "https://wa.me/6282128796431",
  },
};

export const SOCIAL_LINKS = {
  github: {
    label: "github.com/bagussona",
    url: "https://github.com/bagussona",
  },
  linkedin: {
    label: "linkedin.com/in/bagus-sonarangga/",
    url: "https://www.linkedin.com/in/bagus-sonarangga/",
  },
  facebook: {
    label: "facebook.com/bsona1",
    url: "https://web.facebook.com/bsona1?_rdc=1&_rdr",
  },
  instagram: {
    label: "instagram.com/bagussonaa_",
    url: "https://www.instagram.com/bagussonaa_/",
  },
  telegram: {
    label: "t.me/bagussona",
    url: "https://t.me/bagussona",
  },
};

export const EDUCATION = [
  {
    school: "SMK YPPT 1 GARUT",
    major: "Teknik Komputer dan Jaringan",
    period: "2013 - 2016",
    detail: "2013 - 2016 | Teknik Komputer dan Jaringan",
  },
  ...(new Date().getFullYear() >= 2027
    ? [
        {
          school: "UNIVERSITAS TERBUKA (UT)",
          major: "S1 - Sistem Informasi",
          period: "2027 - Sekarang",
          detail: "2027 - Sekarang | S1 Sistem Informasi",
        },
      ]
    : []),
];

export const CERTIFICATIONS = [
  {
    title: "Praktek Kerja Industri - PRAKERIN",
    issuer: "LAB. SMK YPPT GARUT",
    period: "2015",
    detail: "2015 | LAB. SMK YPPT GARUT",
  },
  {
    title: "Uji Kompetensi Teknik Komputer & Jaringan",
    issuer: "UNIVERSITAS TELKOM",
    period: "2016",
    detail: "2016 | UNIVERSITAS TELKOM",
  },
  {
    title: "Pengembangan Back-end",
    issuer: "Pondok Programmer",
    type: "Program Pembelajaran",
    period: "2021 - 2024",
    detail: "2021 - 2024 | PONDOK PROGRAMMER",
  },
];

export const SKILLS = [
  {
    category: "Pengembangan web",
    items: "PHP, JavaScript, REST API",
  },
  {
    category: "Desain antarmuka",
    items: "Figma, Photoshop",
  },
  {
    category: "Basis data",
    items: "MySQL, PostgreSQL, MongoDB",
  },
  {
    category: "Kerangka kerja dan peralatan",
    items:
      "Laravel, Livewire, Yii2, Node.js, React, AngularJS, jQuery, Bootstrap, Tailwind CSS, Hexo, Composer, npm, Git, GitHub, Postman, Docker, Linux, Apache, NGINX, Redis, VS Code.",
  },
  {
    category: "Integrasi & sistem",
    items:
      "HRIS, WMS (Barcode/QR Scanner), E-Commerce, Payment Gateway (Midtrans), RajaOngkir, Mesin Fingerprint (MP5600), Real-time (Pusher).",
  },
];

export const CORE_STACK = [
  "Laravel",
  "React",
  "Tailwind CSS",
  "PHP",
  "JavaScript",
  "REST API",
  "MySQL",
  "PostgreSQL",
  "MariaDB",
  "Docker",
  "Redis",
  "Git",
];

export const WORK_EXPERIENCE = [
  {
    company: "CV. SEHATI INDO DUA",
    role: "EDP STAFF",
    period: "25 Des 2016 - 26 Des 2017 | Kontrak",
    shortPeriod: "2016 - 2017",
    type: "Kontrak",
  },
  {
    company: "CV. SEHATI INDO DUA",
    role: "Customer Care Member",
    period: "25 Jan 2018 - 26 Jun 2020 | Kontrak",
    shortPeriod: "2018 - 2020",
    type: "Kontrak",
  },
  {
    company: "PRESTISA",
    role: "Backend Developer",
    period: "25 Okt 2021 - 25 Feb 2022 | Magang",
    shortPeriod: "2021 - 2022",
    type: "Magang",
  },
  {
    company: "MUTIF CORP",
    role: "Fullstack Web Developer",
    period: "25 Feb 2022 - Sekarang | Kontrak",
    shortPeriod: "2022 - Sekarang",
    type: "Kontrak",
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: "tookoo-dil",
    cvMeta: "April, 2021 | PHP",
    description:
      'Merancang dan membangun REST API platform e-commerce "tookoo-dil" (proyek syarat kelulusan ke-1 di Pondok Programmer).',
    env: "PHP, REST API, PostgreSQL",
    framework: "Laravel",
    repoUrl: "https://github.com/bagussona/tookoo_dil",
    demoUrl: "",
    created_at: new Date(2021, 3, 25).getTime(),
    cvGroup: "page1",
  },
  {
    id: 2,
    title: "Bank Tukar Sampah - BTS ID",
    cvTitle: "Bank Tukar Sampah ID - BTS ID",
    cvMeta: "Juli, 2021 | PHP",
    description:
      "Mengembangkan REST API aplikasi pengelolaan limbah daur ulang menjadi saldo sesuai bobot (proyek syarat kelulusan ke-2 di Pondok Programmer).",
    env: "PHP, JavaScript, REST API, PostgreSQL",
    framework: "Laravel, ReactJs, Tailwind CSS",
    repoUrl: "https://github.com/bagussona/e-Trashing",
    demoUrl: "",
    created_at: new Date(2021, 5, 25).getTime(),
    cvGroup: "page1",
  },
  {
    id: 3,
    title: "Waroeng Jajanan",
    cvMeta: "Desember, 2021 | PHP",
    description:
      "Mengembangkan aplikasi pemesanan makanan ringan berbasis web untuk mendukung operasional penjualan dan pengelolaan pesanan secara daring.",
    env: "PHP, JavaScript, PostgreSQL",
    framework: "Laravel, Blade, Bootstrap4",
    repoUrl: "https://github.com/bagussona/waroeng_jajanan",
    demoUrl: "",
    created_at: new Date(2021, 6, 25).getTime(),
    cvGroup: "page1",
    cvOrder: 4,
  },
  {
    id: 4,
    title: "Simple Management POS - SIMP",
    cvMeta: "September, 2021 | PHP",
    description:
      "Membangun REST API sistem Point of Sales untuk transaksi kasir, stok barang, dan laporan (proyek syarat kelulusan ke-3 di Pondok Programmer).",
    env: "PHP, JavaScript, REST API, PostgreSQL",
    framework: "Laravel, Blade, Bootstrap4",
    repoUrl: "https://github.com/bagussona/simp",
    demoUrl: "",
    created_at: new Date(2021, 8, 1).getTime(),
    cvGroup: "page1",
    cvOrder: 3,
  },
  {
    id: 5,
    title: "Lavender Prestisa",
    cvMeta: "Oktober, 2021 | PHP, Javascript",
    description:
      "Aplikasi web operasional tempat saya menjalani program magang sebagai Backend Developer di Prestisa.",
    env: "PHP, JavaScript, REST API, Mongo DB",
    framework: "Laravel, Angular JS",
    repoUrl: "",
    demoUrl: "https://lavender.prestisa.id/login",
    created_at: new Date(2021, 10, 25).getTime(),
    cvGroup: "page1",
  },
  {
    id: 6,
    title: "Radeeya SCARF",
    cvTitle: "Radeeya Scarf",
    cvMeta: "Desember, 2021 | PHP",
    description:
      "Toko online penjualan scarf yang terintegrasi dengan RajaOngkir untuk pengiriman seluruh Indonesia dan Payment Gateway Midtrans.",
    env: "PHP, JavaScript, PostgreSQL",
    framework: "Laravel, Livewire, Bootstrap4",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2021, 11, 25).getTime(),
    cvGroup: "page1",
  },
  {
    id: 7,
    title: "bagussona.github.io",
    description: "My Online CV.",
    env: "JavaScript",
    framework: "ReactJs, Tailwind CSS",
    repoUrl: "https://github.com/bagussona/bagussona.github.io",
    demoUrl: "https://bagussona.github.io/",
    created_at: new Date(2022, 0, 1).getTime(),
  },
  {
    id: 8,
    title: "HRIS - SIP Mutif",
    cvMeta: "Februari, 2022 | PHP",
    description:
      "Superapp HRIS lintas platform (web & mobile Android): manajemen kepegawaian, kehadiran QR Kiosk & fingerprint, izin/cuti/lembur, lembar mutabaah, payroll slip gaji OTP, gamification, serta rekrutmen.",
    cvDescription:
      "Superapp HRIS lintas platform (website & mobile Android dengan JWT REST API) di kantor Mutif. Fitur utama:",
    bullets: [
      "1. Manajemen kepegawaian, struktur organisasi & cetak paklaring",
      "2. Manajemen kehadiran (QR Kiosk & fingerprint), izin/cuti, approval & lembur",
      "3. Lembar mutabaah harian, absensi tadabur QR & jadwal sholat",
      "4. Payroll & slip gaji digital dengan verifikasi OTP",
      "5. Gamification, leaderboard & dashboard performa karyawan",
      "6. Manajemen rekrutmen bertahap & onboarding",
    ],
    env: "PHP, JavaScript, Pusher, REST API",
    framework: "Laravel",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2022, 1, 25).getTime(),
    cvGroup: "page2Left",
    featured: {
      title: "HRIS - SIP MUTIF",
      tag: "Superapp - Sistem Informasi",
      description:
        "Sistem kepegawaian lintas platform (web & mobile Android): absensi QR Kiosk & fingerprint, izin/cuti/lembur, lembar mutabaah, payroll OTP, dan rekrutmen.",
      stack: "PHP • React Native • REST API",
    },
  },
  {
    id: 9,
    title: "Indonesian Territory [Forked Project]",
    description:
      "API Statis wilayah Indonesia, Mulai dari Provinsi, Kabupaten, Kecamatan, sampai Daerah!",
    env: "JavaScript, PHP, Static API, JSON",
    framework: "#",
    repoUrl: "https://github.com/bagussona/api-wilayah-indonesia",
    demoUrl: "https://bagussona.github.io/api-wilayah-indonesia/",
    created_at: new Date(2022, 2, 25).getTime(),
  },
  {
    id: 10,
    title: "Panel Admin Taking-PO",
    cvTitle: "Admin Panel - Taking PO",
    cvMeta: "Juni, 2022 | PHP",
    description:
      "Panel admin untuk administrasi kolektif hasil pre-order yang dilakukan agen dan manajemen input produk untuk melakukan transaksi pre-order.",
    env: "PHP",
    framework: "Laravel",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2022, 5, 25).getTime(),
    cvGroup: "page2Left",
  },
  {
    id: 11,
    title: "bagussona-blog",
    description:
      "Halaman blog untuk bagussona, dibuat menggunakan hexo framework dan di hosting di gh-pages.",
    env: "EJS, MD, YAML",
    framework: "hexo",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2022, 7, 25).getTime(),
  },
  {
    id: 12,
    title: "WMS - Scanner Gudang",
    cvMeta: "2023 | PHP, Javascript",
    description:
      "Aplikasi Warehouse Management System (WMS) berbasis barcode/QR scanner untuk pencatatan stok masuk, stok keluar, opname, dan pelacakan barang gudang secara real-time.",
    env: "PHP, JavaScript, REST API, MySQL",
    framework: "Laravel",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2023, 2, 1).getTime(),
    cvGroup: "page2Right",
  },
  {
    id: 13,
    title: "Ecommerce - Sales App",
    cvMeta: "2023 | PHP, Javascript",
    description:
      "Aplikasi E-commerce dan manajemen penjualan untuk pemesanan produk, katalog, keranjang belanja, pelacakan status order, serta laporan transaksi agen dan pelanggan.",
    env: "PHP, JavaScript, REST API, MySQL",
    framework: "Laravel",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2023, 6, 1).getTime(),
    cvGroup: "page2Right",
  },
  {
    id: 14,
    title: "Integrasi Mesin Fingerprint",
    cvMeta: "2023 | Node.js",
    description:
      "Service integrasi mesin absensi fingerprint (MP5600) untuk sinkronisasi otomatis data log kehadiran karyawan ke sistem HRIS secara terjadwal dan real-time.",
    env: "Node.js, Hardware SDK, REST API",
    framework: "Node.js",
    repoUrl: "",
    demoUrl: "",
    created_at: new Date(2023, 9, 1).getTime(),
    cvGroup: "page2Right",
    featured: {
      title: "Integrasi Fingerprint MP5600",
      tag: "Hardware Integration",
      description:
        "Service integrasi mesin absensi fingerprint MP5600 untuk sinkronisasi otomatis data log kehadiran karyawan ke sistem HRIS.",
      stack: "Node • Hardware SDK • REST API",
    },
  },
];
