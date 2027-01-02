export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export type ProjectImage = {
  src: string;
  thumb?: string;
  label: string;
  alt: string;
  full?: string;
};

export type ProjectItem = {
  name: string;
  meta: string;
  summary: string;
  highlight: string;
  defaultView?: "preview" | "architecture";
  flow: string[];
  stack: string[];
  link?: {
    href: string;
    text: string;
    note?: string;
  };
  images?: ProjectImage[];
};

export type ServiceItem = {
  name: string;
  tag: string;
  summary: string;
  deliverables: string[];
  stack: string[];
};

export type ExperienceTrack = "infra" | "web" | "campus";

export type ExperiencePhoto = {
  src: string;
  alt: string;
  caption?: string;
  position?: string;
  wide?: boolean;
};

export type ExperienceItem = {
  place: string;
  shortPlace: string;
  role: string;
  period: string;
  year: string;
  track: ExperienceTrack;
  summary: string;
  highlights: string[];
  photos?: ExperiencePhoto[];
};

export type OtherProjectItem = {
  name: string;
  meta: string;
  metric: string;
  summary: string;
  stack: string[];
  repoUrl?: string;
  liveUrl?: string;
};

export type CertificationItem = {
  name: string;
  detail: string;
  href?: string;
};

export const site = {
  url: "https://haikal.zenoba.tech",
  name: "Muhammad Fikri Haikal Ariadma",
  shortName: "Fikri Haikal",
  email: "haikalariadma07@gmail.com",
  github: "https://github.com/notyourkise",
  linkedin: "https://www.linkedin.com/in/fikri-haikal-ariadma",
  cv: "/cv.pdf",
  location: {
    id: "Balikpapan, Kalimantan Timur",
    en: "Balikpapan, East Kalimantan, Indonesia",
  },
  marqueeTools: [
    "Linux",
    "Docker",
    "Nginx",
    "MikroTik",
    "Checkmk",
    "WireGuard",
    "Go Fiber",
    "Laravel",
    "PostgreSQL",
    "MySQL",
    "Next.js",
    "TypeScript",
    "Cloudflare",
    "GitHub Actions",
    "Headwind MDM",
  ],
  photos: [
    {
      src: "/foto/ikn.webp",
      position: "50% 100%",
      alt: {
        id: "Fikri di dek pandang dengan kawasan Ibu Kota Nusantara di latar belakang",
        en: "Fikri on a viewing deck overlooking the Nusantara capital area",
      },
    },
    {
      src: "/foto/sesi-2.webp",
      position: "50% 42%",
      alt: {
        id: "Fikri mengenakan kemeja HMSI saat kunjungan Studi Ekskursi di gedung Otorita IKN",
        en: "Fikri wearing his HMSI shirt during a Study Excursion visit at the OIKN building",
      },
    },
    {
      src: "/foto/asisten-dosen.webp",
      position: "28% 35%",
      alt: {
        id: "Fikri mengajar di depan papan tulis saat sesi asistensi mahasiswa",
        en: "Fikri teaching in front of a whiteboard during a student assistant session",
      },
    },
    {
      src: "/foto/kampus-taman.webp",
      position: "50% 100%",
      alt: {
        id: "Fikri beralmamater Institut Teknologi Kalimantan di taman kampus",
        en: "Fikri wearing an Institut Teknologi Kalimantan blazer in a campus garden",
      },
    },
    {
      src: "/foto/kampus-gerbang.webp",
      position: "50% 100%",
      alt: {
        id: "Fikri beralmamater di depan gedung kampus",
        en: "Fikri in a university blazer outside a campus building",
      },
    },
    {
      src: "/foto/bromo-jeep.webp",
      position: "55% 45%",
      alt: {
        id: "Fikri di samping jip klasik dengan latar pegunungan Bromo",
        en: "Fikri beside a classic jeep with the Bromo mountain range behind",
      },
    },
    {
      src: "/foto/madinah.webp",
      position: "50% 35%",
      alt: {
        id: "Fikri di pelataran payung Masjid Nabawi, Madinah",
        en: "Fikri in the umbrella courtyard of Al-Masjid an-Nabawi, Madinah",
      },
    },
    {
      src: "/foto/makkah.webp",
      position: "50% 50%",
      alt: {
        id: "Fikri di depan Ka'bah, Masjidil Haram, Makkah",
        en: "Fikri in front of the Kaaba at Masjid al-Haram, Makkah",
      },
    },
    {
      src: "/foto/vintage-toko.webp",
      position: "50% 60%",
      alt: {
        id: "Fikri duduk di toko retro berisi piringan hitam dan elektronik klasik",
        en: "Fikri sitting in a retro shop filled with vinyl records and vintage electronics",
      },
    },
    {
      src: "/foto/vintage-koleksi.webp",
      position: "50% 55%",
      alt: {
        id: "Fikri melihat koleksi televisi tabung, kamera analog, dan radio antik",
        en: "Fikri browsing shelves of vintage CRT televisions, film cameras, and antique radios",
      },
    },
    {
      src: "/foto/kafe-santai.webp",
      position: "50% 60%",
      alt: {
        id: "Fikri duduk santai di depan kafe dengan kaus Transformasi Hijau dan Digital",
        en: "Fikri sitting outside a cafe wearing his Green and Digital Transformation shirt",
      },
    },
    {
      src: "/foto/bandara-malam.webp",
      position: "50% 62%",
      alt: {
        id: "Fikri di apron bandara pada malam hari dengan latar pesawat",
        en: "Fikri on an airport tarmac at night in front of an aircraft",
      },
    },
    {
      src: "/foto/kebun-binatang.webp",
      position: "72% 48%",
      alt: {
        id: "Fikri berkunjung ke kebun binatang dengan gajah di latar belakang",
        en: "Fikri visiting a zoo with elephants in the background",
      },
    },
  ],
};

