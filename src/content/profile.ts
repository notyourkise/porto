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

export type ExperienceItem = {
  place: string;
  role: string;
  period: string;
  summary: string;
  photo?: { src: string; alt: string };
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
        summary:
          "Perancangan skema basis data relasional, REST API (Go Fiber / Laravel), autentikasi aman, hingga aplikasi siap produksi.",
      },
      {
        name: "Infrastruktur, jaringan & server",
        summary:
          "Administrasi Linux/Ubuntu VPS, Docker, Nginx, MikroTik routing/switching, monitoring Checkmk, WireGuard, dan Cloudflare.",
      },
      {
        name: "Otomatisasi rilis & keamanan",
        summary:
          "Pipeline CI/CD GitHub Actions dengan atomic release, enkripsi data, hardening layanan, serta pengujian dasar keamanan aplikasi web.",
      },
    ],
  },
  experience: {
    title: "Pengalaman",
    items: [
      {
        place: "Otorita Ibu Kota Nusantara (OIKN)",
        role: "Smart Infrastructure Intern",
        period: "Juli – Desember 2026",
        summary:
          "Mengembangkan backend dan deployment SIGAP, mengoordinasikan provisioning Headwind MDM pada 44 e-Kiosk, mendukung monitoring jaringan Checkmk & WireGuard, survei konektivitas WiFiman/G-NetTrack Lite, serta dokumentasi DRP, BCP, dan audit SI/TI.",
      },
      {
        place: "PT Berca Hardayaperkasa",
        role: "National Support Associate",
        period: "Juni 2025 – Desember 2026",
        summary:
          "Technical liaison dan field support untuk klien korporasi dan BUMN di Kalimantan Timur: instalasi fisik perangkat, penarikan & terminasi kabel LAN, konfigurasi switch/router/access point, pengujian go-live, serta preventive maintenance.",
        photo: {
          src: "/foto/berca.webp",
          alt: "Fikri di samping rak jaringan saat bertugas untuk PT Berca Hardayaperkasa",
        },
      },
      {
        place: "Google Student Ambassador",
        role: "Ambassador (Batch 2)",
        period: "2026",
        summary:
          "Menyelenggarakan edukasi teknologi AI bagi mahasiswa, termasuk sesi “Gemini & Google AI 101: Fondasi AI untuk Mahasiswa Sistem Informasi” (24 Oktober 2026).",
      },
      {
        place: "SMK Negeri 5 Samarinda",
        role: "Web Developer (Lepas)",
        period: "Januari – Februari 2026",
        summary:
          "Membangun website profil resmi sekolah dengan Laravel dan Filament (tercatat sebagai Hak Cipta Program Komputer) serta sistem presensi QR dan integrasi Fingerspot.",
      },
      {
        place: "SALUT UT Samarinda",
        role: "Web Developer (Lepas)",
        period: "November – Desember 2025",
        summary:
          "Membangun portal profil, berita, dan dashboard PMB dengan Laravel dan Filament lengkap dengan verifikasi berkas serta pemantauan status pendaftar.",
      },
      {
        place: "Institut Teknologi Kalimantan",
        role: "Asisten Dosen Keamanan Sistem Informasi",
        period: "Pengalaman akademik",
        summary:
          "Mendukung asistensi mata kuliah Keamanan Sistem Informasi, menyusun rubrik penilaian berbobot di Excel, dan membuat sistem penjadwalan asistensi terintegrasi Google Calendar.",
      },
      {
        place: "IEEE ITK Student Branch & Studi Ekskursi SI",
        role: "Kepala Departemen Hubungan Luar & Ketua Pelaksana",
        period: "Oktober 2024 – Desember 2025",
        summary:
          "Memimpin komunikasi mitra eksternal dan outreach di IEEE ITK Student Branch (Des 2024 – Des 2025) serta perencanaan teknis dan logistik Studi Ekskursi Sistem Informasi 2025.",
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
    skillsTitle: "Keahlian teknis",
    skills: [
      {
        group: "Jaringan & Field Support",
        items: ["MikroTik RouterOS", "LAN / VLAN", "Switch & AP", "WiFiman", "G-NetTrack Lite"],
      },
      {
        group: "Infrastruktur & Ops",
        items: ["Linux / Ubuntu", "Docker", "Nginx", "VPS", "Checkmk", "WireGuard", "Headwind MDM", "Cloudflare"],
      },
      {
        group: "Backend & Basis Data",
        items: ["Go", "Go Fiber", "Laravel", "Filament", "REST API", "PostgreSQL", "MySQL", "Prisma"],
      },
      {
        group: "Frontend & Otomatisasi",
        items: ["Next.js", "TypeScript", "Tailwind CSS", "Git", "GitHub Actions"],
      },
      {
        group: "Keamanan & Tata Kelola",
        items: ["AES-256-GCM", "Google OAuth 2.0", "Kali Linux", "SQLi / XSS Testing", "DRP & BCP"],
      },
    ],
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
        summary:
          "Relational schema design, Go Fiber and Laravel REST APIs, secure authentication, and maintainable production services.",
      },
      {
        name: "Infrastructure, networking & servers",
        summary:
          "Linux/Ubuntu VPS administration, Docker, Nginx, MikroTik routing/switching, Checkmk monitoring, WireGuard, and Cloudflare.",
      },
      {
        name: "Release automation & security",
        summary:
          "GitHub Actions CI/CD pipelines with atomic releases, data encryption, service hardening, and foundational web security testing.",
      },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      {
        place: "Nusantara Capital Authority (OIKN)",
        role: "Smart Infrastructure Intern",
        period: "July – December 2026",
        summary:
          "Contributed to SIGAP backend and deployment, coordinated Headwind MDM provisioning across 44 e-Kiosks, supported Checkmk & WireGuard network monitoring, conducted WiFiman/G-NetTrack Lite site surveys, and supported DRP, BCP, and IT audit documentation.",
      },
      {
        place: "PT Berca Hardayaperkasa",
        role: "National Support Associate",
        period: "June 2025 – December 2026",
        summary:
          "Technical liaison and field support for corporate and state-owned enterprise clients across East Kalimantan: hardware mounting, LAN cabling/termination, switch/router/AP configuration, go-live validation, and preventive maintenance.",
        photo: {
          src: "/foto/berca.webp",
          alt: "Fikri beside a network rack while working for PT Berca Hardayaperkasa",
        },
      },
      {
        place: "Google Student Ambassador",
        role: "Ambassador (Batch 2)",
        period: "2026",
        summary:
          "Organized campus AI education initiatives, including “Gemini & Google AI 101: AI Foundations for Information Systems Students” (October 24, 2026).",
      },
      {
        place: "SMK Negeri 5 Samarinda",
        role: "Freelance Web Developer",
        period: "January – February 2026",
        summary:
          "Built the school's official profile website with Laravel and Filament (registered software copyright) alongside the QR & Fingerspot attendance system.",
      },
      {
        place: "SALUT UT Samarinda",
        role: "Freelance Web Developer",
        period: "November – December 2025",
        summary:
          "Built the profile site, news portal, and new-student admissions dashboard with Laravel and Filament, including document verification and applicant tracking.",
      },
      {
        place: "Institut Teknologi Kalimantan",
        role: "Teaching Assistant — Information System Security",
        period: "Academic experience",
        summary:
          "Assisted students in Information System Security, designed weighted Excel grading rubrics, and created a Google Calendar booking workflow for lab sessions.",
      },
      {
        place: "IEEE ITK Student Branch & IS Study Excursion",
        role: "Head of External Relations & Event Chair",
        period: "October 2024 – December 2025",
        summary:
          "Led external partnerships and outreach for IEEE ITK Student Branch (Dec 2024 – Dec 2025) and directed technical/logistical coordination for Information Systems Study Excursion 2025.",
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
    skillsTitle: "Technical skills",
    skills: [
      {
        group: "Networking & Field Support",
        items: ["MikroTik RouterOS", "LAN / VLAN", "Switch & AP", "WiFiman", "G-NetTrack Lite"],
      },
      {
        group: "Infrastructure & Ops",
        items: ["Linux / Ubuntu", "Docker", "Nginx", "VPS", "Checkmk", "WireGuard", "Headwind MDM", "Cloudflare"],
      },
      {
        group: "Backend & Databases",
        items: ["Go", "Go Fiber", "Laravel", "Filament", "REST API", "PostgreSQL", "MySQL", "Prisma"],
      },
      {
        group: "Frontend & Automation",
        items: ["Next.js", "TypeScript", "Tailwind CSS", "Git", "GitHub Actions"],
      },
      {
        group: "Security & Governance",
        items: ["AES-256-GCM", "Google OAuth 2.0", "Kali Linux", "SQLi / XSS Testing", "DRP & BCP"],
      },
    ],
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
