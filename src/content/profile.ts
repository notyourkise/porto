export const locales = ["id", "en"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Isi data di bawah ini. Yang masih kosong tidak ditampilkan di halaman. */
export const site = {
  name: "Muhammad Fikri Haikal Ariadma",
  shortName: "Fikri Haikal",
  email: "haikalariadma07@gmail.com",
  github: "https://github.com/notyourkise",
  linkedin: "https://www.linkedin.com/in/fikri-haikal-ariadma",
  /** Taruh PDF di folder public, lalu isi misalnya "/cv.pdf". */
  cv: "/cv.pdf",
  /** Foto untuk carousel hero, ditampilkan sesuai urutan. */
  photos: [
    { src: "/foto/ikn.jpg", position: "50% 100%", alt: { id: "Fikri di dek pandang dengan kawasan IKN di belakang", en: "Fikri on a viewing deck overlooking the Nusantara capital area" } },
    { src: "/foto/kampus-taman.jpg", position: "50% 100%", alt: { id: "Fikri beralmamater di taman kampus", en: "Fikri in a university blazer in a campus garden" } },
    { src: "/foto/kampus-gerbang.jpg", position: "50% 100%", alt: { id: "Fikri beralmamater di depan gedung fakultas", en: "Fikri in a university blazer outside a faculty building" } },
    { src: "/foto/santai.jpg", position: "75% 50%", alt: { id: "Fikri sedang santai di kebun binatang", en: "Fikri relaxing at a zoo" } },
  ],
};

const id = {
  meta: {
    title: "Muhammad Fikri Haikal Ariadma | Backend & Infrastructure Engineer",
    description:
      "Portofolio Fikri: backend web, infrastruktur server, deployment, dan keamanan aplikasi.",
  },
  nav: { projects: "Project", experience: "Pengalaman", about: "Tentang", contact: "Kontak", cv: "Unduh CV" },
  themeLabel: "Ganti tema terang atau gelap",
  carousel: { label: "Galeri foto", show: "Tampilkan foto" },
  switchLabel: "Switch to English",
  hero: {
    role: "Backend & Infrastructure Engineer",
    summary: "Saya membangun aplikasi backend, lalu menjalankan dan mengamankannya di server.",
    primary: "Lihat project",
    secondary: "Hubungi saya",
  },
  projects: {
    title: "Project utama",
    flow: "Alur sistem",
    items: [
      {
        name: "Zenoba",
        meta: "Founder & CEO",
        summary: "Platform belajar infrastruktur IT interaktif untuk siswa SMK TKJ dan pemula, tempat saya menjadi Founder dan CEO. Alurnya: materi, simulasi, lab, tantangan, lalu proyek konsultan. Modul Networking sudah tersedia, bidang lain menyusul.",
        highlight: "Lab subnetting, VLAN, routing, dan troubleshooting",
        flow: [],
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker"],
        link: { href: "https://zenoba.tech", text: "Kunjungi zenoba.tech" },
        images: [{ src: "/projects/zenoba/home.jpg", label: "Beranda", alt: "Beranda Zenoba", full: "/projects/zenoba/full.jpg" }],
      },
      {
        name: "Simpres5",
        meta: "Tugas akhir · SMKN 5 Samarinda",
        summary: "Sistem presensi siswa berbasis QR untuk SMKN 5 Samarinda, proyek tugas akhir saya. Petugas mengonfirmasi foto siswa dalam 60 detik, dan sistem peringatan dini menandai siswa yang sering alpa.",
        highlight: "CI/CD 7 job dengan atomic release",
        flow: ["GitHub Actions", "Atomic release", "Nginx"],
        stack: ["Laravel 12", "MySQL 8", "Tailwind CSS", "Nginx"],
        link: { href: "https://simpres5.zenoba.tech/login", text: "Kunjungi Simpres5" },
        images: [
          { src: "/projects/simpres5/login.jpg", thumb: "/projects/simpres5/form.jpg", label: "Halaman masuk", alt: "Halaman masuk Simpres5" },
        ],
      },
      {
        name: "SIGAP",
        meta: "Magang di Otorita IKN · 2026",
        summary:
          "Sistem Informasi Gangguan Aset Pusat: pengelolaan aset serta pemantauan dan pemeliharaan CCTV. Dikembangkan saat magang di Otorita IKN.",
        highlight: "QR Code terenkripsi AES-256-GCM",
        link: { href: "https://nexaspace.site/login", text: "Kunjungi SIGAP" },
        images: [{ src: "/projects/sigap/login.jpg", thumb: "/projects/sigap/foto.jpg", label: "Halaman masuk", alt: "Halaman masuk SIGAP" }],
        flow: ["Next.js", "Go Fiber", "PostgreSQL"],
        stack: ["Go Fiber", "Next.js", "PostgreSQL", "MediaMTX"],
      },
      {
        name: "Salut UT Samarinda",
        meta: "Web developer freelance · November 2025",
        summary: "Website profil dan portal berita untuk Sentra Layanan Universitas Terbuka (SALUT) Samarinda, berisi berita, agenda, galeri, dan informasi akademik.",
        highlight: "Berita dan konten dikelola lewat panel admin Filament",
        flow: ["Laravel", "Filament"],
        stack: ["Laravel", "Filament"],
        link: { href: "https://salut-utsamarinda.com/", text: "Kunjungi Salut UT" },
        images: [{ src: "/projects/salut-ut/home.jpg", label: "Beranda", alt: "Beranda website Salut UT Samarinda", full: "/projects/salut-ut/full.jpg" }],
      },
      {
        name: "Website SMKN 5 Samarinda",
        meta: "Web developer freelance · Februari 2026",
        summary: "Website profil resmi SMK Negeri 5 Samarinda berisi berita, jurusan, fasilitas, agenda, dan cerita alumni. Konten dikelola sekolah lewat panel admin Filament.",
        highlight: "Tercatat sebagai Hak Cipta Program Komputer",
        flow: ["Laravel", "Filament"],
        stack: ["Laravel", "Filament"],
        link: { href: "https://smkn5smr.sch.id/", text: "Kunjungi SMKN 5" },
        images: [{ src: "/projects/smkn5/home.jpg", label: "Beranda", alt: "Beranda website SMKN 5 Samarinda", full: "/projects/smkn5/full.jpg" }],
      },
    ],
  },
  others: {
    title: "Project lain",
    items: [
      { name: "Infrastruktur self-hosted", summary: "Layanan yang saya kelola sendiri di VPS Ubuntu dengan Docker, Nginx, dan Cloudflare, termasuk P9 Vault, pengelola kata sandi pribadi." },
      { name: "Ummu Nada", summary: "Aplikasi web dengan login Google OAuth 2.0, tercatat sebagai Hak Cipta Program Komputer." },
    ],
  },
  services: {
    title: "Yang bisa saya bantu",
    items: [
      { name: "Aplikasi web", summary: "Perancangan database, API, dan aplikasi sampai siap dipakai." },
      { name: "Setup server", summary: "Konfigurasi VPS Linux, Nginx, Docker, domain, dan Cloudflare." },
      { name: "Deployment otomatis", summary: "Pipeline rilis dengan GitHub Actions supaya update lebih terkendali." },
    ],
  },
  experience: {
    title: "Pengalaman",
    items: [
      { place: "Zenoba", role: "Founder dan CEO", period: "", summary: "Membangun platform belajar infrastruktur IT interaktif di zenoba.tech." },
      {
        place: "Otorita Ibu Kota Nusantara",
        role: "Magang, tim Smart Infrastructure",
        period: "Juli - Desember 2026",
        summary: "Mengembangkan SIGAP, mengonfigurasi Headwind MDM untuk e-Kiosk, provisi server Proxmox, dan monitoring jaringan dengan Checkmk.",
      },
      {
        place: "SMKN 5 Samarinda",
        role: "Web developer, lepas",
        period: "Februari 2026",
        summary: "Membangun website profil resmi SMK Negeri 5 Samarinda dengan Laravel dan Filament, tercatat sebagai Hak Cipta Program Komputer.",
      },
      {
        place: "SALUT UT Samarinda",
        role: "Web developer, lepas",
        period: "November 2025",
        summary: "Membangun website profil dan portal berita SALUT UT Samarinda dengan Laravel dan Filament, lengkap dengan panel admin untuk mengelola berita dan konten.",
      },
      {
        place: "PT Berca Hardayaperkasa",
        role: "National Support Associate, lepas",
        period: "",
        summary: "Implementasi dan dukungan infrastruktur jaringan, access point, dan perangkat kerja.",
        photo: { src: "/foto/berca.jpg", alt: "Saya di samping rak jaringan saat bertugas untuk PT Berca Hardayaperkasa" },
      },
      {
        place: "Institut Teknologi Kalimantan",
        role: "Asisten dosen",
        period: "",
        summary: "Mata kuliah Pemrograman Lanjut dan Keamanan Sistem Informasi.",
      },
      {
        place: "Google Student Ambassador",
        role: "Ambassador",
        period: "2026",
        summary: "Menyelenggarakan kegiatan Gemini & Google AI 101 dan Gemini in Action untuk mahasiswa.",
      },
    ],
  },
  about: {
    title: "Tentang saya",
    body: [
      "Saya Muhammad Fikri Haikal Ariadma, mahasiswa S1 Sistem Informasi Institut Teknologi Kalimantan yang sudah sidang skripsi dan menunggu wisuda April 2027. Saya fokus di backend web, infrastruktur IT, administrasi sistem, DevOps, jaringan, dan keamanan siber.",
      "Bagi saya, membangun perangkat lunak tidak berhenti di aplikasi yang berjalan. Arsitekturnya juga harus aman, efisien, terukur, dan mudah dipelihara. Karena itu saya mengerjakan alurnya dari perancangan database dan API, enkripsi, sampai administrasi server Linux, container, dan otomatisasi deployment di VPS.",
      "Selama magang di Otorita Ibu Kota Nusantara, saya mengembangkan SIGAP dan ikut mengelola infrastruktur. Di sana saya juga belajar pengelolaan aset TI, monitoring jaringan, Business Continuity Plan, Disaster Recovery Plan, audit sistem informasi, dan tata kelola TI.",
      "Sekarang saya sedang mendalami keamanan aplikasi web dan penetration testing di lingkungan latihan Kali Linux, termasuk SQL Injection dan XSS. Saya juga memanfaatkan tools AI seperti Gemini CLI, Codex, dan OpenCode untuk mempercepat pengembangan.",
    ],
    skills: [
      { group: "Backend", items: "Go Fiber, Laravel, PostgreSQL, MySQL" },
      { group: "Frontend", items: "Next.js, Tailwind CSS" },
      { group: "Infrastruktur", items: "Linux, Docker, Nginx, Proxmox, Cloudflare" },
      { group: "Otomatisasi", items: "Git, GitHub Actions" },
      { group: "Keamanan", items: "AES-256, Kali Linux, pengujian SQL Injection dan XSS" },
    ],
  },
  beyond: {
    title: "Di luar kerja",
    body: "Saya membuat game di Roblox Studio (WildLens, Scrub & Flip), bereksperimen dengan pembelajaran 3D lewat Simulator Ekonomi Kantin, dan mengelola produksi konten lewat Social Content Hub.",
  },
  contact: {
    title: "Mari ngobrol",
    body: "Terbuka untuk lowongan kerja, proyek freelance, dan kolaborasi.",
    pending: "Kontak akan segera ditambahkan.",
  },
};

export type Dictionary = typeof id;

const en: Dictionary = {
  meta: {
    title: "Muhammad Fikri Haikal Ariadma | Backend & Infrastructure Engineer",
    description: "Fikri's portfolio: web backends, server infrastructure, deployment, and application security.",
  },
  nav: { projects: "Projects", experience: "Experience", about: "About", contact: "Contact", cv: "Download CV" },
  themeLabel: "Toggle light or dark theme",
  carousel: { label: "Photo gallery", show: "Show photo" },
  switchLabel: "Ganti ke Bahasa Indonesia",
  hero: {
    role: "Backend & Infrastructure Engineer",
    summary: "I build backend applications, then run and secure them on the server.",
    primary: "View projects",
    secondary: "Contact me",
  },
  projects: {
    title: "Featured projects",
    flow: "System flow",
    items: [
      {
        name: "Zenoba",
        meta: "Founder & CEO",
        summary: "An interactive IT infrastructure learning platform for vocational students and beginners, where I am Founder and CEO. It moves from lessons and simulators to labs, challenges, and consultant projects. The Networking path is available, with other fields to follow.",
        highlight: "Subnetting, VLAN, routing, and troubleshooting labs",
        flow: [],
        stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Docker"],
        link: { href: "https://zenoba.tech", text: "Visit zenoba.tech" },
        images: [{ src: "/projects/zenoba/home.jpg", label: "Home page", alt: "Zenoba home page", full: "/projects/zenoba/full.jpg" }],
      },
      {
        name: "Simpres5",
        meta: "Final-year project · SMKN 5 Samarinda",
        summary: "A QR-based student attendance system for SMKN 5 Samarinda, built as my final-year project. Officers confirm the student photo within 60 seconds, and an early warning system flags frequent unexcused absences.",
        highlight: "7-job CI/CD with atomic releases",
        flow: ["GitHub Actions", "Atomic release", "Nginx"],
        stack: ["Laravel 12", "MySQL 8", "Tailwind CSS", "Nginx"],
        link: { href: "https://simpres5.zenoba.tech/login", text: "Visit Simpres5" },
        images: [
          { src: "/projects/simpres5/login.jpg", thumb: "/projects/simpres5/form.jpg", label: "Sign in", alt: "Simpres5 sign-in page" },
        ],
      },
      {
        name: "SIGAP",
        meta: "Internship at the Nusantara Capital Authority · 2026",
        summary:
          "A central asset disruption system for managing assets and monitoring and maintaining CCTV. Built during my internship at the Nusantara Capital Authority.",
        highlight: "AES-256-GCM encrypted QR codes",
        link: { href: "https://nexaspace.site/login", text: "Visit SIGAP" },
        images: [{ src: "/projects/sigap/login.jpg", thumb: "/projects/sigap/foto.jpg", label: "Sign in", alt: "SIGAP sign-in page" }],
        flow: ["Next.js", "Go Fiber", "PostgreSQL"],
        stack: ["Go Fiber", "Next.js", "PostgreSQL", "MediaMTX"],
      },
      {
        name: "Salut UT Samarinda",
        meta: "Freelance web developer · November 2025",
        summary: "Profile and news website for the Universitas Terbuka service center (SALUT) in Samarinda, with news, agenda, gallery, and academic information.",
        highlight: "News and content managed through a Filament admin panel",
        flow: ["Laravel", "Filament"],
        stack: ["Laravel", "Filament"],
        link: { href: "https://salut-utsamarinda.com/", text: "Visit Salut UT" },
        images: [{ src: "/projects/salut-ut/home.jpg", label: "Home page", alt: "Salut UT Samarinda home page", full: "/projects/salut-ut/full.jpg" }],
      },
      {
        name: "SMKN 5 Samarinda website",
        meta: "Freelance web developer · February 2026",
        summary: "The official profile website of SMK Negeri 5 Samarinda, with news, study programs, facilities, events, and alumni stories. The school manages the content through a Filament admin panel.",
        highlight: "Registered software copyright",
        flow: ["Laravel", "Filament"],
        stack: ["Laravel", "Filament"],
        link: { href: "https://smkn5smr.sch.id/", text: "Visit SMKN 5" },
        images: [{ src: "/projects/smkn5/home.jpg", label: "Home page", alt: "SMKN 5 Samarinda website home page", full: "/projects/smkn5/full.jpg" }],
      },
    ],
  },
  others: {
    title: "Other projects",
    items: [
      { name: "Self-hosted infrastructure", summary: "Services I run myself on an Ubuntu VPS with Docker, Nginx, and Cloudflare, including P9 Vault, a personal password manager." },
      { name: "Ummu Nada", summary: "Web application with Google OAuth 2.0 sign-in and a registered software copyright." },
    ],
  },
  services: {
    title: "How I can help",
    items: [
      { name: "Web applications", summary: "Database design, APIs, and applications taken through to production." },
      { name: "Server setup", summary: "Linux VPS, Nginx, Docker, domain, and Cloudflare configuration." },
      { name: "Automated deployment", summary: "Release pipelines with GitHub Actions for more controlled updates." },
    ],
  },
  experience: {
    title: "Experience",
    items: [
      { place: "Zenoba", role: "Founder and CEO", period: "", summary: "Building an interactive IT infrastructure learning platform at zenoba.tech." },
      {
        place: "Nusantara Capital Authority (OIKN)",
        role: "Intern, Smart Infrastructure team",
        period: "July - December 2026",
        summary: "Built SIGAP, configured Headwind MDM for e-Kiosks, provisioned Proxmox servers, and monitored the network with Checkmk.",
      },
      {
        place: "SMKN 5 Samarinda",
        role: "Web developer, freelance",
        period: "February 2026",
        summary: "Built the official profile website for SMK Negeri 5 Samarinda with Laravel and Filament, registered as a software copyright.",
      },
      {
        place: "SALUT UT Samarinda",
        role: "Web developer, freelance",
        period: "November 2025",
        summary: "Built the profile and news website for SALUT UT Samarinda with Laravel and Filament, including an admin panel for managing news and content.",
      },
      {
        place: "PT Berca Hardayaperkasa",
        role: "National Support Associate, freelance",
        period: "",
        summary: "Implemented and supported network infrastructure, access points, and work devices.",
        photo: { src: "/foto/berca.jpg", alt: "Me beside a network rack while working for PT Berca Hardayaperkasa" },
      },
      {
        place: "Institut Teknologi Kalimantan",
        role: "Teaching assistant",
        period: "",
        summary: "Advanced Programming and Information System Security courses.",
      },
      {
        place: "Google Student Ambassador",
        role: "Ambassador",
        period: "2026",
        summary: "Organized Gemini & Google AI 101 and Gemini in Action sessions for students.",
      },
    ],
  },
  about: {
    title: "About me",
    body: [
      "I am Muhammad Fikri Haikal Ariadma, an Information Systems student at Institut Teknologi Kalimantan. I have defended my thesis and will graduate in April 2027. My focus is web backends, IT infrastructure, system administration, DevOps, networking, and cybersecurity.",
      "To me, building software does not end when the application runs. The architecture also has to be secure, efficient, scalable, and maintainable. So I work across database and API design, encryption, Linux server administration, containers, and automated deployment on VPS.",
      "During my internship at the Nusantara Capital Authority, I built SIGAP and helped manage infrastructure. I also learned IT asset management, network monitoring, business continuity and disaster recovery planning, information system auditing, and IT governance.",
      "I am now going deeper into web application security and penetration testing in a Kali Linux lab, including SQL injection and XSS. I also use AI tools such as Gemini CLI, Codex, and OpenCode to speed up development.",
    ],
    skills: [
      { group: "Backend", items: "Go Fiber, Laravel, PostgreSQL, MySQL" },
      { group: "Frontend", items: "Next.js, Tailwind CSS" },
      { group: "Infrastructure", items: "Linux, Docker, Nginx, Proxmox, Cloudflare" },
      { group: "Automation", items: "Git, GitHub Actions" },
      { group: "Security", items: "AES-256, Kali Linux, SQL injection and XSS testing" },
    ],
  },
  beyond: {
    title: "Outside work",
    body: "I make games in Roblox Studio (WildLens, Scrub & Flip), experiment with 3D learning through a canteen economy simulator, and manage content production with Social Content Hub.",
  },
  contact: {
    title: "Let's talk",
    body: "Open to job opportunities, freelance projects, and collaboration.",
    pending: "Contact details will be added soon.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { id, en };