const id = {
  meta: {
    title: "Muhammad Fikri Haikal Ariadma | Backend & Infrastructure Engineer",
    description:
      "Portofolio Muhammad Fikri Haikal Ariadma: backend web (Go Fiber, Laravel), infrastruktur Linux/Docker/Nginx, jaringan MikroTik (MTCRE, MTCNA), dan keamanan aplikasi.",
    ogLocale: "id_ID",
  },
  skipToContent: "Lewati ke konten utama",
  navLabel: "Navigasi utama",
  menuLabel: "Buka atau tutup menu navigasi",
  nav: {
    projects: "Project",
    tools: "Tools",
    experience: "Pengalaman",
    about: "Tentang",
    contact: "Kontak",
    cv: "Unduh CV",
  },
  themeLabel: {
    toDark: "Aktifkan tema gelap",
    toLight: "Aktifkan tema terang",
  },
  carousel: {
    label: "Galeri foto profil",
    show: "Tampilkan foto",
    nextHint: "Klik untuk foto berikutnya",
    of: "dari",
  },
  switchLabel: "Ganti bahasa ke English",
  marqueeLabel: "Teknologi inti yang digunakan",
  hero: {
    role: "Backend & Infrastructure Engineer",
    roles: ["Infrastructure", "DevOps", "Security"],
    summary:
      "Saya merancang backend web, mengelola jaringan dan server Linux, serta memastikan layanan berjalan aman dan andal di produksi.",
    primary: "Lihat project",
    secondary: "Hubungi saya",
  },
  projects: {
    title: "Project utama",
    flow: "Alur arsitektur sistem",
    tabs: {
      preview: "Pratinjau",
      architecture: "Arsitektur",
    },
    scrollHint: "Arahkan kursor atau gulir pratinjau untuk melihat halaman penuh",
    items: [
      {
        name: "SIGAP",
        meta: "Magang Otorita IKN · Jul – Des 2026",
        summary:
          "Sistem Informasi Gangguan Aset Pusat untuk pencatatan aset digital serta pemantauan dan pemeliharaan CCTV di Tim Smart Infrastructure, Otorita Ibu Kota Nusantara.",
        highlight: "QR Code terenkripsi AES-256-GCM & streaming MediaMTX",
        defaultView: "preview" as const,
        flow: ["Next.js UI", "Go Fiber API", "PostgreSQL", "MediaMTX + Docker"],
        stack: ["Go Fiber", "Next.js", "PostgreSQL", "MediaMTX", "Docker", "Nginx"],
        link: {
          href: "https://nexaspace.site/login",
          text: "Portal login SIGAP",
          note: "Akses internal",
        },
        images: [
          {
            src: "/projects/sigap/login.webp",
            thumb: "/projects/sigap/foto.webp",
            label: "Halaman masuk",
            alt: "Halaman masuk SIGAP",
          },
        ],
      },
      {
        name: "Simpres5",
        meta: "Tugas akhir · SMKN 5 Samarinda · Jan – Feb 2026",
        summary:
          "Sistem presensi siswa berbasis QR Code dan integrasi fingerprint Fingerspot untuk SMKN 5 Samarinda. Petugas mengonfirmasi foto siswa dalam 60 detik dengan peringatan dini ketidakhadiran.",
        highlight: "CI/CD 7 job dengan atomic release & integrasi Fingerspot",
        defaultView: "preview" as const,
        flow: ["GitHub Actions", "Atomic Release", "Nginx + Laravel 12", "MySQL 8"],
        stack: ["Laravel 12", "MySQL 8", "Tailwind CSS", "Nginx", "GitHub Actions"],
        link: {
          href: "https://simpres5.zenoba.tech/login",
          text: "Portal login Simpres5",
          note: "Memerlukan akun sekolah",
        },
        images: [
          {
            src: "/projects/simpres5/login.webp",
            thumb: "/projects/simpres5/form.webp",
            label: "Halaman masuk",
            alt: "Halaman masuk Simpres5",
          },
        ],
      },
      {
        name: "Zenoba",
        meta: "Inisiatif personal · zenoba.tech",
        summary:
          "Platform pembelajaran infrastruktur TI interaktif yang saya inisiasi secara mandiri untuk pemula dan siswa TKJ. Alurnya mencakup materi, simulasi, lab praktik, tantangan, dan proyek studi kasus.",
        highlight: "Lab subnetting, VLAN, routing, dan troubleshooting",
        defaultView: "preview" as const,
        flow: ["Next.js", "Prisma API", "PostgreSQL", "Docker"],
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker"],
        link: { href: "https://zenoba.tech", text: "Kunjungi zenoba.tech" },
        images: [
          {
            src: "/projects/zenoba/home.webp",
            label: "Beranda",
            alt: "Beranda Zenoba",
            full: "/projects/zenoba/full.webp",
          },
        ],
      },
      {
        name: "Website SMKN 5 Samarinda",
        meta: "Web developer lepas · Februari 2026",
        summary:
          "Website profil resmi SMK Negeri 5 Samarinda berisi berita, jurusan, fasilitas, agenda, dan cerita alumni yang dikelola sekolah melalui panel admin Filament.",
        highlight: "Tercatat sebagai Hak Cipta Program Komputer",
        defaultView: "preview" as const,
        flow: ["Nginx", "Laravel + Filament", "MySQL"],
        stack: ["Laravel", "Filament", "MySQL"],
        link: { href: "https://smkn5smr.sch.id/", text: "Kunjungi SMKN 5" },
        images: [
          {
            src: "/projects/smkn5/home.webp",
            label: "Beranda",
            alt: "Beranda website SMKN 5 Samarinda",
            full: "/projects/smkn5/full.webp",
          },
        ],
      },
      {
        name: "SALUT UT Samarinda",
        meta: "Web developer lepas · Nov – Des 2025",
        summary:
          "Portal informasi, berita, dan dashboard penerimaan mahasiswa baru (PMB) untuk SALUT Universitas Terbuka Samarinda dengan CMS Filament, unggah & verifikasi berkas, serta pemantauan status pendaftar.",
        highlight: "CMS Filament & alur verifikasi berkas pendaftar",
        defaultView: "preview" as const,
        flow: ["Nginx", "Laravel + Filament", "MySQL"],
        stack: ["Laravel", "Filament", "MySQL"],
        link: { href: "https://salut-utsamarinda.com/", text: "Kunjungi SALUT UT" },
        images: [
          {
            src: "/projects/salut-ut/home.webp",
            label: "Beranda",
            alt: "Beranda website SALUT UT Samarinda",
            full: "/projects/salut-ut/full.webp",
          },
        ],
      },
    ] as ProjectItem[],
  },
  others: {
    title: "Proyek infrastruktur & lainnya",
    repoLabel: "Lihat kode di GitHub",
    liveLabel: "Kunjungi situs",
    items: [
      {
        name: "NexaSpace — SaaS Kos & Auto-Throttle WiFi MikroTik",
        meta: "Backend & integrasi jaringan · 2026",
        metric: "MikroTik RouterOS API · Multi-Tenant SaaS",
        summary:
          "Platform SaaS multi-tenant tiga peran (developer, juragan, tenant) untuk manajemen kos digital dengan fitur inti Auto-Throttle WiFi Billing System yang terhubung langsung ke MikroTik RouterOS API. Penghuni yang menunggak otomatis dibatasi bandwidth-nya dan langsung dipulihkan setelah pembayaran dikonfirmasi, didukung Laravel Queue, Scheduler, dan generator tagihan PDF.",
        stack: ["Laravel 13", "PHP 8.4", "Filament 5.6", "MySQL 8", "MikroTik RouterOS API", "Queue & Scheduler"],
        repoUrl: "https://github.com/notyourkise/nexaspace",
      },
      {
        name: "Checkmk Network Monitoring & WireGuard",
        meta: "Otorita IKN · 2026",
        metric: "Checkmk CE 2.4.0p27 · WireGuard wg0",
        summary:
          "Implementasi pemantauan ketersediaan perangkat jaringan menggunakan Checkmk Community Edition 2.4.0p27 berbasis Docker. Mencakup pemantauan reachability lewat ICMP ping, pengelompokan host berdasarkan area/persil, penyajian status operasional, serta jalur akses pemantauan privat melalui WireGuard.",
        stack: ["Checkmk CE", "WireGuard", "Docker", "Linux"],
      },
      {
        name: "Headwind MDM — Deployment 44 Perangkat e-Kiosk",
        meta: "Otorita IKN · 2026",
        metric: "44 / 44 e-Kiosk Provisioned",
        summary:
          "Koordinasi instalasi dan provisioning profil Headwind Mobile Device Management pada 44 unit perangkat e-Kiosk di OIKN. Meliputi pembagian tugas tim lapangan, pelacakan progres terstruktur, troubleshooting di lokasi, serta penyusunan panduan instalasi yang dapat direplikasi.",
        stack: ["Headwind MDM", "Android e-Kiosk", "Field Runbooks"],
      },
      {
        name: "P9 Vault — Encrypted Password Manager & Self-Hosted VPS",
        meta: "Layanan self-hosted · 2026",
        metric: "Encrypted Vault · TOTP 2FA · Browser Extension",
        summary:
          "Pengelola kata sandi pribadi dengan vault terenkripsi untuk password, catatan, custom field rahasia, riwayat password, dan secret 2FA. Dilengkapi verifikasi TOTP berlapis, browser extension, antarmuka SPA React + TypeScript, serta API Laravel yang berjalan self-hosted di VPS Ubuntu (Docker, Nginx, Cloudflare).",
        stack: ["Laravel API", "React", "TypeScript", "TOTP 2FA", "Browser Extension", "Ubuntu VPS", "Docker", "Nginx"],
      },
      {
        name: "ComicHub — Self-Hosted Media Tracker & Worker Pipeline",
        meta: "Arsitektur self-hosted · 2026",
        metric: "FastAPI · Celery · Redis 7 · Caddy 2",
        summary:
          "Pelacak pustaka komik/manga self-hosted privat (v0.1–v0.6) untuk memantau pembaruan sumber melalui URL dan menyimpan progres baca tanpa melakukan mirroring konten pihak ketiga. Menggunakan worker latar belakang Celery + Redis, migrasi Alembic, cadangan otomatis, mode offline + push, monitoring, dan reverse proxy HTTPS Caddy 2.",
        stack: ["FastAPI", "Python", "Celery", "PostgreSQL 16", "Redis 7", "Next.js 15", "Caddy 2", "Docker Compose"],
      },
      {
        name: "SPK-WP — Sistem Prioritas Investasi",
        meta: "Aplikasi backend · 2026",
        metric: "Weighted Product · 27 Unit Bisnis",
        summary:
          "Sistem pendukung keputusan berbasis web untuk menentukan prioritas investasi pada 27 unit bisnis menggunakan metode Weighted Product (WP) yang berjalan transparan di backend, menyajikan rekomendasi peringkat secara ringkas dalam bahasa bisnis yang mudah dipahami pengambil keputusan.",
        stack: ["Laravel 11", "MySQL", "Blade", "Weighted Product"],
        repoUrl: "https://github.com/notyourkise/SPK-WP",
      },
      {
        name: "Portal Berita — Modern News CMS",
        meta: "Sistem manajemen konten · 2026",
        metric: "RBAC 3 Level · Media Optimization",
        summary:
          "Content Management System berbasis web untuk pengelolaan berita daring dengan panel admin Filament. Dilengkapi manajemen artikel Rich Text Editor, kategori & tag, kontrol akses berbasis peran 3 level (Admin, Redaktur, Reporter), serta unggah dan optimasi media otomatis.",
        stack: ["Laravel 12", "Filament 3", "PHP", "MySQL", "RBAC"],
        repoUrl: "https://github.com/notyourkise/Portal-Berita",
      },
      {
        name: "Student Performance Analytics",
        meta: "Analitik basis data · 2025",
        metric: "Streamlit · PostgreSQL Dashboard",
        summary:
          "Aplikasi analitik interaktif berbasis Python dan Streamlit yang terhubung ke PostgreSQL untuk melacak, memfilter, dan memvisualisasikan tren performa akademik siswa secara langsung dari basis data relasional.",
        stack: ["Python", "Streamlit", "PostgreSQL"],
        repoUrl: "https://github.com/notyourkise/Abd-Kel6-Tubes",
      },
      {
        name: "Ummu Nada",
        meta: "Web UMKM & Hak Cipta Program Komputer · 2025",
        metric: "Next.js 15 · Tailwind CSS v4 · HKI",
        summary:
          "Website profil UMKM lokal untuk katalog produk, kemitraan, informasi lokasi & jam operasional, serta alur kontak cepat yang dirancang responsif dengan Next.js 15 dan Tailwind CSS v4, serta pengembangan terkait yang tercatat sebagai Hak Cipta Program Komputer.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS v4"],
        repoUrl: "https://github.com/notyourkise/Ummu-Nada",
        liveUrl: "https://ummu-nada.vercel.app",
      },
    ] as OtherProjectItem[],
  },
  services: {
    title: "Fokus teknis",
    items: [
      {
        name: "Backend & arsitektur API",
        tag: "API & DATA",
        summary:
          "Perancangan skema basis data relasional, REST API terstruktur, autentikasi multi-peran, hingga layanan backend yang siap dipelihara jangka panjang.",
        deliverables: ["Desain skema PostgreSQL & MySQL", "REST API Go Fiber, Laravel, & FastAPI", "Autentikasi, RBAC, & integrasi pihak ketiga"],
        stack: ["Go Fiber", "Laravel", "FastAPI", "PostgreSQL", "MySQL"],
      },
      {
        name: "Jaringan & field engineering",
        tag: "NETWORKING",
        summary:
          "Konfigurasi routing dan switching MikroTik (MTCRE, MTCNA), integrasi RouterOS API, instalasi perangkat jaringan lapangan, serta validasi go-live.",
        deliverables: ["Routing, VLAN, & bandwidth management", "Instalasi switch, router, AP, & terminasi LAN", "Pengujian konektivitas & preventive maintenance"],
        stack: ["MikroTik RouterOS", "MTCRE / MTCNA", "VLAN", "WiFiman", "G-NetTrack Lite"],
      },
      {
        name: "Server Linux & containerisasi",
        tag: "LINUX & OPS",
        summary:
          "Administrasi VPS Ubuntu dari awal hingga produksi: reverse proxy HTTPS, isolasi layanan dengan Docker Compose, worker antrean, dan proteksi edge.",
        deliverables: ["Setup & hardening Ubuntu VPS", "Reverse proxy Nginx, Caddy 2, & Cloudflare", "Orkestrasi Docker Compose & worker Celery/Redis"],
        stack: ["Ubuntu Linux", "Docker", "Nginx", "Caddy 2", "Cloudflare", "Redis"],
      },
      {
        name: "Observabilitas & smart infra",
        tag: "MONITORING",
        summary:
          "Pemantauan ketersediaan perangkat secara terpusat, koneksi tunnel privat, layanan streaming CCTV, serta pengelolaan armada perangkat lapangan.",
        deliverables: ["Monitoring host & jaringan dengan Checkmk", "Akses privat terenkripsi via WireGuard", "Provisioning armada e-Kiosk (Headwind MDM) & MediaMTX"],
        stack: ["Checkmk CE", "WireGuard", "Headwind MDM", "MediaMTX"],
      },
      {
        name: "CI/CD & otomatisasi rilis",
        tag: "DELIVERY",
        summary:
          "Pipeline deployment otomatis agar pembaruan aplikasi berlangsung konsisten tanpa downtime panjang, lengkap dengan dokumentasi operasional yang jelas.",
        deliverables: ["Workflow GitHub Actions multi-job", "Strategi atomic release & rollback rapi", "Dokumentasi & runbook instalasi replikatif"],
        stack: ["GitHub Actions", "Atomic Release", "Git", "Linux Scripting"],
      },
      {
        name: "Keamanan aplikasi & tata kelola TI",
        tag: "SECURITY",
        summary:
          "Penerapan enkripsi data, autentikasi berlapis, latihan pengujian celah keamanan web, serta dukungan dokumentasi keberlangsungan layanan TI.",
        deliverables: ["Enkripsi AES-256-GCM, TOTP 2FA, & OAuth 2.0", "Pengujian dasar SQL Injection & XSS (Kali Linux)", "Dokumentasi DRP, BCP, & audit SI/TI"],
        stack: ["AES-256-GCM", "TOTP 2FA", "Google OAuth 2.0", "Kali Linux", "DRP / BCP"],
      },
    ] as ServiceItem[],
  },
  toolsSection: {
    title: "Tools & teknologi",
    summary:
      "Perangkat lunak, bahasa, layanan server, dan perkakas jaringan yang pernah saya gunakan di proyek nyata maupun operasional lapangan.",
    allLabel: "Semua",
    categories: {
      backend: "Backend",
      infra: "Infrastruktur",
      network: "Jaringan & Monitoring",
      database: "Basis Data",
      frontend: "Frontend",
      devops: "DevOps & Keamanan",
    },
  },
  experience: {
    title: "Pengalaman",
    stationPrefix: "STA",
    photoLabel: "Pilih foto dokumentasi",
    tracks: {
      all: "Semua",
      infra: "Infrastruktur & Lapangan",
      web: "Web Freelance",
      campus: "Kampus & Komunitas",
    },
    items: [
      {
        place: "Himpunan Mahasiswa Sistem Informasi (HMSI) ITK",
        shortPlace: "HMSI ITK",
        role: "Staf Departemen Pengembangan Sumber Daya Mahasiswa (PSDM) · Kabinet Istanava",
        period: "Juli 2024 – Mei 2025",
        year: "2024–25",
        track: "campus",
        summary:
          "Berperan sebagai staf Departemen Pengembangan Sumber Daya Mahasiswa (PSDM) HMSI ITK Kabinet Istanava dalam mendukung program kaderisasi, pengembangan kapasitas, dan pembinaan mahasiswa Sistem Informasi.",
        highlights: [
          "Mendukung perencanaan dan pelaksanaan program pengembangan sumber daya mahasiswa",
          "Berkoordinasi lintas departemen untuk kegiatan pembinaan, kaderisasi, dan kolaborasi internal HMSI ITK",
        ],
        photos: [
          {
            src: "/foto/hmsi-istanava.webp",
            alt: "Fikri mengenakan seragam resmi Himpunan Mahasiswa Sistem Informasi (HMSI) ITK",
            caption: "Staf Departemen PSDM · Kabinet Istanava",
            position: "50% 42%",
          },
        ],
      },
      {
        place: "Studi Ekskursi Sistem Informasi 2025",
        shortPlace: "Studi Ekskursi",
        role: "Ketua Pelaksana",
        period: "Oktober 2024 – Oktober 2025",
        year: "2024–25",
        track: "campus",
        summary:
          "Memimpin perencanaan dan koordinasi kegiatan Studi Ekskursi Sistem Informasi 2025 mulai dari koordinasi panitia dan mitra, kebutuhan teknis dan logistik, hingga evaluasi pelaksanaan.",
        highlights: [
          "Memimpin perencanaan kegiatan serta koordinasi lintas panitia dan mitra",
          "Mengelola kebutuhan teknis, logistik operasional, dan evaluasi pelaksanaan kegiatan",
        ],
        photos: [
          {
            src: "/foto/sesi-rombongan.webp",
            alt: "Foto bersama rombongan Studi Ekskursi Sistem Informasi 2025 di gedung Otorita IKN",
            caption: "Rombongan SESI 2025 di Otorita IKN",
            position: "50% 52%",
            wide: true,
          },
          {
            src: "/foto/sesi-2.webp",
            alt: "Fikri mengenakan kemeja HMSI saat kunjungan Studi Ekskursi di gedung Otorita IKN",
            caption: "Kunjungan instansi ke Otorita IKN",
            position: "50% 42%",
          },
        ],
      },
      {
        place: "IEEE ITK Student Branch",
        shortPlace: "IEEE ITK",
        role: "Kepala Departemen Hubungan Luar",
        period: "Desember 2024 – Desember 2025",
        year: "2024–25",
        track: "campus",
        summary:
          "Memimpin fungsi hubungan luar organisasi serta mengelola komunikasi dan koordinasi dengan pihak eksternal, organisasi mitra, dan calon kolaborator.",
        highlights: [
          "Memimpin komunikasi eksternal, koordinasi mitra, dan relasi calon kolaborator",
          "Melaksanakan outreach, tindak lanjut kerja sama, serta representasi organisasi",
        ],
        photos: [
          {
            src: "/foto/ieee-itk-bendera.webp",
            alt: "Fikri bersama pengurus dan bendera resmi IEEE ITK Student Branch",
            caption: "Pengurus IEEE ITK Student Branch",
            position: "50% 62%",
          },
          {
            src: "/foto/ieee-itk-exchange.webp",
            alt: "Fikri dan tim pada kegiatan kolaborasi Campus Exchange IEEE ITK",
            caption: "Kolaborasi program Campus Exchange",
            position: "50% 46%",
          },
          {
            src: "/foto/ieee-itk-jaket.webp",
            alt: "Fikri mengenakan jaket resmi IEEE ITK bertuliskan Shape The Future",
            caption: "Jaket resmi IEEE ITK · Shape The Future",
            position: "50% 40%",
          },
        ],
      },
      {
        place: "Institut Teknologi Kalimantan",
        shortPlace: "Asdos ITK",
        role: "Asisten Dosen Keamanan Sistem Informasi",
        period: "Januari – Desember 2025",
        year: "2025",
        track: "campus",
        summary:
          "Mendukung asistensi mata kuliah Keamanan Sistem Informasi, menyusun rubrik penilaian berbobot di Excel, dan membuat sistem penjadwalan asistensi terintegrasi Google Calendar.",
        highlights: [
          "Asisten Dosen mata kuliah Keamanan Sistem Informasi",
          "Rubrik penilaian berbobot & sistem booking asistensi terintegrasi Google Calendar",
        ],
        photos: [
          {
            src: "/foto/asisten-dosen.webp",
            alt: "Fikri mengajar di depan papan tulis saat sesi asistensi mahasiswa ITK",
            caption: "Sesi asistensi di kelas ITK",
            position: "30% 30%",
            wide: true,
          },
        ],
      },
      {
        place: "PT Berca Hardayaperkasa",
        shortPlace: "PT Berca",
        role: "National Support Associate",
        period: "Juni 2025 – Desember 2026",
        year: "2025–26",
        track: "infra",
        summary:
          "Technical liaison dan field support untuk klien korporasi dan BUMN di Kalimantan Timur: instalasi fisik perangkat, penarikan & terminasi kabel LAN, konfigurasi switch/router/access point, pengujian go-live, serta preventive maintenance.",
        highlights: [
          "Technical liaison & field support klien korporasi dan BUMN Kalimantan Timur",
          "Instalasi fisik, terminasi LAN, konfigurasi switch, router, & access point",
          "Pengujian konektivitas go-live serta preventive maintenance berkala",
        ],
        photos: [
          {
            src: "/foto/berca.webp",
            alt: "Fikri di samping rak jaringan saat bertugas untuk PT Berca Hardayaperkasa",
            caption: "Pengecekan rak jaringan & patch panel",
            position: "50% 35%",
          },
          {
            src: "/foto/berca-antam.webp",
            alt: "Fikri saat penugasan field support di Butik Emas Logam Mulia Antam Balikpapan",
            caption: "Onsite di Butik Emas Antam Balikpapan",
            position: "45% 42%",
          },
        ],
      },
      {
        place: "SALUT UT Samarinda",
        shortPlace: "SALUT UT",
        role: "Web Developer (Lepas)",
        period: "November – Desember 2025",
        year: "2025",
        track: "web",
        summary:
          "Membangun portal profil, berita, dan dashboard PMB dengan Laravel dan Filament lengkap dengan verifikasi berkas serta pemantauan status pendaftar.",
        highlights: [
          "Portal profil, berita, & dashboard penerimaan mahasiswa baru (PMB)",
          "Alur unggah, verifikasi berkas, dan pantauan status pendaftar via Filament",
        ],
      },
      {
        place: "SMK Negeri 5 Samarinda",
        shortPlace: "SMKN 5",
        role: "Web Developer & Dukungan Teknis Lab",
        period: "Januari – Februari 2026",
        year: "2026",
        track: "web",
        summary:
          "Membangun website profil resmi sekolah dengan Laravel dan Filament (tercatat sebagai Hak Cipta Program Komputer), sistem presensi QR + Fingerspot, serta dukungan perakitan dan pemeliharaan perangkat komputer lab.",
        highlights: [
          "Website profil sekolah Laravel + Filament (Hak Cipta Program Komputer)",
          "Sistem presensi QR & Fingerspot dengan verifikasi foto 60 detik",
          "Pipeline CI/CD 7 job atomic release serta pemeliharaan PC & hardware lab",
        ],
        photos: [
          {
            src: "/foto/smkn5-rakit.webp",
            alt: "Fikri memeriksa dan merakit komponen perangkat komputer di ruang lab",
            caption: "Perakitan & pengecekan PC lab",
            position: "50% 42%",
          },
          {
            src: "/foto/smkn5-hardware.webp",
            alt: "Inspeksi dan pemeliharaan komponen internal All-in-One PC",
            caption: "Inspeksi hardware All-in-One PC",
            position: "50% 50%",
          },
          {
            src: "/foto/smkn5-lab.webp",
            alt: "Sesi troubleshooting dan pengujian perangkat komputer bersama tim",
            caption: "Troubleshooting & pengujian perangkat",
            position: "42% 45%",
            wide: true,
          },
        ],
      },
      {
        place: "Google Student Ambassador",
        shortPlace: "Google AI",
        role: "Ambassador (Batch 2)",
        period: "2026",
        year: "2026",
        track: "campus",
        summary:
          "Menyelenggarakan edukasi teknologi AI bagi mahasiswa, termasuk sesi “Gemini & Google AI 101: Fondasi AI untuk Mahasiswa Sistem Informasi” (24 Oktober 2026).",
        highlights: [
          "Ambassador Batch 2 untuk literasi dan adopsi praktis AI di kampus",
          "Penyelenggara sesi Gemini & Google AI 101 untuk mahasiswa Sistem Informasi",
        ],
      },
      {
        place: "Otorita Ibu Kota Nusantara (OIKN)",
        shortPlace: "OIKN",
        role: "Smart Infrastructure Intern",
        period: "Juli – Desember 2026",
        year: "2026",
        track: "infra",
        summary:
          "Mengembangkan backend dan deployment SIGAP, mengoordinasikan provisioning Headwind MDM pada 44 e-Kiosk, mendukung monitoring jaringan Checkmk & WireGuard, survei konektivitas WiFiman/G-NetTrack Lite, serta dokumentasi DRP, BCP, dan audit SI/TI.",
        highlights: [
          "Backend Go Fiber & deployment SIGAP dengan QR AES-256-GCM",
          "Provisioning Headwind MDM pada 44 unit perangkat e-Kiosk",
          "Monitoring Checkmk & WireGuard, survei WiFiman/G-NetTrack, serta DRP/BCP",
        ],
        photos: [
          {
            src: "/foto/magang-ikn-basuki.webp",
            alt: "Fikri dan rekan magang OIKN berfoto bersama Kepala Otorita IKN Basuki Hadimuljono",
            caption: "Bersama Kepala OIKN (Basuki Hadimuljono)",
            position: "48% 26%",
          },
          {
            src: "/foto/magang-ikn-istana.webp",
            alt: "Fikri di halaman depan Istana Negara Ibu Kota Nusantara",
            caption: "Istana Negara Ibu Kota Nusantara",
            position: "55% 48%",
          },
          {
            src: "/foto/magang-ikn-kantor.webp",
            alt: "Suasana kerja bersama Tim Smart Infrastructure di kantor Otorita IKN",
            caption: "Ruang kerja Tim Smart Infrastructure",
            position: "50% 48%",
          },
          {
            src: "/foto/magang-ikn-tim.webp",
            alt: "Foto bersama rombongan peserta magang OIKN di tangga Istana Negara",
            caption: "Rombongan peserta magang OIKN",
            position: "50% 56%",
          },
        ],
      },
    ] as ExperienceItem[],
  },
  about: {
    title: "Tentang saya",
    body: [
      "Saya Muhammad Fikri Haikal Ariadma, lulusan sidang tugas akhir S1 Sistem Informasi Institut Teknologi Kalimantan (IPK 3,49/4,00) dengan latar belakang SMK Teknik Komputer dan Jaringan. Fokus utama saya ada pada backend web, infrastruktur TI, administrasi sistem Linux, jaringan, dan keamanan aplikasi.",
      "Bagi saya, membangun perangkat lunak tidak berhenti saat fitur berjalan—sistemnya harus aman, terukur, mudah dipantau, dan andal di produksi. Saya terbiasa menangani alur dari perancangan basis data dan API, enkripsi, container Docker, konfigurasi Nginx/MikroTik, hingga pipeline CI/CD di VPS.",
      "Melalui pengalaman lapangan di PT Berca Hardayaperkasa dan magang Smart Infrastructure di Otorita Ibu Kota Nusantara, saya juga mengasah praktik operasional nyata: manajemen perangkat e-Kiosk, pemantauan jaringan Checkmk & WireGuard, serta dokumentasi DRP, BCP, dan audit SI/TI.",
    ],
    educationTitle: "Pendidikan",
    education: [
      {
        school: "Institut Teknologi Kalimantan (ITK)",
        detail: "S1 Sistem Informasi · IPK 3,49/4,00",
        period: "2023 – 2026",
      },
      {
        school: "SMK Negeri 5 Samarinda",
        detail: "Teknik Komputer dan Jaringan",
        period: "2020 – 2023",
      },
    ],
    certificationsTitle: "Sertifikasi & kredensial",
    certifications: [
      {
        name: "MikroTik Certified Routing Engineer (MTCRE)",
        detail: "Routing lanjutan & manajemen jaringan MikroTik RouterOS",
      },
      {
        name: "MikroTik Certified Network Associate (MTCNA)",
        detail: "Fundamental konfigurasi & troubleshooting MikroTik",
      },
      {
        name: "EF SET English Certificate — 83/100 (CEFR C2)",
        detail: "8 Oktober 2026 · Verifikasi sertifikat",
        href: "https://cert.efset.org/id/nb9UW6",
      },
      {
        name: "Pelatihan Dicoding & Coding Studio",
        detail: "Pemrograman Web, JavaScript, SQL, Fundamental Network Computer, Cyber Security",
      },
    ] as CertificationItem[],
  },
  beyond: {
    title: "Di luar kerja",
    body: "Saya membangun game di Roblox Studio (WildLens, Scrub & Flip) serta browser game statis Calaktus, bereksperimen dengan pembelajaran 3D lewat Simulator Ekonomi Kantin, dan merancang alur produksi konten lewat Social Content Hub.",
  },
  contact: {
    title: "Mari ngobrol",
    body: "Terbuka untuk peluang kerja penuh waktu (Backend / Infrastructure / DevOps), proyek teknis, dan kolaborasi engineering.",
    availability: "Berbasis di Balikpapan, Kalimantan Timur · Terbuka untuk remote maupun onsite.",
    copyEmail: "Salin email",
    copied: "Email tersalin",
    sendEmail: "Kirim email",
    pending: "Kontak akan segera ditambahkan.",
  },
  footer: {
    backToTop: "Kembali ke atas",
  },
};

