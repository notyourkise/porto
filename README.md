# Portofolio — Muhammad Fikri Haikal Ariadma

Website portofolio statis dwibahasa (`id` dan `en`) yang dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS v4. Hasil build berupa static export di folder `out/` sehingga bisa langsung disajikan menggunakan Nginx tanpa runtime Node.js di server produksi.

## Teknologi

- **Framework**: Next.js 16 (`output: "export"`, `trailingSlash: true`) & React 19
- **Styling & UI**: Tailwind CSS v4 (`@tailwindcss/turbopack`), `@base-ui/react`, `shadcn`
- **Ikon**: `@phosphor-icons/react`, `simple-icons`

## Pengembangan Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000). Halaman `/` akan mengarahkan otomatis ke `/id/` atau `/en/` sesuai bahasa browser.

Perintah lain:

```bash
npm run lint   # Cek aturan ESLint
npm run build  # Hasilkan static export ke folder out/
```

## Struktur Utama

- `src/content/profile.ts` — Sumber data terpusat untuk profil, tautan kontak, foto hero, daftar project, pengalaman, dan keahlian (`id` & `en`).
- `src/app/(root)/` — Halaman root `/` untuk redirect bahasa.
- `src/app/[lang]/` — Layout dan halaman utama statis (`/id/` dan `/en/`).
- `src/components/` — Komponen interaktif (`ProjectFan`, `ProjectGallery`, `PhotoCarousel`, `PointerFx`, `ThemeToggle`, dll.).
- `public/foto/` & `public/projects/` — Aset foto profil dan tangkapan layar project.

> Untuk menampilkan tombol unduh CV di navbar, taruh file PDF di `public/` (misalnya `public/cv.pdf`) lalu isi properti `site.cv` di `src/content/profile.ts`.

## Build & Deploy (Nginx)

1. Jalankan build statis:

   ```bash
   npm run build
   ```

2. Unggah isi folder `out/` ke direktori web server (misalnya `/var/www/porto`).

3. Contoh konfigurasi Nginx untuk static export dengan `trailingSlash: true`:

   ```nginx
   server {
       listen 80;
       server_name domain-anda.com;

       root /var/www/porto;
       index index.html;

       location / {
           try_files $uri $uri/ =404;
       }

       location /_next/static/ {
           expires 1y;
           add_header Cache-Control "public, immutable";
       }
   }
   ```