export type Dictionary = typeof id;

const en: Dictionary = {
  meta: {
    title: "Muhammad Fikri Haikal Ariadma | Backend & Infrastructure Engineer",
    description:
      "Portfolio of Muhammad Fikri Haikal Ariadma: web backends (Go Fiber, Laravel), Linux/Docker/Nginx infrastructure, MikroTik networking (MTCRE, MTCNA), and application security.",
    ogLocale: "en_US",
  },
  skipToContent: "Skip to main content",
  navLabel: "Primary navigation",
  menuLabel: "Toggle navigation menu",
  nav: {
    projects: "Projects",
    tools: "Tools",
    experience: "Experience",
    about: "About",
    contact: "Contact",
    cv: "Download CV (ID)",
  },
  themeLabel: {
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
  },
  carousel: {
    label: "Profile photo gallery",
    show: "Show photo",
    nextHint: "Click for next photo",
    of: "of",
  },
  switchLabel: "Switch language to Bahasa Indonesia",
  marqueeLabel: "Core technologies",
  hero: {
    role: "Backend & Infrastructure Engineer",
    roles: ["Infrastructure", "DevOps", "Security"],
    summary:
      "I design web backends, manage Linux servers and networks, and keep production services secure and reliable.",
    primary: "View projects",
    secondary: "Contact me",
  },
  projects: {
    title: "Featured projects",
    flow: "System architecture flow",
    tabs: {
      preview: "Preview",
      architecture: "Architecture",
    },
    scrollHint: "Hover or scroll the preview to inspect the full page",
    items: [
      {
        name: "SIGAP",
        meta: "OIKN Internship · Jul – Dec 2026",
        summary:
          "Central asset disruption system for tracking digital assets and monitoring/maintaining CCTV in the Smart Infrastructure team at the Nusantara Capital Authority.",
        highlight: "AES-256-GCM encrypted QR codes & MediaMTX streaming",
        defaultView: "preview" as const,
        flow: ["Next.js UI", "Go Fiber API", "PostgreSQL", "MediaMTX + Docker"],
        stack: ["Go Fiber", "Next.js", "PostgreSQL", "MediaMTX", "Docker", "Nginx"],
        link: {
          href: "https://nexaspace.site/login",
          text: "SIGAP login portal",
          note: "Internal access",
        },
        images: [
          {
            src: "/projects/sigap/login.webp",
            thumb: "/projects/sigap/foto.webp",
            label: "Sign in",
            alt: "SIGAP sign-in page",
          },
        ],
      },
      {
        name: "Simpres5",
        meta: "Final-year project · SMKN 5 Samarinda · Jan – Feb 2026",
        summary:
          "QR-based student attendance system with Fingerspot fingerprint hardware integration for SMKN 5 Samarinda. Officers verify student photos within 60 seconds with automated absence early warnings.",
        highlight: "7-job CI/CD with atomic releases & Fingerspot integration",
        defaultView: "preview" as const,
        flow: ["GitHub Actions", "Atomic Release", "Nginx + Laravel 12", "MySQL 8"],
        stack: ["Laravel 12", "MySQL 8", "Tailwind CSS", "Nginx", "GitHub Actions"],
        link: {
          href: "https://simpres5.zenoba.tech/login",
          text: "Simpres5 login portal",
          note: "School account required",
        },
        images: [
          {
            src: "/projects/simpres5/login.webp",
            thumb: "/projects/simpres5/form.webp",
            label: "Sign in",
            alt: "Simpres5 sign-in page",
          },
        ],
      },
      {
        name: "Zenoba",
        meta: "Personal initiative · zenoba.tech",
        summary:
          "An interactive IT infrastructure learning platform I independently initiated for vocational students and beginners, moving from lessons and simulators to hands-on labs, challenges, and case-study projects.",
        highlight: "Subnetting, VLAN, routing, and troubleshooting labs",
        defaultView: "preview" as const,
        flow: ["Next.js", "Prisma API", "PostgreSQL", "Docker"],
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker"],
        link: { href: "https://zenoba.tech", text: "Visit zenoba.tech" },
        images: [
          {
            src: "/projects/zenoba/home.webp",
            label: "Home page",
            alt: "Zenoba home page",
            full: "/projects/zenoba/full.webp",
          },
        ],
      },
      {
        name: "SMKN 5 Samarinda website",
        meta: "Freelance web developer · February 2026",
        summary:
          "Official profile website of SMK Negeri 5 Samarinda featuring news, study programs, facilities, events, and alumni stories managed through a Filament admin panel.",
        highlight: "Registered software copyright",
        defaultView: "preview" as const,
        flow: ["Nginx", "Laravel + Filament", "MySQL"],
        stack: ["Laravel", "Filament", "MySQL"],
        link: { href: "https://smkn5smr.sch.id/", text: "Visit SMKN 5" },
        images: [
          {
            src: "/projects/smkn5/home.webp",
            label: "Home page",
            alt: "SMKN 5 Samarinda website home page",
            full: "/projects/smkn5/full.webp",
          },
        ],
      },
      {
        name: "SALUT UT Samarinda",
        meta: "Freelance web developer · Nov – Dec 2025",
        summary:
          "Information portal and new-student admissions dashboard for Universitas Terbuka's Samarinda service center (SALUT), featuring a Filament CMS, document uploads/verification, and applicant status tracking.",
        highlight: "Filament CMS & applicant verification workflow",
        defaultView: "preview" as const,
        flow: ["Nginx", "Laravel + Filament", "MySQL"],
        stack: ["Laravel", "Filament", "MySQL"],
        link: { href: "https://salut-utsamarinda.com/", text: "Visit SALUT UT" },
        images: [
          {
            src: "/projects/salut-ut/home.webp",
            label: "Home page",
            alt: "SALUT UT Samarinda home page",
            full: "/projects/salut-ut/full.webp",
          },
        ],
      },
    ] as ProjectItem[],
  },
  others: {
    title: "Infrastructure & other projects",
    repoLabel: "View code on GitHub",
    liveLabel: "Visit live site",
    items: [
      {
        name: "NexaSpace — Boarding SaaS & MikroTik Auto-Throttle WiFi",
        meta: "Backend & network integration · 2026",
        metric: "MikroTik RouterOS API · Multi-Tenant SaaS",
        summary:
          "Three-tier multi-tenant SaaS platform (developer, landlord, tenant) for digital boarding-house operations featuring an Auto-Throttle WiFi Billing System integrated directly with the MikroTik RouterOS API. Overdue tenants have bandwidth automatically throttled and instantly restored upon payment confirmation, backed by Laravel Queue, Scheduler, and PDF billing.",
        stack: ["Laravel 13", "PHP 8.4", "Filament 5.6", "MySQL 8", "MikroTik RouterOS API", "Queue & Scheduler"],
        repoUrl: "https://github.com/notyourkise/nexaspace",
      },
      {
        name: "Checkmk Network Monitoring & WireGuard",
        meta: "Nusantara Capital Authority · 2026",
        metric: "Checkmk CE 2.4.0p27 · WireGuard wg0",
        summary:
          "Deployed network availability monitoring using Checkmk Community Edition 2.4.0p27 in Docker. Covers ICMP ping reachability checks, host grouping by zone/parcel, live operational status views, and private monitoring access over WireGuard.",
        stack: ["Checkmk CE", "WireGuard", "Docker", "Linux"],
      },
      {
        name: "Headwind MDM — 44 e-Kiosk Fleet Deployment",
        meta: "Nusantara Capital Authority · 2026",
        metric: "44 / 44 e-Kiosk Provisioned",
        summary:
          "Coordinated Headwind Mobile Device Management profile installation and provisioning across 44 e-Kiosk devices at OIKN, covering field task delegation, structured rollout tracking, on-site troubleshooting, and repeatable deployment runbooks.",
        stack: ["Headwind MDM", "Android e-Kiosk", "Field Runbooks"],
      },
      {
        name: "P9 Vault — Encrypted Password Manager & Self-Hosted VPS",
        meta: "Self-hosted service · 2026",
        metric: "Encrypted Vault · TOTP 2FA · Browser Extension",
        summary:
          "Personal credential manager with an encrypted vault storing passwords, secure notes, secret custom fields, password history, and 2FA secrets. Features layered TOTP verification, a browser extension, a React + TypeScript SPA, and a Laravel JSON API self-hosted on an Ubuntu VPS (Docker, Nginx, Cloudflare).",
        stack: ["Laravel API", "React", "TypeScript", "TOTP 2FA", "Browser Extension", "Ubuntu VPS", "Docker", "Nginx"],
      },
      {
        name: "ComicHub — Self-Hosted Media Tracker & Worker Pipeline",
        meta: "Self-hosted architecture · 2026",
        metric: "FastAPI · Celery · Redis 7 · Caddy 2",
        summary:
          "Private self-hosted media library and chapter tracker (v0.1–v0.6) that monitors source URLs and preserves reading state without mirroring third-party media. Runs Celery + Redis background workers, Alembic migrations, automated backups, offline + push support, monitoring, and Caddy 2 automatic HTTPS reverse proxy.",
        stack: ["FastAPI", "Python", "Celery", "PostgreSQL 16", "Redis 7", "Next.js 15", "Caddy 2", "Docker Compose"],
      },
      {
        name: "SPK-WP — Investment Priority System",
        meta: "Backend application · 2026",
        metric: "Weighted Product · 27 Business Units",
        summary:
          "Web-based decision support system evaluating investment priority across 27 business units using the Weighted Product (WP) algorithm transparently on the backend while presenting rankings in clear business language.",
        stack: ["Laravel 11", "MySQL", "Blade", "Weighted Product"],
        repoUrl: "https://github.com/notyourkise/SPK-WP",
      },
      {
        name: "Portal Berita — Modern News CMS",
        meta: "Content management system · 2026",
        metric: "3-Tier RBAC · Media Optimization",
        summary:
          "Web news Content Management System powered by Laravel 12 and Filament 3 with rich-text article workflows, categories & tags, 3-level role-based access control (Admin, Editor, Reporter), and automated media uploads and optimization.",
        stack: ["Laravel 12", "Filament 3", "PHP", "MySQL", "RBAC"],
        repoUrl: "https://github.com/notyourkise/Portal-Berita",
      },
      {
        name: "Student Performance Analytics",
        meta: "Database analytics · 2025",
        metric: "Streamlit · PostgreSQL Dashboard",
        summary:
          "Interactive Python and Streamlit analytics application backed by PostgreSQL to track, filter, and visualize student academic performance directly from relational data.",
        stack: ["Python", "Streamlit", "PostgreSQL"],
        repoUrl: "https://github.com/notyourkise/Abd-Kel6-Tubes",
      },
      {
        name: "Ummu Nada",
        meta: "SME Web & Registered Software Copyright · 2025",
        metric: "Next.js 15 · Tailwind CSS v4 · Copyrighted",
        summary:
          "Responsive local SME profile website covering product catalog, partner onboarding, store hours, and quick customer contact built with Next.js 15 and Tailwind CSS v4, alongside registered software copyright documentation.",
        stack: ["Next.js 15", "TypeScript", "Tailwind CSS v4"],
        repoUrl: "https://github.com/notyourkise/Ummu-Nada",
        liveUrl: "https://ummu-nada.vercel.app",
      },
    ] as OtherProjectItem[],
  },
  services: {
    title: "Core capabilities",
    items: [
      {
        name: "Backend & API engineering",
        tag: "API & DATA",
        summary:
          "Relational database modeling, structured REST APIs, multi-role authentication, and maintainable backend services built for production workloads.",
        deliverables: ["PostgreSQL & MySQL schema architecture", "Go Fiber, Laravel, & FastAPI REST APIs", "Auth, RBAC, & third-party hardware/API integrations"],
        stack: ["Go Fiber", "Laravel", "FastAPI", "PostgreSQL", "MySQL"],
      },
      {
        name: "Networking & field engineering",
        tag: "NETWORKING",
        summary:
          "MikroTik routing and switching (MTCRE, MTCNA), RouterOS API automation, on-site network hardware rollout, and go-live connectivity validation.",
        deliverables: ["Routing, VLANs, & automated bandwidth control", "Switch, router, AP setup, & LAN cabling", "Connectivity surveys & preventive maintenance"],
        stack: ["MikroTik RouterOS", "MTCRE / MTCNA", "VLAN", "WiFiman", "G-NetTrack Lite"],
      },
      {
        name: "Linux servers & containers",
        tag: "LINUX & OPS",
        summary:
          "End-to-end Ubuntu VPS administration: HTTPS reverse proxies, Docker Compose service isolation, background workers, and Cloudflare edge protection.",
        deliverables: ["Ubuntu VPS provisioning & service hardening", "Nginx, Caddy 2, & Cloudflare edge routing", "Docker Compose stacks & Celery/Redis workers"],
        stack: ["Ubuntu Linux", "Docker", "Nginx", "Caddy 2", "Cloudflare", "Redis"],
      },
      {
        name: "Observability & smart infra",
        tag: "MONITORING",
        summary:
          "Centralized device availability monitoring, encrypted private tunnels, live CCTV streaming pipelines, and field fleet device management.",
        deliverables: ["Host & network monitoring with Checkmk", "Private encrypted monitoring access via WireGuard", "e-Kiosk fleet MDM (Headwind) & MediaMTX streaming"],
        stack: ["Checkmk CE", "WireGuard", "Headwind MDM", "MediaMTX"],
      },
      {
        name: "CI/CD & release automation",
        tag: "DELIVERY",
        summary:
          "Automated release pipelines keeping deployments repeatable with minimal downtime, backed by clear operational runbooks.",
        deliverables: ["Multi-job GitHub Actions pipelines", "Atomic release & clean rollback strategy", "Repeatable deployment & field runbooks"],
        stack: ["GitHub Actions", "Atomic Release", "Git", "Linux Scripting"],
      },
      {
        name: "App security & IT governance",
        tag: "SECURITY",
        summary:
          "Data encryption, layered authentication, foundational web vulnerability testing, and IT service continuity documentation.",
        deliverables: ["AES-256-GCM encryption, TOTP 2FA, & OAuth 2.0", "Foundational SQLi & XSS testing (Kali Linux)", "DRP, BCP, & IT audit documentation"],
        stack: ["AES-256-GCM", "TOTP 2FA", "Google OAuth 2.0", "Kali Linux", "DRP / BCP"],
      },
    ] as ServiceItem[],
  },
  toolsSection: {
    title: "Tools & technologies",
    summary:
      "Languages, frameworks, server infrastructure, and network engineering tools I have used across production systems and field operations.",
    allLabel: "All",
    categories: {
      backend: "Backend",
      infra: "Infrastructure",
      network: "Networking & Monitoring",
      database: "Databases",
      frontend: "Frontend",
      devops: "DevOps & Security",
    },
  },
  experience: {
    title: "Experience",
    stationPrefix: "STA",
    photoLabel: "Select documentation photo",
    tracks: {
      all: "All",
      infra: "Infra & Field",
      web: "Freelance Web",
      campus: "Campus & Community",
    },
    items: [
      {
        place: "Information Systems Student Association (HMSI) ITK",
        shortPlace: "HMSI ITK",
        role: "Staff, Student Resource Development Department (PSDM) · Istanava Cabinet",
        period: "July 2024 – May 2025",
        year: "2024–25",
        track: "campus",
        summary:
          "Served as a staff member in the Student Resource Development (PSDM) Department of HMSI ITK's Istanava Cabinet, supporting member development, onboarding, and capacity-building initiatives for Information Systems students.",
        highlights: [
          "Supported planning and execution of student capacity-building and resource development programs",
          "Collaborated across departments on internal mentoring, onboarding, and HMSI ITK initiatives",
        ],
        photos: [
          {
            src: "/foto/hmsi-istanava.webp",
            alt: "Fikri wearing the official HMSI ITK student association shirt",
            caption: "PSDM Department Staff · Istanava Cabinet",
            position: "50% 42%",
          },
        ],
      },
      {
        place: "IS Study Excursion 2025",
        shortPlace: "Study Excursion",
        role: "Event Chair",
        period: "October 2024 – October 2025",
        year: "2024–25",
        track: "campus",
        summary:
          "Led end-to-end planning and coordination for the Information Systems Study Excursion 2025, covering committee and partner alignment, technical logistics, and post-event evaluation.",
        highlights: [
          "Directed overall event planning alongside committee and external partner coordination",
          "Managed technical readiness, field logistics, and post-activity execution reviews",
        ],
        photos: [
          {
            src: "/foto/sesi-rombongan.webp",
            alt: "IS Study Excursion 2025 delegation group photo at OIKN",
            caption: "SESI 2025 Delegation at OIKN",
            position: "50% 52%",
            wide: true,
          },
          {
            src: "/foto/sesi-2.webp",
            alt: "Fikri in HMSI uniform during the Study Excursion visit to OIKN",
            caption: "Institutional Visit to OIKN",
            position: "50% 42%",
          },
        ],
      },
      {
        place: "IEEE ITK Student Branch",
        shortPlace: "IEEE ITK",
        role: "Head of External Relations",
        period: "December 2024 – December 2025",
        year: "2024–25",
        track: "campus",
        summary:
          "Led external relations for the student branch, managing communication and coordination with external institutions, partner organizations, and prospective collaborators.",
        highlights: [
          "Directed external communications, partner coordination, and collaborator outreach",
          "Managed partnership follow-ups and organizational representation across programs",
        ],
        photos: [
          {
            src: "/foto/ieee-itk-bendera.webp",
            alt: "Fikri with IEEE ITK Student Branch officers and official banners",
            caption: "IEEE ITK Student Branch Officers",
            position: "50% 62%",
          },
          {
            src: "/foto/ieee-itk-exchange.webp",
            alt: "Fikri and teammates during the IEEE ITK Campus Exchange program",
            caption: "Campus Exchange Collaboration",
            position: "50% 46%",
          },
          {
            src: "/foto/ieee-itk-jaket.webp",
            alt: "Fikri wearing the official IEEE ITK Shape The Future jacket",
            caption: "Official IEEE ITK Jacket · Shape The Future",
            position: "50% 40%",
          },
        ],
      },
      {
        place: "Institut Teknologi Kalimantan",
        shortPlace: "ITK TA",
        role: "Teaching Assistant — Information System Security",
        period: "January – December 2025",
        year: "2025",
        track: "campus",
        summary:
          "Assisted students in Information System Security, designed weighted Excel grading rubrics, and created a Google Calendar booking workflow for lab sessions.",
        highlights: [
          "Teaching Assistant for Information System Security",
          "Weighted grading rubrics & Google Calendar-integrated lab booking workflow",
        ],
        photos: [
          {
            src: "/foto/asisten-dosen.webp",
            alt: "Fikri teaching in front of a whiteboard during an ITK student assistant session",
            caption: "ITK Classroom Lab Session",
            position: "30% 30%",
            wide: true,
          },
        ],
      },
      {
        place: "PT Berca Hardayaperkasa",
        shortPlace: "PT Berca",
        role: "National Support Associate",
        period: "June 2025 – December 2026",
        year: "2025–26",
        track: "infra",
        summary:
          "Technical liaison and field support for corporate and state-owned enterprise clients across East Kalimantan: hardware mounting, LAN cabling/termination, switch/router/AP configuration, go-live validation, and preventive maintenance.",
        highlights: [
          "Technical liaison & field support for corporate and SOE clients in East Kalimantan",
          "Hardware mounting, LAN termination, and switch, router & AP configuration",
          "Go-live connectivity validation and scheduled preventive maintenance",
        ],
        photos: [
          {
            src: "/foto/berca.webp",
            alt: "Fikri beside a network rack while working for PT Berca Hardayaperkasa",
            caption: "Network Rack Setup & Verification",
            position: "50% 35%",
          },
          {
            src: "/foto/berca-antam.webp",
            alt: "Fikri on field support assignment at Butik Emas Antam Balikpapan",
            caption: "On-Site Support at Antam Balikpapan",
            position: "45% 42%",
          },
        ],
      },
      {
        place: "SALUT UT Samarinda",
        shortPlace: "SALUT UT",
        role: "Freelance Web Developer",
        period: "November – December 2025",
        year: "2025",
        track: "web",
        summary:
          "Built the profile site, news portal, and new-student admissions dashboard with Laravel and Filament, including document verification and applicant tracking.",
        highlights: [
          "Information portal, newsroom, and new-student admissions (PMB) dashboard",
          "Document upload, verification, and applicant status tracking via Filament",
        ],
      },
      {
        place: "SMK Negeri 5 Samarinda",
        shortPlace: "SMKN 5",
        role: "Web Developer & Lab Tech Support",
        period: "January – February 2026",
        year: "2026",
        track: "web",
        summary:
          "Built the school's official profile website with Laravel and Filament (registered software copyright), developed the QR & Fingerspot attendance system, and assisted with lab PC assembly and hardware maintenance.",
        highlights: [
          "Official school website with Laravel + Filament (registered software copyright)",
          "QR & Fingerspot attendance platform with 60-second photo verification",
          "7-job atomic CI/CD pipeline plus hands-on lab PC maintenance",
        ],
        photos: [
          {
            src: "/foto/smkn5-rakit.webp",
            alt: "Fikri assembling and inspecting lab PC hardware",
            caption: "Lab PC Assembly & Diagnostics",
            position: "50% 42%",
          },
          {
            src: "/foto/smkn5-hardware.webp",
            alt: "Internal hardware inspection of an All-in-One desktop unit",
            caption: "All-in-One Hardware Inspection",
            position: "50% 50%",
          },
          {
            src: "/foto/smkn5-lab.webp",
            alt: "Hardware troubleshooting and testing session with teammates",
            caption: "Team Hardware Troubleshooting",
            position: "42% 45%",
            wide: true,
          },
        ],
      },
      {
        place: "Google Student Ambassador",
        shortPlace: "Google AI",
        role: "Ambassador (Batch 2)",
        period: "2026",
        year: "2026",
        track: "campus",
        summary:
          "Organized campus AI education initiatives, including “Gemini & Google AI 101: AI Foundations for Information Systems Students” (October 24, 2026).",
        highlights: [
          "Batch 2 Ambassador driving campus AI literacy and practical adoption",
          "Hosted Gemini & Google AI 101 session for Information Systems students",
        ],
      },
      {
        place: "Nusantara Capital Authority (OIKN)",
        shortPlace: "OIKN",
        role: "Smart Infrastructure Intern",
        period: "July – December 2026",
        year: "2026",
        track: "infra",
        summary:
          "Contributed to SIGAP backend and deployment, coordinated Headwind MDM provisioning across 44 e-Kiosks, supported Checkmk & WireGuard network monitoring, conducted WiFiman/G-NetTrack Lite site surveys, and supported DRP, BCP, and IT audit documentation.",
        highlights: [
          "Go Fiber backend & deployment for SIGAP with AES-256-GCM QR codes",
          "Headwind MDM fleet provisioning across 44 e-Kiosk units",
          "Checkmk & WireGuard monitoring, WiFiman/G-NetTrack surveys, and DRP/BCP",
        ],
        photos: [
          {
            src: "/foto/magang-ikn-basuki.webp",
            alt: "Fikri and fellow OIKN interns with OIKN Head Basuki Hadimuljono",
            caption: "With OIKN Head Basuki Hadimuljono",
            position: "48% 26%",
          },
          {
            src: "/foto/magang-ikn-istana.webp",
            alt: "Fikri in front of the Nusantara State Palace",
            caption: "State Palace, Nusantara Capital",
            position: "55% 48%",
          },
          {
            src: "/foto/magang-ikn-kantor.webp",
            alt: "Working alongside the Smart Infrastructure team at OIKN offices",
            caption: "Smart Infrastructure Team Workspace",
            position: "50% 48%",
          },
          {
            src: "/foto/magang-ikn-tim.webp",
            alt: "OIKN internship cohort on the steps of the Nusantara State Palace",
            caption: "OIKN Internship Cohort",
            position: "50% 56%",
          },
        ],
      },
    ] as ExperienceItem[],
  },
  about: {
    title: "About me",
    body: [
      "I am Muhammad Fikri Haikal Ariadma, an Information Systems thesis graduate from Institut Teknologi Kalimantan (GPA 3.49/4.00) with a vocational foundation in Computer and Network Engineering. I focus on web backends, IT infrastructure, Linux administration, networking, and application security.",
      "To me, shipping software does not stop when the app starts—the system must be secure, observable, scalable, and maintainable in production. I work end-to-end across database/API design, encryption, Docker containers, Nginx/MikroTik configuration, and automated VPS deployments.",
      "Through field engineering at PT Berca Hardayaperkasa and my Smart Infrastructure internship at the Nusantara Capital Authority, I built real operational discipline across e-Kiosk device management, Checkmk & WireGuard monitoring, and DRP/BCP/IT audit documentation.",
    ],
    educationTitle: "Education",
    education: [
      {
        school: "Institut Teknologi Kalimantan (ITK)",
        detail: "B.S. in Information Systems · GPA 3.49/4.00",
        period: "2023 – 2026",
      },
      {
        school: "SMK Negeri 5 Samarinda",
        detail: "Computer and Network Engineering",
        period: "2020 – 2023",
      },
    ],
    certificationsTitle: "Certifications & credentials",
    certifications: [
      {
        name: "MikroTik Certified Routing Engineer (MTCRE)",
        detail: "Advanced routing & MikroTik RouterOS network engineering",
      },
      {
        name: "MikroTik Certified Network Associate (MTCNA)",
        detail: "Core MikroTik configuration & network troubleshooting",
      },
      {
        name: "EF SET English Certificate — 83/100 (CEFR C2)",
        detail: "October 8, 2026 · Verify credential",
        href: "https://cert.efset.org/id/nb9UW6",
      },
      {
        name: "Dicoding & Coding Studio",
        detail: "Web Development, JavaScript, SQL, Computer Networking, Cyber Security",
      },
    ] as CertificationItem[],
  },
  beyond: {
    title: "Outside work",
    body: "I build games in Roblox Studio (WildLens, Scrub & Flip) and the static browser game Calaktus, experiment with 3D learning through a canteen economy simulator, and manage content production workflows with Social Content Hub.",
  },
  contact: {
    title: "Let's talk",
    body: "Open to full-time Backend, Infrastructure, or DevOps roles, technical projects, and engineering collaboration.",
    availability: "Based in Balikpapan, East Kalimantan · Open to remote and onsite roles.",
    copyEmail: "Copy email",
    copied: "Email copied",
    sendEmail: "Send email",
    pending: "Contact details will be added soon.",
  },
  footer: {
    backToTop: "Back to top",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { id, en };
